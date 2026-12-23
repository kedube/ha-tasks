# Architecture

How the integration is put together, for contributors. User-facing documentation lives in the [README](../README.md).

## Overview

The backend is organized around a single source of truth with event-driven consumers:

```
                        ┌─────────────────────┐
  websocket API ──────▶ │      TaskStore      │ ──▶ HA storage (delayed save)
  HA services ────────▶ │  (single source of  │
  NFC tag scans ──────▶ │    truth for tasks)  │
  state watchers ─────▶ └──────────┬──────────┘
                                   │ dispatcher signals
             ┌─────────────────────┼─────────────────────┐
             ▼                     ▼                     ▼
     binary_sensor           state watchers         panel subscription
     entities (push)         (rebuild watch list)   (live UI updates)
```

Nothing holds a copy of task data. Entities and the panel read from the store (directly or via the serialized API) and react to its signals.

## Backend modules

### `store.py` — TaskStore

Owns the `Task` attrs objects, persists them with HA's `Store` helper using `async_delay_save` (writes coalesce over ~1s), and announces every mutation via dispatcher signals:

| Signal | Payload | Fired on |
| --- | --- | --- |
| `SIGNAL_TASK_ADDED` | `(task, labels)` | task created |
| `SIGNAL_TASK_UPDATED` | `(task_id,)` | any change to one task |
| `SIGNAL_TASK_REMOVED` | `(task_id,)` | task deleted |
| `SIGNAL_TASKS_CHANGED` | — | catch-all, after any of the above |

The integration was renamed from `home_maintenance` to `tasks`: when `tasks.storage` doesn't exist yet, `async_load` reads `home_maintenance.storage` once (through the same minor-version migrations), saves it under the new key, and leaves the old file in place.

`update_task` applies only fields in `ALLOWED_UPDATE_FIELDS` — managed fields (`id`, `current_count`, `runtime_baseline`, `state_met`, `state_due`, `history`) cannot be set through the API. (`labels` is deliberately not in the whitelist: labels live in the entity registry, and `update_task` applies them there instead.) Both `add` and `update_task` run the trigger's `validate` before mutating anything, so no write path can produce a task whose trigger can never fire (e.g. a count task without an entity). Switching a task's `trigger_type`, or anything in the trigger's `tracked_settings`, re-runs `initialize` (counter reset / baseline capture / condition re-evaluation). `rename_group` refuses to rename onto an existing group rather than silently merging the two, and refuses a source group that doesn't exist rather than silently creating the target. `increment_count` / `reset_count` raise on a task that isn't count-based (they used to be silent no-ops). `serialize` reports the entity registry's `area_id` once the task's entity exists: the area can be changed in the entity settings, which never touches the task, and the panel list and edit form must agree. Storage loads tolerate data written by other versions: unknown task fields are dropped, missing ones fall back to the attrs defaults, and a migrate hook accepts old major/minor layouts. Loaded records are also repaired field by field (`_repair_loaded_task`): orjson persists NaN and infinity as `null`, and a null threshold, a non-string group, a mixed-case entity id, or an interval over 100 years would otherwise crash every render. Dates are confined to 1900–2200 and intervals to 100 years (`datetime_utils.MIN_YEAR`/`MAX_YEAR`, `triggers.MAX_INTERVAL_VALUES`), so due-date arithmetic can never overflow; stored dates outside that range read as unparseable. Failures raise `RuntimeError`, which the websocket layer maps to clean API errors.

`serialize(task)` extends the raw task dict with computed trigger state — `due`, `next_due`, `progress_current`, `progress_target` — which is what the websocket API returns. The panel renders these values and never reimplements trigger semantics.

Every completion path funnels through `_apply_completion`, which also records a capped completion-history entry (`performed`, `recorded_at`, optional `note`) — inserted in `performed` order, so a backdated completion doesn't read as the newest and the cap drops the oldest — and is followed by a `tasks_task_completed` bus event carrying that entry; `binary_sensor.py` fires `tasks_task_due` when an entity's state flips to due.

