"""Tests for sending task notifications to notify entities (e.g. SMTP)."""

from datetime import timedelta
from unittest.mock import AsyncMock, patch

import attr
import pytest
from homeassistant.components.notify import NotifyEntity, NotifyEntityFeature
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import CoreState
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import issue_registry as ir
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_mock_service,
)

from custom_components.tasks import TasksData
from custom_components.tasks.const import DOMAIN, SERVICE_SEND_TASK_NOTIFICATION
from custom_components.tasks.store import Task

from . import entity_id_for

TASK_ID = "tasks_notify_entity_test"
RECIPIENT = "notify.jane_example_com"
MISSING_ISSUE = f"missing_notify_service_{TASK_ID}"


class MailEntity(NotifyEntity):
    """A notify entity shaped like the SMTP integration's."""

    _attr_name = "Jane"
    _attr_unique_id = "jane"
    _attr_supported_features = NotifyEntityFeature.TITLE
    entity_id = RECIPIENT

    def __init__(self) -> None:
        self.sent: list[tuple[str, str | None]] = []
        self.error: Exception | None = None

    async def async_send_message(self, message: str, title: str | None = None) -> None:
        if self.error:
            raise self.error
        self.sent.append((title, message))


@pytest.fixture
async def mail(hass) -> MailEntity:
    """Set up a real notify entity through the notify component."""
    assert await async_setup_component(hass, "notify", {})
    entity = MailEntity()
    await hass.data["notify"].async_add_entities([entity])
    await hass.async_block_till_done()
    return entity


def make_task(**overrides) -> Task:
    defaults = {
        "id": TASK_ID,
        "title": "Change Filter",
        "interval_value": 5,
        "interval_type": "days",
        "last_performed": (dt_util.now() - timedelta(days=10)).isoformat(),
        "notifications_enabled": True,
        "notification_target": RECIPIENT,
        "notification_time": "00:00",
    }
    return Task(**{**defaults, **overrides})


def _set_available(entity: MailEntity, available: bool) -> None:
    entity._attr_available = available
    entity.async_write_ha_state()


async def _add(hass, **overrides) -> TasksData:
    data: TasksData = hass.data[DOMAIN]
    data.store.add(make_task(**overrides))
    await hass.async_block_till_done()
    return data


async def _process(hass, data: TasksData) -> None:
    await data.notifications.async_process_notifications()
    await hass.async_block_till_done()


async def test_sends_text_to_entity_once(hass, setup_entry, mail) -> None:
    data = await _add(hass, notification_url="https://example.com/manual")

    # No buttons on an entity, so the Open URL is in the text.
    text = "Change Filter is overdue.\n\nhttps://example.com/manual"
    assert mail.sent == [("Change Filter", text)]
    task = data.store.tasks[TASK_ID]
    assert task.last_notification_date == dt_util.now().date().isoformat()
    assert ir.async_get(hass).async_get_issue(DOMAIN, MISSING_ISSUE) is None

    await _process(hass, data)
    assert len(mail.sent) == 1


async def test_target_without_domain_or_in_mixed_case(hass, setup_entry, mail) -> None:
    await _add(hass, notification_target="Jane_Example_Com")
    assert mail.sent == [("Change Filter", "Change Filter is overdue.")]


async def test_service_with_the_same_name_wins(hass, setup_entry, mail) -> None:
    """Targets saved before entities were supported keep their meaning."""
    calls = async_mock_service(hass, "notify", "jane_example_com")
    await _add(hass)
    assert mail.sent == []
    assert calls[0].data["data"]["actions"]


async def test_unavailable_entity_is_retried_not_recorded(
    hass, setup_entry, mail
) -> None:
    """Home Assistant skips unavailable entities silently; Tasks must not."""
    _set_available(mail, False)
    data = await _add(hass)
    assert mail.sent == []
    assert data.store.tasks[TASK_ID].last_notification_date is None
    # Unavailable is not missing.
    assert ir.async_get(hass).async_get_issue(DOMAIN, MISSING_ISSUE) is None

    with pytest.raises(HomeAssistantError, match="Could not send"):
        await hass.services.async_call(
            DOMAIN,
            SERVICE_SEND_TASK_NOTIFICATION,
            {"entity_id": entity_id_for(hass, TASK_ID)},
            blocking=True,
        )

    # Back the same day: the next pass sends it.
    _set_available(mail, True)
    await _process(hass, data)
    assert len(mail.sent) == 1


