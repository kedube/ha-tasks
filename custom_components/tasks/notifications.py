"""
Per-task notifications for Tasks.

Each task can opt into notifications through a notify service or notify entity
of its choice.
The manager re-evaluates every minute (to honor each task's send time) and on
every task change, sends at most one notification per task, kind, and day,
and handles the actionable buttons (complete / snooze) coming back from the
Home Assistant mobile apps.
"""

from __future__ import annotations

import asyncio
import logging
from datetime import timedelta
from typing import TYPE_CHECKING, Any

import attr
import voluptuous as vol
from homeassistant.const import STATE_UNAVAILABLE
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, Unauthorized
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from . import const
from .datetime_utils import parse_local_datetime
from .permissions import async_require_entity_control, task_entity_id
from .triggers import get_trigger

if TYPE_CHECKING:
    from datetime import datetime

    from homeassistant.config_entries import ConfigEntry
    from homeassistant.core import CALLBACK_TYPE

    from .store import Task, TaskStore

_LOGGER = logging.getLogger(__name__)

MOBILE_APP_ACTION_EVENT = "mobile_app_notification_action"

# A notify call that hasn't returned by then counts as failed. Without a bound,
# one hung notify service held the processing lock forever.
SEND_TIMEOUT = 30

# Failures a notify target can raise for a bad payload or a hung call, besides
# HomeAssistantError: a non-notify target (e.g. persistent_notification.create,
# which the panel accepts as a custom value) rejects the payload's "data" key
# with vol.Invalid.
_SEND_ERRORS = (HomeAssistantError, vol.Invalid, TimeoutError)

# Notification text, translated through the "exceptions" category of
# translations/<language>.json (the backend translation category that accepts
# free-form messages). The English here is the fallback for a missing key.
_STRINGS = {
    "notification_due": "{title} is due.",
    "notification_due_soon": "{title} is due in {days} day(s).",
    "notification_overdue": "{title} is overdue.",
    "notification_manual": "{title} notification sent.",
    "notification_action_complete": "Mark complete",
    "notification_action_snooze": "Snooze",
    "notification_action_open": "Open",
}

_ACTION_PREFIXES = (
    f"{const.NOTIFICATION_ACTION_COMPLETE}::",
    f"{const.NOTIFICATION_ACTION_SNOOZE}::",
)


@callback
def _mobile_action_filter(event_data: dict[str, Any]) -> bool:
    """Only let this integration's notification actions reach the handler."""
    action = event_data.get("action")
    return isinstance(action, str) and action.startswith(_ACTION_PREFIXES)


def parse_notification_time(value: str | None) -> tuple[int, int]:
    """Parse an HH:MM[:SS] time selector value, defaulting to 09:00."""
    if value:
        parts = value.split(":")
        if len(parts) >= 2:
            try:
                return (int(parts[0]), int(parts[1]))
            except ValueError:
                pass
    return (9, 0)


def resolve_notify_service(value: str | None) -> tuple[str, str]:
    """Resolve "notify.mobile_app_x" / "mobile_app_x" into (domain, service)."""
    if not value:
        return ("notify", "notify")
    if "." in value:
        domain, service = value.split(".", 1)
        return (domain, service)
    return ("notify", value)


@callback
def resolve_notify_entity(hass: HomeAssistant, value: str | None) -> str | None:
    """
    Return the notify entity a target names, or None if it isn't one.

    Services and entities share the "notify.<name>" form. Integrations are
    moving from the former to the latter (SMTP creates one entity per
    recipient), and entities are only reachable through notify.send_message.
    A service wins when both exist: it is what the target meant before
    entities were supported, and only services take the action buttons.
    """
    domain, name = resolve_notify_service(value)
    if domain != "notify" or hass.services.has_service(domain, name):
        return None
    entity_id = f"{domain}.{name}".lower()
    if hass.states.get(entity_id) is not None:
        return entity_id
    # Registered but not loaded (yet): still an entity, just not available.
    entry = er.async_get(hass).async_get(entity_id)
    return entity_id if entry is not None and not entry.disabled else None


@callback
def notify_target_exists(hass: HomeAssistant, value: str | None) -> bool:
    """Whether a target names an existing notify service or entity."""
    return (
        hass.services.has_service(*resolve_notify_service(value))
        or resolve_notify_entity(hass, value) is not None
    )