### `triggers.py` — trigger strategies

All per-trigger-type behavior lives here, one strategy class per type (`time`, `date`, `count`, `runtime`, `state`), sharing a uniform interface:

| Method | Responsibility |
| --- | --- |
| `is_due` / `next_due` / `progress` | when the task is due and how close it is |
| `upcoming` | future due-date projection (used by the calendar) |
| `validate` | required trigger fields, enforced by the store on add and update |
| `initialize` | state setup on create, on a trigger-type switch, or when `tracked_settings` change |
| `on_complete` | effects of completing (reset counter, re-baseline, acknowledge the condition) |
| `watched_entity` | which entity the trigger monitors, if any |
| `tracked_settings` | the settings trigger-managed state was derived from |
| `extra_attributes` | trigger-specific entity attributes |

The `date` trigger anchors occurrences to `anchor_date + k * interval` and never shifts them: `next_due` is the first occurrence strictly after the last completion, located analytically (not by looping day by day) so a daily anchor set years ago stays O(1)-ish.

The `time` trigger supports a seasonal restriction (`active_months`): a computed due date landing in an inactive month advances to the first day of the next active month, `is_due` is always false outside the season, and `upcoming` chains each projected repetition from the previous occurrence (memoized): that is what completing on each due date produces, which `first + k * interval` is not — a monthly task due Jan 31 and completed Feb 28 is next due Mar 28, and seasonal skips compound. Every trigger also implements `force_overdue` (the `mark_overdue` service): backdate `last_performed` (time), return to the most recent past occurrence (date), jump to the threshold (count), re-baseline below the sensor (runtime), or set the due flag (state).

The `state` trigger compares another entity's state to `state_value` (`is`, `above`, or `below`) and is edge-driven: `observe` changes the task only when the condition starts or stops being met. Starting sets `state_due`, stopping clears it, and completing clears it while leaving `state_met` alone, so the same occurrence isn't raised again until the entity leaves the state and returns. Both flags are persisted, and an `unavailable`, `unknown`, missing, or (for `above`/`below`) non-numeric state is no information rather than "not met". That way a restart, during which every entity is briefly unavailable, neither re-raises a handled task nor fires `tasks_task_due` again.

Day-boundary math (a task is due on a calendar day, not at an instant) goes through `dt_util.start_of_local_day` everywhere — store, triggers, and the websocket layer share the same flooring. Reading a stored date back (`datetime_utils.parse_local_datetime`) keeps a stored midnight's calendar date even after Home Assistant's time zone changes, instead of converting the instant (which moved dates a day back after a move west). The panel sends dates as plain `YYYY-MM-DD`, which the backend reads as Home Assistant local time.

The store, entities, and websocket serialization all call through `get_trigger(trigger_type)` — changing trigger semantics is a one-file edit.

### `binary_sensor.py` — push entities

Entities are thin views over the store's task objects (`_attr_should_poll = False`). They subscribe to `SIGNAL_TASK_UPDATED` and rewrite their state when their task changes. Time-based tasks additionally schedule an `async_track_point_in_time` callback at their due moment so the state flips exactly on time rather than on a poll. The platform (not the store) listens for `SIGNAL_TASK_ADDED`/`_REMOVED` to create entities and clean up the entity registry.

The platform also creates one aggregate `AnyTaskDueSensor` (unique ID `tasks_any_task_due`; entity `binary_sensor.tasks_any_task_due`, or `binary_sensor.any_task_due` if created before HA 2026.11), on while any task is due. It refreshes on `SIGNAL_TASKS_CHANGED` and schedules its own wall-clock callback at the earliest upcoming due moment, since a task turning due purely by time fires no dispatcher signal.

### `__init__.py` — setup, watchers, services

`async_setup_entry` builds a typed `TasksData` dataclass (store, device id, watcher unsubscribes) stored on `entry.runtime_data` and mirrored at `hass.data[DOMAIN]` for non-entry-scoped consumers (websocket handlers, panel).