async def test_failing_entity_backs_off(hass, setup_entry, mail, caplog) -> None:
    mail.error = HomeAssistantError("mailbox full")
    data = await _add(hass)
    assert f"send_message ({RECIPIENT}): mailbox full" in caplog.text
    assert data.store.tasks[TASK_ID].last_notification_date is None

    mail.error = None
    await _process(hass, data)
    assert mail.sent == []  # not retried until tomorrow


async def test_completion_sends_no_dismissal_to_entity(hass, setup_entry, mail) -> None:
    data = await _add(hass)
    data.store.update_last_performed(TASK_ID)
    await hass.async_block_till_done()
    assert len(mail.sent) == 1
    assert data.store.tasks[TASK_ID].last_notification_date is None


async def test_missing_entity_raises_and_clears_issue(hass, setup_entry) -> None:
    registry = er.async_get(hass)
    await _add(hass)
    issues = ir.async_get(hass)
    assert issues.async_get_issue(DOMAIN, MISSING_ISSUE) is not None

    entry = registry.async_get_or_create(
        "notify", "smtp", "jane", suggested_object_id="jane_example_com"
    )
    assert entry.entity_id == RECIPIENT
    await hass.async_block_till_done()
    assert issues.async_get_issue(DOMAIN, MISSING_ISSUE) is None

    registry.async_update_entity(RECIPIENT, disabled_by=er.RegistryEntryDisabler.USER)
    await hass.async_block_till_done()
    assert issues.async_get_issue(DOMAIN, MISSING_ISSUE) is not None


async def test_waits_for_home_assistant_to_start(hass, hass_storage) -> None:
    """A target that loads after Tasks doesn't cost the day's notification."""
    task = make_task(notification_target="notify.mobile_app_phone")
    hass_storage["tasks.storage"] = {
        "version": 1,
        "minor_version": 5,
        "key": "tasks.storage",
        "data": {"tasks": [attr.asdict(task)], "groups": []},
    }
    hass.set_state(CoreState.not_running)
    entry = MockConfigEntry(domain=DOMAIN, data={}, options={})
    entry.add_to_hass(hass)
    with (
        patch("custom_components.tasks.async_register_panel", new=AsyncMock()),
        patch("custom_components.tasks.async_unregister_panel"),
    ):
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        calls = async_mock_service(hass, "notify", "mobile_app_phone")
        assert calls == []

        hass.set_state(CoreState.running)
        hass.bus.async_fire(EVENT_HOMEASSISTANT_STARTED)
        await hass.async_block_till_done()
        assert len(calls) == 1


async def _test_button(client, **overrides) -> dict:
    await client.send_json_auto_id(
        {
            "type": "tasks/test_notification",
            "task_id": TASK_ID,
            "notification_target": RECIPIENT,
            "notification_url": None,
            **overrides,
        }
    )
    return await client.receive_json()


async def test_test_button_sends_to_the_unsaved_target(
    hass, setup_entry, mail, hass_ws_client
) -> None:
    """It used the saved target: here the default, which is every phone (#48)."""
    phones = async_mock_service(hass, "notify", "notify")
    data = await _add(
        hass, notification_target=None, last_performed=dt_util.now().isoformat()
    )
    client = await hass_ws_client(hass)

    url = "https://example.com/manual"
    assert (await _test_button(client, notification_url=url))["success"]
    text = f"Change Filter notification sent.\n\n{url}"
    assert mail.sent == [("Change Filter", text)]
    assert phones == []

    # Neither saved nor counted as the day's notification.
    task = data.store.tasks[TASK_ID]
    assert (task.notification_target, task.notification_url) == (None, None)
    assert task.last_notification_date is None

    assert (await _test_button(client, notification_target=None))["success"]
    assert len(phones) == 1
    assert len(mail.sent) == 1


async def test_test_button_reports_failures(
    hass, setup_entry, mail, hass_ws_client, hass_read_only_access_token
) -> None:
    async_mock_service(hass, "notify", "notify")
    await _add(hass, notification_target=None)
    client = await hass_ws_client(hass)

    result = await _test_button(client, notification_target="notify.gone")
    assert result["error"]["code"] == "send_failed"
    assert "notify.gone" in result["error"]["message"]
    _set_available(mail, False)
    assert (await _test_button(client))["error"]["code"] == "send_failed"
    _set_available(mail, True)
    result = await _test_button(client, task_id="missing")
    assert result["error"]["code"] == "not_found"
    result = await _test_button(client, notification_url="javascript:alert(1)")
    assert result["error"]["code"] == "invalid_format"

    # Any target can be passed in, so only admins may.
    client = await hass_ws_client(hass, hass_read_only_access_token)
    assert (await _test_button(client))["error"]["code"] == "unauthorized"
    assert mail.sent == []