class NotificationManager:
    """Send per-task notifications and handle mobile notification actions."""

    def __init__(
        self, hass: HomeAssistant, store: TaskStore, entry: ConfigEntry
    ) -> None:
        """Initialize the notification manager."""
        self.hass = hass
        self._store = store
        self._entry = entry
        # Serializes processing passes so an in-flight (awaiting) send can't
        # overlap with a second pass and double-send the same task/kind/day.
        self._lock = asyncio.Lock()
        # The scheduled pass, and whether another was requested while it was
        # pending or running: requests coalesce into one more pass instead of
        # queueing a task each (count/runtime ticks fire many change signals).
        self._pass_task: asyncio.Task[None] | None = None
        self._rerun = False
        # Nothing is sent before Home Assistant has started: until then the
        # integrations providing the notify targets may not have loaded, and
        # each attempt would fail and back off until the next day.
        self._started = False
        # Tasks whose last send failed, with the day it failed on, so a broken
        # notify target is retried at most once per day instead of every tick.
        self._send_failed_on: dict[str, str] = {}

    @callback
    def async_setup(self) -> list[CALLBACK_TYPE]:
        """Subscribe to task changes, the minute tick, and mobile actions."""
        unsubs = [
            async_dispatcher_connect(
                self.hass, const.SIGNAL_TASKS_CHANGED, self._schedule_processing
            ),
            async_track_time_change(
                self.hass, self._schedule_processing, minute="*", second=0
            ),
            self.hass.bus.async_listen(
                MOBILE_APP_ACTION_EVENT,
                self._handle_mobile_action,
                event_filter=_mobile_action_filter,
            ),
            self.hass.bus.async_listen(
                const.EVENT_TASK_COMPLETED, self._handle_task_completed
            ),
        ]

        @callback
        def handle_started(_hass: HomeAssistant) -> None:
            self._started = True
            self._schedule_processing()

        unsubs.append(async_at_started(self.hass, handle_started))
        return unsubs

    @callback
    def _schedule_processing(self, *_args: Any) -> None:
        """Queue a processing pass, unless no task even wants notifications."""
        if not self._started:
            return
        # Skip the whole O(n) pass (and its per-task datetime parsing) when no
        # task has notifications enabled — the common case for most installs.
        if not any(t.notifications_enabled for t in self._store.tasks.values()):
            return
        if self._pass_task is not None and not self._pass_task.done():
            self._rerun = True
            return
        # Entry-scoped: cancelled on unload, so a pass blocked on a slow send
        # can't resume after a reload and write to the old, unloaded store
        # (which re-sent the notification and left a stale save pending).
        self._pass_task = self._entry.async_create_background_task(
            self.hass, self.async_process_notifications(), "tasks_notifications"
        )

    async def async_process_notifications(self) -> None:
        """Send any notifications that are currently due (one pass at a time)."""
        # The lock makes overlapping passes run sequentially, so the second
        # pass sees the last_notification_date the first one just committed.
        async with self._lock:
            while True:
                self._rerun = False
                self._prune_send_failures()
                for task_id in list(self._store.tasks):
                    await self._async_process_task(task_id)
                if not self._rerun:
                    return

    async def _async_process_task(self, task_id: str) -> None:
        """Process one task, so a failure can't starve the tasks after it."""
        try:
            await self.async_send_notification(task_id)
        except Exception:  # one bad task must not starve the rest
            _LOGGER.exception("Unexpected error notifying for task %s", task_id)
            self._send_failed_on[task_id] = dt_util.now().date().isoformat()

    def _prune_send_failures(self) -> None:
        """Forget failures from earlier days and for deleted tasks."""
        today = dt_util.now().date().isoformat()
        self._send_failed_on = {
            task_id: day
            for task_id, day in self._send_failed_on.items()
            if day == today and task_id in self._store.tasks
        }

    async def async_send_notification(
        self, task_id: str, *, force: bool = False
    ) -> bool:
        """
        Send a task's notification if one is currently warranted.

        With force=True (the send_task_notification service) the enabled,
        snooze, send-time, and once-per-day checks are skipped.
        """
        task = self._store.tasks.get(task_id)
        if task is None:
            return False

        kind, days_until_due = self._notification_kind(task)
        now = dt_util.now()
        today = now.date().isoformat()

        if force:
            kind = kind or "manual"
        elif not self._should_send_now(task, kind, now, today):
            return False
        elif self._send_failed_on.get(task_id) == today:
            # A send already failed today (e.g. the notify target is gone) —
            # don't retry every minute and spam the log; try again tomorrow.
            return False

        if not await self._async_deliver(task, kind, days_until_due, force=force):
            return False
        self._store.update_notification_state(
            task_id,
            last_notification_kind=kind,
            last_notification_date=today,
        )
        return True

    async def async_send_test(
        self, task_id: str, *, target: str | None, url: str | None
    ) -> bool:
        """
        Send a task's notification with settings that may not be saved yet.

        Nothing is recorded: a test must not count as the day's notification,
        least of all when it went to another target than the saved one.
        """
        task = self._store.tasks.get(task_id)
        if task is None:
            return False
        task = attr.evolve(task, notification_target=target, notification_url=url)
        kind, days_until_due = self._notification_kind(task)
        return await self._async_deliver(
            task, kind or "manual", days_until_due, force=True
        )

    async def _async_deliver(
        self, task: Task, kind: str | None, days_until_due: int | None, *, force: bool
    ) -> bool:
        """Send one notification to the task's target; False if that failed."""
        task_id = task.id
        today = dt_util.now().date().isoformat()
        domain, service = resolve_notify_service(task.notification_target)
        entity_id = resolve_notify_entity(self.hass, task.notification_target)
        if entity_id is not None and not self._entity_available(entity_id):
            # Home Assistant skips unavailable entities without an error, so
            # sending now would be recorded as sent. Not a failure to back off
            # from either: the next pass tries again.
            _LOGGER.log(
                logging.WARNING if force else logging.DEBUG,
                "Not sending the notification for task %s: %s is unavailable",
                task_id,
                entity_id,
            )
            return False

        strings = await self._async_strings()
        message = self._build_message(strings, task, kind, days_until_due)
        service_data: dict[str, Any] = {"title": task.title}
        if entity_id is None:
            service_data["message"] = message
            service_data["data"] = self._build_payload(strings, task)
        else:
            # Notify entities take text only: no buttons, so the Open URL
            # goes into the message.
            service = "send_message"
            service_data["entity_id"] = entity_id
            service_data["message"] = "\n\n".join(
                filter(None, (message, task.notification_url))
            )
        try:
            async with asyncio.timeout(SEND_TIMEOUT):
                await self.hass.services.async_call(
                    domain, service, service_data, blocking=True
                )
        except _SEND_ERRORS as err:
            # One concise warning per failure day, not a per-minute traceback.
            # Someone is waiting for the result of a forced send: always log it.
            if force or self._send_failed_on.get(task_id) != today:
                _LOGGER.warning(
                    "Failed to send notification for task %s via %s.%s: %s",
                    task_id,
                    domain,
                    service if entity_id is None else f"{service} ({entity_id})",
                    str(err) or type(err).__name__,  # TimeoutError has no text
                )
            if not force:
                self._send_failed_on[task_id] = today
            return False

        self._send_failed_on.pop(task_id, None)
        return True

    def _entity_available(self, entity_id: str) -> bool:
        """Whether a notify entity is loaded and can be sent to."""
        state = self.hass.states.get(entity_id)
        # "unknown" is fine: the state is the time of the last message.
        return state is not None and state.state != STATE_UNAVAILABLE

    def _should_send_now(
        self, task: Task, kind: str | None, now: datetime, today: str
    ) -> bool:
        """Apply the enabled, snooze, send-time, and once-per-day gates."""
        if not task.notifications_enabled or kind is None:
            return False
        if self._is_snoozed(task):
            return False
        if (now.hour, now.minute) < parse_notification_time(task.notification_time):
            return False
        return not (
            task.last_notification_date == today and task.last_notification_kind == kind
        )

    @callback
    def snooze_task(self, task_id: str, days: int) -> None:
        """Silence a task's notifications for the given number of days."""
        snooze_until = (dt_util.start_of_local_day() + timedelta(days=days)).isoformat()
        self._store.update_notification_state(
            task_id,
            snooze_until=snooze_until,
            last_notification_kind=None,
            last_notification_date=None,
        )

    async def _handle_task_completed(self, event: Event) -> None:
        """
        Dismiss a task's outstanding mobile notification when it is completed.

        Companion-app notify targets support clearing by tag with a
        clear_notification message; other notify services would deliver it as
        literal text, so dismissal is limited to mobile_app targets. The
        recorded notification state is cleared either way, so a task that
        becomes due again later re-notifies.
        """
        task = self._store.tasks.get(event.data.get("task_id"))
        if task is None or not task.notifications_enabled:
            return
        if task.last_notification_date is None:
            return

        self._store.update_notification_state(
            task.id,
            last_notification_kind=None,
            last_notification_date=None,
        )

        domain, service = resolve_notify_service(task.notification_target)
        if (
            domain != "notify"
            or not service.startswith("mobile_app")
            or resolve_notify_entity(self.hass, task.notification_target) is not None
        ):
            return
        try:
            async with asyncio.timeout(SEND_TIMEOUT):
                await self.hass.services.async_call(
                    domain,
                    service,
                    {
                        "message": "clear_notification",
                        "data": {"tag": f"{const.DOMAIN}_{task.id}"},
                    },
                    blocking=True,
                )
        except _SEND_ERRORS as err:
            _LOGGER.debug(
                "Could not dismiss notification for task %s via %s.%s: %s",
                task.id,
                domain,
                service,
                err,
            )

    async def _handle_mobile_action(self, event: Event) -> None:
        """Handle complete/snooze actions from mobile app notifications."""
        # Only this integration's actions get here (event_filter), so being
        # async costs nothing for other integrations' action events.
        action: str = event.data["action"]  # str with our prefix (event_filter)
        complete_prefix, snooze_prefix = _ACTION_PREFIXES
        complete = action.startswith(complete_prefix)
        task_id = action.removeprefix(complete_prefix if complete else snooze_prefix)
        if task_id not in self._store.tasks:
            return

        # The companion app fires the event as the user of the device that
        # tapped the button — the same rule as every other way of acting on
        # a task applies: control permission on its entity (a read-only
        # user's phone can receive a notification, not act on it).
        try:
            await async_require_entity_control(
                self.hass,
                event.context,
                task_entity_id(self.hass, task_id),
            )
        except Unauthorized:
            _LOGGER.warning(
                "Ignoring notification action on task %s from a user without "
                "permission to control it",
                task_id,
            )
            return
        # Re-check: the permission lookup awaited, so the task may be gone.
        if task_id not in self._store.tasks:
            return
        if complete:
            self._store.update_last_performed(task_id)
        else:
            self.snooze_task(task_id, const.DEFAULT_SNOOZE_DAYS)

    def _notification_kind(self, task: Task) -> tuple[str | None, int | None]:
        """
        Return (kind, days_until_due) for the notification a task warrants.

        Time-based tasks distinguish due_soon / due / overdue by calendar
        date; count-, runtime-, and state-based tasks have no date, so being due maps
        to "due" (repeated daily until completed, like an overdue reminder).
        """
        trigger = get_trigger(task.trigger_type)
        next_due = trigger.next_due(self.hass, task)

        if next_due is None:
            # Dateless (count/runtime/state) tasks have no due-day vs overdue-day
            # distinction: being due satisfies any notify_when,
            # including "overdue" (otherwise that option would never fire).
            if trigger.is_due(self.hass, task):
                return ("due", None)
            return (None, None)

        days_until_due = (next_due.date() - dt_util.now().date()).days
        if (
            task.notify_days_before_due is not None
            and days_until_due == task.notify_days_before_due
            and days_until_due > 0
        ):
            return ("due_soon", days_until_due)
        if days_until_due <= 0 and not trigger.is_due(self.hass, task, next_due):
            # A seasonal task out of season keeps its past due date but reads
            # not-due (the occurrence resurfaces next season) — don't nag.
            return (None, days_until_due)
        if days_until_due == 0 and task.notify_when in ("due", "due_and_overdue"):
            return ("due", days_until_due)
        if days_until_due < 0 and task.notify_when in ("overdue", "due_and_overdue"):
            return ("overdue", days_until_due)
        return (None, days_until_due)

    def _is_snoozed(self, task: Task) -> bool:
        """Whether the task's snooze window covers today."""
        snooze_until = parse_local_datetime(task.snooze_until)
        if snooze_until is None:
            return False
        return dt_util.start_of_local_day() < snooze_until

    async def _async_strings(self) -> dict[str, str]:
        """Return the notification strings in Home Assistant's language."""
        translations = await async_get_translations(
            self.hass, self.hass.config.language, "exceptions", [const.DOMAIN]
        )
        prefix = f"component.{const.DOMAIN}.exceptions."
        return {
            key: translations.get(f"{prefix}{key}.message") or default
            for key, default in _STRINGS.items()
        }

    @staticmethod
    def _build_message(
        strings: dict[str, str],
        task: Task,
        kind: str | None,
        days_until_due: int | None,
    ) -> str:
        """Build the notification body for a task and notification kind."""
        key = {
            "due_soon": "notification_due_soon",
            "overdue": "notification_overdue",
            "manual": "notification_manual",
        }.get(kind or "", "notification_due")
        # Plain replacement, not str.format: a title may contain braces.
        return (
            strings[key]
            .replace("{days}", str(days_until_due))
            .replace("{title}", task.title)
        )

    @staticmethod
    def _build_payload(strings: dict[str, str], task: Task) -> dict[str, Any]:
        """Build the mobile notification action payload."""
        actions: list[dict[str, str]] = [
            {
                "action": f"{const.NOTIFICATION_ACTION_COMPLETE}::{task.id}",
                "title": strings["notification_action_complete"],
            },
            {
                "action": f"{const.NOTIFICATION_ACTION_SNOOZE}::{task.id}",
                "title": strings["notification_action_snooze"],
            },
        ]
        if task.notification_url:
            actions.append(
                {
                    "action": "URI",
                    "title": strings["notification_action_open"],
                    "uri": task.notification_url,
                }
            )

        return {
            # One tag per task so a newer notification replaces the older one.
            "tag": f"{const.DOMAIN}_{task.id}",
            "actions": actions,
            "url": task.notification_url,
        }