Count/runtime/state tasks are served by **targeted** state listeners: `async_track_state_change_event` subscribed to exactly the entity ids the triggers report via `watched_entity`, rebuilt (via `SIGNAL_TASKS_CHANGED`) only when the watched set actually changes. The count watcher increments on `off → on` transitions; the runtime watcher tells a sensor reset from a glitch: a reading below the baseline is held unconfirmed (`trigger.delta` counts no progress for it and nothing is stored), and a second consecutive low reading — numeric readings only, so an unavailable gap in between doesn't matter — commits the reset by moving the baseline below the reset point by the progress made before it, so the count carries on rather than restarting. The reading history behind this (`TasksData.runtime_readings`) is in memory, survives watcher rebuilds, and is discarded when the task re-baselines. The watcher pushes a `SIGNAL_TASK_UPDATED` only when the change is worth announcing — a due-state flip or a whole-unit progress change — so a sensor ticking every few seconds doesn't rewrite entity state and reload every open panel on each tick. The state watcher passes each new state to `TaskStore.observe_state`, and also feeds it the current states whenever the watchers are (re)built, to catch up on changes made while nothing was listening.

Services (`reset_last_performed`, `increment_count`, `reset_count`, `snooze_task`, `send_task_notification`, `mark_overdue`) resolve the target task id through the entity registry — raising `ServiceValidationError` for an entity that isn't a task — and delegate to the store. Home Assistant checks entity permissions only for entity services, so `permissions.py` does it here: configuring a task (`create_task`, the counter services, `mark_overdue`) is admin-only like the websocket commands, and acting on one (complete, snooze, notify) needs control permission on its entity, which read-only users lack. Calls without a user (automations, scripts) pass; `create_task` builds a task from the same shared field map as the websocket `add_task` (including the fixed-date last-performed default) and optionally returns the new id as a service response. All are deregistered again when the entry unloads. The `max_history_entries` option is read at setup and passed to the `TaskStore`, which caps `_apply_completion`'s history append (0 = unlimited).

### Other backend modules

- `calendar.py` — one calendar entity; per dated task it renders the trigger's `upcoming` projection (next due date + recurrences up to a one-year horizon, capped per task). The entity state needs only the next event, found with a two-occurrence projection per task; the full projection is built lazily for `async_get_events`, which constructs `CalendarEvent`s only for the requested window (their validation dominated the cost of the old rebuild-everything-per-change approach). Both are cached per local day until a calendar-visible change (the fingerprint covers next due date, title, description, and schedule fields) invalidates them. The first event keeps the task id as uid; projections get per-date uids.
- `todo.py` — one todo list entity mirroring the store (due → `needs_action`); checking an item off completes through the store, summary/description edits map to `update_task` (admin-only, like the websocket command), and reopening is rejected because due state is computed, not stored.
- `repairs.py` — keeps Repairs issues in sync for missing watched entities and missing notify targets (services or entities); re-checks on task changes, HA start, notify service (de)registration, and the flagged entities' first state.
- `diagnostics.py` — config entry diagnostics with free-text and identifying fields (descriptions, notes, URLs, tag ids, notify targets — companion-app services are named after a person's device) redacted.
- `notifications.py` — the per-task notification manager (send-time gates, once-per-day bookkeeping, mobile action handling). A target is a notify service or, when no service has that name, a notify entity (`resolve_notify_entity`), which is sent to through `notify.send_message` with plain text only. Home Assistant skips unavailable entities without an error, so an unavailable one is checked for first and retried on the next pass rather than recorded as sent or backed off. Nothing is sent before Home Assistant has started, since the integrations providing the targets may not have loaded. Processing passes run as entry background tasks (cancelled on unload, so a pass can't outlive a reload and write to the old store) and coalesce: a change signal while a pass is pending or running only flags one more run. Notification text and the action buttons' labels come from the `exceptions` category of `translations/<language>.json` (the backend translation category that accepts free-form messages) in Home Assistant's language, with English fallbacks in code. Mobile Complete/Snooze actions require control permission on the task's entity for the user whose device fired them, like every other way of acting on a task. A forced send (`send_task_notification`) that fails raises, so the service call reports the failure. Each send has a 30 s timeout, and one task's failure — including a non-notify target rejecting the payload with `vol.Invalid` — is logged and backed off until the next day without stopping the pass for the other tasks. Listens for `tasks_task_completed` and dismisses the completed task's outstanding companion-app notification (`clear_notification` by tag; mobile_app targets only — other notify services would deliver it as literal text).

### `websocket.py` — API

| Command | Purpose |
| --- | --- |
| `tasks/get_tasks` / `get_task` | serialized tasks including computed trigger state |
| `tasks/add_task` | create (validates trigger-specific required fields server-side) |
| `tasks/update_task` | update via a whitelisted `updates` schema |
| `tasks/complete_task` | mark complete (applies trigger `on_complete`); the one mutation open to non-admin users — those with control permission on the task's entity, so not read-only users |
| `tasks/remove_task` | delete |
| `tasks/increment_count` / `reset_count` | counter management |
| `tasks/subscribe_updates` | push channel — an event per `SIGNAL_TASKS_CHANGED` |
| `tasks/get_config` | config entry data/options, the integration version, and the resolved `due_soon_days` window |

Every store-touching handler is wrapped by a decorator that maps `RuntimeError` (missing task, group collision, invalid trigger fields, integration not loaded) to an `invalid_input` websocket error instead of an unhandled exception.

## Frontend (`panel/`)

A Lit + TypeScript app bundled with esbuild into two committed bundles under `dist/`: `main.js` (the sidebar panel) and `add-task-card.js` (the Add Task Lovelace card, injected on every dashboard via `add_extra_js_url`). `panel.py` serves them from a static path with long-lived cache headers; the URLs carry a `?v=<VERSION>` query string, so every release is a fresh URL and browsers never reuse a stale bundle after an upgrade.

Pure, DOM-free logic lives in dedicated modules so vitest exercises it in plain Node: `compute.ts` (date math, schedule bucketing, task and label filtering, the refresh-timer target, `parseStoredDate`, and the reload `Debouncer`), `schema.ts` (form schemas, date validation, and payload builders), `csv.ts` (CSV parse/build for import/export), `lifecycle.ts` (connect/disconnect generations for asynchronous setup), and `templates.ts` (the built-in template library data). Day math runs on calendar dates in Home Assistant's time zone (`hass.config.time_zone`), not the browser's, because the backend's due dates are its local midnights; `tests/timezone.test.ts` runs the date code in a UTC+14 browser zone to prove nothing shifts (vitest's `forks` pool, so the runtime `TZ` switch takes effect). The panel's label chips filter in `main.ts` via `filterTasks` before handing the tasks to the task list, which applies its own search, group, and status filters; a selected label that no task carries anymore is dropped from the filter. The template/CSV dialog (`components/template-dialog.ts`) fires a `template-selected` event that the panel routes into the add-task dialog (prefilling its form), and creates tasks directly for CSV imports through the add form's own payload builder (`csvRowToFormData` + `taskFormToAddPayload`). The CSV columns cover every trigger type; the trigger columns are optional on import, so older files still load as time-based tasks. Export values a spreadsheet would evaluate as a formula get a leading apostrophe, which the importer strips again, so values round-trip. Only one import runs at a time, and closing the dialog doesn't cancel it.

- `src/main.ts` — orchestrator: subscribes to `subscribe_updates` with a short debounce so **any** change — panel action, NFC scan, service call, automation — refreshes the UI live, and lays out the page: the group sidebar beside the task list when the panel is at least 880px wide (a `ResizeObserver` decides), a single column with group chips below that. Static data (HA components, tags, config) loads once; the push path refetches only what mutations can change (tasks, groups, registries). The backend sends no push when a task merely falls due, so the panel also refetches on a timer — at the next local midnight in Home Assistant's time zone or an earlier `next_due` instant, re-armed by every load — and when the websocket reconnects (the connection's `ready` event), since pushes sent while it was down are lost. It hands today's date in that zone to the task list and group sidebar, whose caches key on it so day counts and "done today" roll over. Asynchronous setup is generation-guarded (`lifecycle.ts`): a subscription that resolves after the panel was disconnected is unsubscribed at once, so a quick disconnect/reconnect never leaves two. The "Due soon" window comes from `get_config`. Non-admin users (who reach the panel only when Admin only is off) get a view-and-complete panel: the add button, templates, group management, and task edit/move/remove are hidden, matching what the backend allows them. The list's `task-edit` / `task-move` events open the edit and move dialogs in place; `?edit=<task_id>` (a deep link, e.g. from a notification's Open URL) opens the edit dialog on load and on in-app navigation to the panel (Home Assistant's `location-changed` event) — only on the panel's own path, since dashboards use `?edit=1` themselves — and is then removed from the URL. Feedback surfaces as toasts.
- `src/components/task-list.ts` — the panel's task list: status header and summary tiles (which filter by status), group chips (narrow layouts), a Status / Group sectioning toggle, and task rows with progress rings and expandable details. It renders the backend-computed `due`/`next_due`/`progress` values, caches its computed view on input identities and today's date (render re-runs on every `hass` change), and runs the complete/remove confirm flows itself; edit and move are events for the panel's dialogs. Its layout responds to its own width via container queries.
- `src/components/group-nav.ts` — the panel's group sidebar: navigation (all, each group, ungrouped, with counts and attention badges) plus group create / rename / delete in an edit mode; also shown in a dialog on narrow layouts. Its attention-badge cache also keys on today's date.
- `src/components/add-task-dialog.ts` — the add-task dialog: `hm-task-form` with the Add Task button in the dialog footer (calling the form's `submit()`), prefilled when opened from a template.
- `src/components/task-form.ts` — the add-task form, rendered through the shared task-field renderer in a responsive grid; used by the add-task dialog and the Add Task card. A blank last-performed date is left out of the payload, so the backend applies its own default (today in Home Assistant's time zone; the anchor-pending date for a fixed-date task).
- `src/components/edit-dialog.ts` — the edit dialog (open via `open(taskId)`); same shared field rendering as the add form. Opening refetches the task and the entity and label registries (labels and the area live on the entity, which can be edited outside the panel). Saving sends only the fields that differ from the form as it was opened (`changedTaskUpdates`; every trigger field when the trigger type changes), so a completion or an entity-settings edit made while the dialog was open is never reverted by its stale copy. A blank last-performed date means today in Home Assistant's time zone.
- `src/components/task-fields.ts` — the shared field renderer: every field is a bare `ha-selector` with a uniform label above the input, so inputs line up regardless of whether a selector draws its own label inside or above the input.
- `src/components/confirm-dialog.ts` — generic `ha-dialog` confirmation used for every destructive or consequential action (removal, group deletion, completion).
- `src/components/move-dialog.ts` — the move-to-group dialog; a failed move shows an error toast.
- `src/toast.ts` — `hass-notification` helper. All user feedback goes through toasts and dialogs — never browser-native `alert()`/`confirm()`, which look foreign and can be silently suppressed by the companion apps.
- `src/util.ts` — DOM- and HA-dependent helpers: the completion-history list, and `dialogFooter`, which renders dialog buttons through `ha-dialog-footer` on newer HA and falls back to direct action slots on older HA (used by every dialog). Every `ha-dialog` also sets its title twice — `heading` for older HA and `header-title` for the `wa-dialog`-based `ha-dialog` in HA 2026.3+, which ignores `heading`.
- `src/schema.ts` — the single home for form field definitions, validation, and websocket payload construction, shared by the add form, the edit dialog, and CSV import. Dates go to the backend as plain `YYYY-MM-DD` calendar dates (`computeISODate`, which also rejects impossible dates such as 2026-02-30), which the backend reads as Home Assistant local midnight — never as a browser-local midnight converted to a UTC instant, which landed a day early whenever the browser's time zone was ahead of Home Assistant's.
- `src/styles.ts` — `commonStyle` (panel chrome and dialogs) and `baseStyles`: the status palette (`--todo-*`, from the theme's error / warning / primary / success colors), native-button reset, icon buttons, and badges shared by the task list, group sidebar, and panel.
- `src/add-task-card.ts` / `src/add-task-card-element.ts` — the Add Task Lovelace card. The entry file only waits for HA's frontend to define `<home-assistant>` before loading the card: extra modules can run (from the browser cache) before the frontend swaps in its scoped custom-element registry, and anything defined earlier is lost. The card reuses `hm-task-form` with its button in the card footer, shows non-admin users a note instead, and its config editor is a schema-driven `ha-form`. Its setup is generation-guarded like the panel's. Without a configured title the heading is a localized "Add Task"; the editor stores a cleared title as `""`, so "no heading" persists.
- `src/data/websockets.ts` — typed websocket calls.
- `localize/` — translations (nine languages; `tests/localize.test.ts` checks every file has exactly the English keys), bundled at build time. CSV import errors and the card's heading, editor label, and card-picker entry are localized too.

Dependencies are exact-pinned with a committed `package-lock.json`; CI builds with `npm ci` and fails if the committed bundles drift from the sources.

### Component compatibility

Home Assistant is deleting its legacy (Material Web Components era) elements release by release — `mwc-button`/`ha-md-menu` went in 2026.3 (#122), `ha-textfield` after that — and each removal silently blanks whatever still renders one. The panel therefore builds exclusively on current components (`ha-selector`, `ha-form`, `ha-button`, `ha-dialog`, `ha-dropdown`), and CI greps the sources for banned legacy elements (`mwc-*`, `ha-textfield`, `ha-formfield`, `ha-md-*`, `paper-*`) so they cannot creep back. The browser smoke test (below) exists to catch the next removal before users do.

## Versioning and releases

The version lives in `const.py` (`VERSION`) and `manifest.json`, kept in lockstep by `.github/scripts/bump_version.py`, which checks both files before writing either and refuses to go on when they disagree. Versions are `X.Y` with a single-digit minor, and tags are the bare version (`3.1`, no `v` prefix); the release scripts recognize only tags of that form. (The three-part `vX.Y.Z` tags of releases up to 1.5.27 no longer exist on GitHub; only their `CHANGELOG.md` headings remain.)

On every green CI run for a push to `main` that changed something users install since the last tag (`.github/scripts/has_releasable_changes.py`: `custom_components/tasks/` minus the panel's build tooling and committed bundles, plus `hacs.json` — so dependabot bumps, CI, tests and docs don't release on their own), the Release workflow adds 0.1 (rolling over to the next major after `.9`, so 0.9 → 1.0), rotates `CHANGELOG.md`'s `Unreleased` section into a versioned section, commits `chore(release): X.Y [skip ci]`, and pushes that commit and the `X.Y` tag in one `git push --atomic`, so neither lands without the other. `.github/scripts/publish_release.py` then builds the HACS asset `tasks.zip` and the release notes (changelog highlights + commit list + compare link) from the tag, never from the working tree, and creates the GitHub release. The zip holds everything tracked under `custom_components/tasks/` except hidden files and the panel's sources and tooling (of `panel/`, only `dist/` ships), and rebuilding it from the same tag gives identical bytes.

Release runs queue in a job-level concurrency group and are never cancelled; the CI completions the job skips (pull requests, schedules) never join it. If a run fails after its push — the tag exists but the release is missing, still a draft, or lacks `tasks.zip` — re-running it finishes that release. A later automatic release only warns about it, so a release deleted on purpose stays deleted. In a shallow clone without tags, the releasability check fails instead of treating every push as releasable.

Manual dispatch covers the rest. `minor` and `major` release whatever `main` holds, once `.github/scripts/verify_ci.py` confirms the CI workflow passed on that commit (a release bookkeeping commit is vouched for by the commit it was made on). `none` re-publishes an existing release — the current version, or the one named in `version` — rebuilt from its tag: missing pieces are added, the notes regenerated, and a published `tasks.zip` that differs from the tag is replaced with a warning listing the differences. The panel doesn't display the version (Home Assistant shows it on the integration's page under Settings → Devices & services); `get_config` still reports it, and there is no frontend copy to keep in sync.

## Tests

`tests/` runs on `pytest-homeassistant-custom-component` (see `requirements_test.txt`) with an enforced coverage gate (see `pytest.ini`), on Python 3.14 in CI:

- `test_triggers.py` — trigger semantics, including runtime external-reset handling
- `test_date_trigger.py` — the fixed-date trigger: anchored occurrences, rolling forward from completions, projections
- `test_state_trigger.py` — the entity state trigger: following, acknowledging, dropouts, reloads
- `test_seasonal.py` — seasonal (`active_months`) scheduling of time-based tasks
- `test_store.py` — persistence round-trip, update whitelist, completion effects, delayed-save flush
- `test_history.py` — completion history and the completion/due bus events
- `test_binary_sensor.py` — push updates and the due-moment timer (time travel via `freezer` + `async_fire_time_changed`)
- `test_any_due_sensor.py` — the aggregate "any task due" binary sensor
- `test_calendar.py` — the due-date calendar: events, recurrence projections, updates on task changes
- `test_todo.py` — the to-do list entity: mirroring tasks, checking off, edits
- `test_websocket.py` — the full API surface, including the subscription push
- `test_init.py` — setup, watchers, services, entity lifecycle
- `test_new_services.py` — the `create_task` and `mark_overdue` services
- `test_notifications.py` — per-task notifications: send-time gates, once-per-day bookkeeping, failure isolation
- `test_notify_entity.py` — notifications to notify entities: text only, unavailable entities, waiting for startup
- `test_repairs.py` — Repairs issues for missing watched entities and notify targets
- `test_diagnostics.py` — diagnostics redaction of free-text fields
- `test_config_flow.py` — config and options flows
- `test_release_scripts.py` — the release scripts in `.github/scripts` (version bump, changelog rotation, releasability, release notes, the tag-built zip and publishing against a fake `gh`, the manual-release CI check), run against throwaway git repositories

Tests look up a sensor's entity ID with `entity_id_for` (`tests/__init__.py`) instead of spelling it out, because new entity IDs depend on the Home Assistant version (2026.11 added the device-name prefix). The panel registration is stubbed in the `setup_entry` fixture (`tests/conftest.py`) so backend tests don't need the HTTP stack; `home-assistant-frontend` is still installed because the manifest's `panel_custom` dependency makes HA import it during setup. A weekly non-blocking CI job (`ha-next`) reruns the suite against the newest Home Assistant pre-release as an early warning for upstream breaking changes.

### Browser smoke test

pytest cannot see the class of breakage where Home Assistant removes a frontend component and part of the panel silently stops rendering. `scripts/e2e_smoke.py` covers that gap and runs as a blocking CI job against two Home Assistant versions: the current release pinned (with playwright) in `scripts/smoke/requirements.txt`, which dependabot bumps so a new release is smoke-tested on its own pull request instead of turning `main` (and with it the release gate) red overnight, and the minimum in `hacs.json`, whose older frontend takes the panel's fallback paths. It boots a throwaway Home Assistant with a minimal config (`frontend:` + `config:` — deliberately not `default_config`, which would pip-install dozens of integration requirements on a cold environment), completes onboarding through the REST API, then drives the real UI with headless chromium — logs in, asserts every form input renders, adds a task, and creates a group. `--install-deps` resolves the packages the HA frontend needs on a bare `pip install homeassistant` by walking the installed HA's own component manifests, so the pins are always correct for the HA version under test (including the pre-releases the `ha-next` job feeds it). Only real JavaScript errors (`TypeError`, `ReferenceError`, …) and failed assertions fail the run; HA-core promise-rejection noise is printed as warnings. On failure the job log includes the Home Assistant output tail, and the panel screenshot is uploaded as a run artifact either way.
