"""Tests for integration setup, entities, watchers, and services."""

from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.core import Context
from homeassistant.exceptions import ServiceValidationError, Unauthorized
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.tasks import TasksData
from custom_components.tasks.const import (
    DOMAIN,
    SERVICE_INCREMENT_COUNT,
    SERVICE_RESET,
    SERVICE_RESET_COUNT,
    SERVICE_SEND_TASK_NOTIFICATION,
    SERVICE_SNOOZE_TASK,
)
from custom_components.tasks.store import STORAGE_KEY, Task

from . import entity_id_for


def seed_storage(hass_storage, tasks: list[dict]) -> None:
    """Seed the store's persisted data before setup."""
    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "minor_version": 2,
        "key": STORAGE_KEY,
        "data": tasks,
    }


async def test_setup_creates_entities_for_stored_tasks(
    hass, hass_storage, setup_entry
) -> None:
    # setup_entry ran with empty storage; add via the store and verify the
    # dispatcher path creates the entity.
    data: TasksData = hass.data[DOMAIN]
    from custom_components.tasks.store import Task

    data.store.add(
        Task(
            id="tasks_abc",
            title="Change Filter",
            interval_value=90,
            interval_type="days",
            last_performed="2020-01-01T00:00:00",
        )
    )
    await hass.async_block_till_done()

    state = hass.states.get(entity_id_for(hass, "tasks_abc"))
    assert state is not None
    assert state.state == "on"  # long overdue
    assert state.attributes["trigger_type"] == "time"
    assert state.attributes["interval_value"] == 90


async def test_stored_tasks_create_entities_on_startup(hass, hass_storage) -> None:
    seed_storage(
        hass_storage,
        [
            {
                "id": "tasks_seed",
                "title": "Clean Gutters",
                "interval_value": 30,
                "interval_type": "days",
                "last_performed": "2020-01-01T00:00:00",
            }
        ],
    )

    from unittest.mock import AsyncMock, patch

    from pytest_homeassistant_custom_component.common import MockConfigEntry

    entry = MockConfigEntry(domain=DOMAIN, data={}, options={})
    entry.add_to_hass(hass)
    with (
        patch(
            "custom_components.tasks.async_register_panel",
            new=AsyncMock(),
        ),
        patch("custom_components.tasks.async_unregister_panel"),
    ):
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

    state = hass.states.get(entity_id_for(hass, "tasks_seed"))
    assert state is not None
    assert state.state == "on"


async def test_count_watcher_increments_on_transition(hass, setup_entry) -> None:
    data: TasksData = hass.data[DOMAIN]
    from custom_components.tasks.store import Task

    hass.states.async_set("binary_sensor.garage_door", "off")

    task = Task(
        id="tasks_count",
        title="Lube Garage Door",
        interval_value=1,
        interval_type="days",
        last_performed="2026-01-01T00:00:00",
        trigger_type="count",
        count_entity_id="binary_sensor.garage_door",
        count_threshold=3,
    )
    data.store.add(task)
    await hass.async_block_till_done()

    # off -> on increments
    hass.states.async_set("binary_sensor.garage_door", "on")
    await hass.async_block_till_done()
    assert task.current_count == 1

    # on -> on (attribute-only change) does not increment
    hass.states.async_set("binary_sensor.garage_door", "on", {"x": 1})
    await hass.async_block_till_done()
    assert task.current_count == 1

    # off -> on again increments
    hass.states.async_set("binary_sensor.garage_door", "off")
    hass.states.async_set("binary_sensor.garage_door", "on")
    await hass.async_block_till_done()
    assert task.current_count == 2

    # unrelated entity does nothing
    hass.states.async_set("binary_sensor.other", "on")
    await hass.async_block_till_done()
    assert task.current_count == 2


async def test_runtime_watcher_tolerates_transient_dip(hass, setup_entry) -> None:
    """A below-baseline reading is tolerated transiently, not persisted as 0."""
    data: TasksData = hass.data[DOMAIN]
    from custom_components.tasks.store import Task
    from custom_components.tasks.triggers import get_trigger

    hass.states.async_set("sensor.pump_hours", "100")

    task = Task(
        id="tasks_rt",
        title="Service Pump",
        interval_value=1,
        interval_type="days",
        last_performed="2026-01-01T00:00:00",
        trigger_type="runtime",
        runtime_entity_id="sensor.pump_hours",
        runtime_threshold=50,
    )
    data.store.add(task)
    await hass.async_block_till_done()
    assert task.runtime_baseline == 100

    # A momentary dip below the baseline must NOT permanently rewrite the
    # stored baseline to 0 (which would turn the sensor's lifetime total into
    # accumulated runtime once it recovers). delta() tolerates a below-
    # baseline reading transiently by treating the baseline as 0 for that
    # reading only, without persisting it.
    trigger = get_trigger("runtime")
    hass.states.async_set("sensor.pump_hours", "3")
    await hass.async_block_till_done()
    assert task.runtime_baseline == 100

    # When the sensor recovers to a normal reading, progress resumes from the
    # original stored baseline (140 - 100 = 40), NOT from 0 (which would give
    # 140 and instantly exceed the 50 threshold).
    hass.states.async_set("sensor.pump_hours", "140")
    await hass.async_block_till_done()
    assert task.runtime_baseline == 100
    assert trigger.delta(hass, task) == 40
    assert trigger.is_due(hass, task) is False


async def test_runtime_baseline_pending_when_sensor_unavailable(
    hass, setup_entry
) -> None:
    """Baseline is captured from the first real reading, not anchored at 0."""
    data: TasksData = hass.data[DOMAIN]
    from custom_components.tasks.store import Task
    from custom_components.tasks.triggers import get_trigger

    hass.states.async_set("sensor.gen_hours", "unavailable")

    task = Task(
        id="tasks_rt2",
        title="Service Generator",
        interval_value=1,
        interval_type="days",
        last_performed="2026-01-01T00:00:00",
        trigger_type="runtime",
        runtime_entity_id="sensor.gen_hours",
        runtime_threshold=50,
    )
    data.store.add(task)
    await hass.async_block_till_done()
    # Pending, not 0 — so it does not read as instantly due later.
    assert task.runtime_baseline is None

    trigger = get_trigger("runtime")
    hass.states.async_set("sensor.gen_hours", "1500")
    await hass.async_block_till_done()
    assert task.runtime_baseline == 1500
    assert trigger.is_due(hass, task) is False


async def test_services(hass, setup_entry) -> None:
    data: TasksData = hass.data[DOMAIN]
    from custom_components.tasks.store import Task

    task = Task(
        id="tasks_svc",
        title="Descale Machine",
        interval_value=1,
        interval_type="days",
        last_performed="2020-01-01T00:00:00",
        trigger_type="count",
        count_entity_id="binary_sensor.brew",
        count_threshold=10,
    )
    data.store.add(task)
    await hass.async_block_till_done()

    entity_id = entity_id_for(hass, task.id)
    assert hass.states.get(entity_id) is not None

    await hass.services.async_call(
        DOMAIN, SERVICE_INCREMENT_COUNT, {"entity_id": entity_id}, blocking=True
    )
    assert task.current_count == 1

    await hass.services.async_call(
        DOMAIN, SERVICE_RESET_COUNT, {"entity_id": entity_id}, blocking=True
    )
    assert task.current_count == 0

    await hass.services.async_call(
        DOMAIN,
        SERVICE_RESET,
        {"entity_id": entity_id, "performed_date": "2026-07-01"},
        blocking=True,
    )
    assert task.last_performed.startswith("2026-07-01")


async def test_entity_removed_with_task(hass, setup_entry) -> None:
    data: TasksData = hass.data[DOMAIN]
    from custom_components.tasks.store import Task

    task = Task(
        id="tasks_gone",
        title="Doomed Task",
        interval_value=1,
        interval_type="days",
        last_performed="2026-01-01T00:00:00",
    )
    data.store.add(task)
    await hass.async_block_till_done()
    entity_id = entity_id_for(hass, task.id)
    assert hass.states.get(entity_id) is not None

    data.store.delete(task.id)
    await hass.async_block_till_done()
    assert hass.states.get(entity_id) is None


async def test_service_reset_uses_local_calendar_date(hass, setup_entry) -> None:
    """performed_date is interpreted in HA's timezone, not as UTC."""
    await hass.config.async_set_time_zone("America/New_York")

    data: TasksData = hass.data[DOMAIN]
    from custom_components.tasks.store import Task

    task = Task(
        id="tasks_tz",
        title="Timezone Task",
        interval_value=30,
        interval_type="days",
        last_performed="2020-01-01T00:00:00",
    )
    data.store.add(task)
    await hass.async_block_till_done()

    await hass.services.async_call(
        DOMAIN,
        SERVICE_RESET,
        {"entity_id": entity_id_for(hass, task.id), "performed_date": "2026-07-01"},
        blocking=True,
    )
    # A naive-UTC interpretation would have stored 2026-06-30 here.
    assert task.last_performed.startswith("2026-07-01")


async def test_runtime_watcher_gates_insignificant_ticks(hass, setup_entry) -> None:
    """Sub-unit runtime ticks don't rewrite entity state; real changes do."""
    data: TasksData = hass.data[DOMAIN]
    from custom_components.tasks.store import Task

    hass.states.async_set("sensor.fan_hours", "100")
    task = Task(
        id="tasks_gate",
        title="Clean Fan",
        interval_value=1,
        interval_type="days",
        last_performed="2026-01-01T00:00:00",
        trigger_type="runtime",
        runtime_entity_id="sensor.fan_hours",
        runtime_threshold=50,
    )
    data.store.add(task)
    await hass.async_block_till_done()

    entity_id = entity_id_for(hass, task.id)
    assert hass.states.get(entity_id).attributes["runtime_delta"] == 0

    # Sub-unit tick: no push, entity attributes stay put
    hass.states.async_set("sensor.fan_hours", "100.4")
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).attributes["runtime_delta"] == 0

    # Whole-unit progress: pushed
    hass.states.async_set("sensor.fan_hours", "101.5")
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).attributes["runtime_delta"] == 1.5

    # Crossing the threshold flips the sensor on
    hass.states.async_set("sensor.fan_hours", "151.5")
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).state == "on"


async def test_unload_removes_services_and_data(hass, setup_entry) -> None:
    """Unloading the entry deregisters services and clears hass.data."""
    assert hass.services.has_service(DOMAIN, SERVICE_RESET)
    assert hass.services.has_service(DOMAIN, SERVICE_INCREMENT_COUNT)
    assert hass.services.has_service(DOMAIN, SERVICE_RESET_COUNT)

    assert await hass.config_entries.async_unload(setup_entry.entry_id)
    await hass.async_block_till_done()

    assert not hass.services.has_service(DOMAIN, SERVICE_RESET)
    assert not hass.services.has_service(DOMAIN, SERVICE_INCREMENT_COUNT)
    assert not hass.services.has_service(DOMAIN, SERVICE_RESET_COUNT)
    assert DOMAIN not in hass.data


async def test_unload_flushes_pending_save(hass, hass_storage, setup_entry) -> None:
    """A mutation within the delayed-save window is persisted on unload."""
    from custom_components.tasks.store import Task

    data: TasksData = hass.data[DOMAIN]
    data.store.add(
        Task(
            id="tasks_flush",
            title="Flush Test",
            interval_value=30,
            interval_type="days",
            last_performed="2026-01-01T00:00:00",
        )
    )
    # Unload before the 1s delayed save would fire.
    assert await hass.config_entries.async_unload(setup_entry.entry_id)
    await hass.async_block_till_done()

    stored = hass_storage[STORAGE_KEY]["data"]["tasks"]
    assert any(t["id"] == "tasks_flush" for t in stored)


async def test_tag_scan_without_tag_id_completes_nothing(hass, setup_entry) -> None:
    """A tag_scanned event with no tag_id must not complete orphaned tasks."""
    from homeassistant.components.tag.const import EVENT_TAG_SCANNED

    from custom_components.tasks.store import Task

    data: TasksData = hass.data[DOMAIN]
    data.store.add(
        Task(
            id="tasks_orphan",
            title="Orphan Tag Task",
            interval_value=30,
            interval_type="days",
            last_performed="2020-01-01T00:00:00",
            tag_id="tag.deleted",  # not present in the entity registry
        )
    )
    await hass.async_block_till_done()
    before = data.store.tasks["tasks_orphan"].last_performed

    hass.bus.async_fire(EVENT_TAG_SCANNED, {})  # no tag_id
    await hass.async_block_till_done()

    assert data.store.tasks["tasks_orphan"].last_performed == before


async def test_count_watcher_ignores_unavailable_to_on(hass, setup_entry) -> None:
    """A reconnect (unavailable -> on) must not count as an activation."""
    from custom_components.tasks.store import Task

    data: TasksData = hass.data[DOMAIN]
    data.store.add(
        Task(
            id="tasks_cnt",
            title="Count Task",
            interval_value=1,
            interval_type="days",
            last_performed="2026-01-01T00:00:00",
            trigger_type="count",
            count_entity_id="switch.appliance",
            count_threshold=5,
        )
    )
    await hass.async_block_till_done()

    hass.states.async_set("switch.appliance", "unavailable")
    await hass.async_block_till_done()
    hass.states.async_set("switch.appliance", "on")
    await hass.async_block_till_done()
    assert data.store.tasks["tasks_cnt"].current_count == 0

    # A genuine off -> on still counts.
    hass.states.async_set("switch.appliance", "off")
    await hass.async_block_till_done()
    hass.states.async_set("switch.appliance", "on")
    await hass.async_block_till_done()
    assert data.store.tasks["tasks_cnt"].current_count == 1


async def test_watchers_rebuild_for_shared_entity(hass, setup_entry) -> None:
    """A second task counting an already-watched entity still increments."""
    from custom_components.tasks.store import Task

    data: TasksData = hass.data[DOMAIN]
    for suffix in ("a", "b"):
        data.store.add(
            Task(
                id=f"tasks_{suffix}",
                title=f"Task {suffix}",
                interval_value=1,
                interval_type="days",
                last_performed="2026-01-01T00:00:00",
                trigger_type="count",
                count_entity_id="switch.shared",
                count_threshold=5,
            )
        )
        await hass.async_block_till_done()

    hass.states.async_set("switch.shared", "off")
    await hass.async_block_till_done()
    hass.states.async_set("switch.shared", "on")
    await hass.async_block_till_done()

    # Both tasks, including the one added after the entity was first watched.
    assert data.store.tasks["tasks_a"].current_count == 1
    assert data.store.tasks["tasks_b"].current_count == 1


async def test_tag_scan_completes_every_task_sharing_the_tag(hass, setup_entry) -> None:
    """A scan completes all tasks bound to that tag, and only those."""
    from homeassistant.components.tag.const import EVENT_TAG_SCANNED
    from homeassistant.helpers import entity_registry as er

    from custom_components.tasks.store import Task

    # A tag entity whose registry unique_id is the UUID the event carries.
    registry = er.async_get(hass)
    registry.async_get_or_create(
        "tag", "tag", "tag-uuid-1", suggested_object_id="kitchen"
    )

    data: TasksData = hass.data[DOMAIN]
    for task_id in ("tasks_tagged_a", "tasks_tagged_b"):
        data.store.add(
            Task(
                id=task_id,
                title=task_id,
                interval_value=30,
                interval_type="days",
                last_performed="2020-01-01T00:00:00",
                tag_id="tag.kitchen",
            )
        )
    data.store.add(
        Task(
            id="tasks_untagged",
            title="Untagged",
            interval_value=30,
            interval_type="days",
            last_performed="2020-01-01T00:00:00",
        )
    )
    await hass.async_block_till_done()
    untouched = data.store.tasks["tasks_untagged"].last_performed

    hass.bus.async_fire(EVENT_TAG_SCANNED, {"tag_id": "tag-uuid-1"})
    await hass.async_block_till_done()

    today = dt_util.start_of_local_day().isoformat()
    assert data.store.tasks["tasks_tagged_a"].last_performed == today
    assert data.store.tasks["tasks_tagged_b"].last_performed == today
    # A task without that tag is left alone.
    assert data.store.tasks["tasks_untagged"].last_performed == untouched


def _add_task(hass, **overrides) -> str:
    """Add a time-based task straight to the store and return its id."""
    fields = {
        "id": "tasks_svc",
        "title": "Change Filter",
        "interval_value": 7,
        "interval_type": "days",
        "last_performed": dt_util.start_of_local_day().isoformat(),
    }
    fields.update(overrides)
    data: TasksData = hass.data[DOMAIN]
    return data.store.add(Task(**fields))


async def _setup_from_storage(hass) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, data={}, options={})
    entry.add_to_hass(hass)
    with (
        patch("custom_components.tasks.async_register_panel", new=AsyncMock()),
        patch("custom_components.tasks.async_unregister_panel"),
    ):
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
    return entry


async def test_reset_rejects_out_of_range_date(hass, setup_entry) -> None:
    """9999-12-31 used to overflow next_due and take every entity down."""
    task_id = _add_task(hass)
    await hass.async_block_till_done()
    before = hass.data[DOMAIN].store.tasks[task_id].last_performed

    for bad in ("9999-12-31", "1066-10-14", "next tuesday"):
        with pytest.raises(ServiceValidationError, match="performed_date"):
            await hass.services.async_call(
                DOMAIN,
                SERVICE_RESET,
                {"entity_id": entity_id_for(hass, task_id), "performed_date": bad},
                blocking=True,
            )
    assert hass.data[DOMAIN].store.tasks[task_id].last_performed == before
    hass.data[DOMAIN].store.get_all()  # still renders


@pytest.mark.parametrize(
    "service", [SERVICE_RESET, SERVICE_SNOOZE_TASK, SERVICE_SEND_TASK_NOTIFICATION]
)
async def test_read_only_user_cannot_act_on_tasks(
    hass, setup_entry, hass_read_only_user, service
) -> None:
    """Plain services aren't entity-permission checked by HA; ours must be."""
    task_id = _add_task(hass)
    await hass.async_block_till_done()
    with pytest.raises(Unauthorized):
        await hass.services.async_call(
            DOMAIN,
            service,
            {"entity_id": entity_id_for(hass, task_id)},
            blocking=True,
            context=Context(user_id=hass_read_only_user.id),
        )
    assert hass.data[DOMAIN].store.tasks[task_id].history == []


async def test_regular_user_can_complete_but_not_change_counts(
    hass, setup_entry, hass_regular_user
) -> None:
    hass.states.async_set("input_boolean.washer", "off")
    task_id = _add_task(
        hass,
        trigger_type="count",
        count_entity_id="input_boolean.washer",
        count_threshold=5,
    )
    await hass.async_block_till_done()
    entity_id = entity_id_for(hass, task_id)
    user = Context(user_id=hass_regular_user.id)

    await hass.services.async_call(
        DOMAIN, SERVICE_RESET, {"entity_id": entity_id}, blocking=True, context=user
    )
    assert len(hass.data[DOMAIN].store.tasks[task_id].history) == 1

    # The websocket counterparts are admin-only; so are the services now.
    for service in (SERVICE_INCREMENT_COUNT, SERVICE_RESET_COUNT):
        with pytest.raises(Unauthorized):
            await hass.services.async_call(
                DOMAIN, service, {"entity_id": entity_id}, blocking=True, context=user
            )
    assert hass.data[DOMAIN].store.tasks[task_id].current_count == 0

    # Automations and scripts (no user) keep working.
    await hass.services.async_call(
        DOMAIN, SERVICE_INCREMENT_COUNT, {"entity_id": entity_id}, blocking=True
    )
    assert hass.data[DOMAIN].store.tasks[task_id].current_count == 1


@pytest.mark.parametrize(
    "service",
    [
        SERVICE_RESET,
        SERVICE_INCREMENT_COUNT,
        SERVICE_RESET_COUNT,
        SERVICE_SNOOZE_TASK,
        SERVICE_SEND_TASK_NOTIFICATION,
    ],
)
async def test_services_reject_non_task_entities(hass, setup_entry, service) -> None:
    """
    Unknown entities used to no-op silently; the integration's non-task
    entities (todo, calendar, any-due sensor) used to raise a raw RuntimeError.
    """
    any_due = er.async_get(hass).async_get_entity_id(
        "binary_sensor", DOMAIN, f"{DOMAIN}_any_task_due"
    )
    for entity_id in (any_due, "todo.tasks", "binary_sensor.typo"):
        with pytest.raises(ServiceValidationError, match="is not a task"):
            await hass.services.async_call(
                DOMAIN, service, {"entity_id": entity_id}, blocking=True
            )


async def test_mixed_case_count_entity_from_service_counts(hass, setup_entry) -> None:
    """A mixed-case id never matched the lowercase state events before."""
    hass.states.async_set("input_boolean.washer", "off")
    await hass.services.async_call(
        DOMAIN,
        "create_task",
        {
            "title": "Clean washer",
            "interval_value": 1,
            "trigger_type": "count",
            "count_entity_id": "input_boolean.Washer",
            "count_threshold": 2,
        },
        blocking=True,
    )
    for state in ("on", "off", "on"):
        hass.states.async_set("input_boolean.washer", state)
        await hass.async_block_till_done()
    (task,) = hass.data[DOMAIN].store.tasks.values()
    assert task.current_count == 2


async def test_non_finite_sensor_state_is_ignored(hass, setup_entry, caplog) -> None:
    """A "nan" reading used to become the baseline and crash the watcher."""
    hass.states.async_set("sensor.pump_hours", "unavailable")
    task_id = _add_task(
        hass,
        trigger_type="runtime",
        runtime_entity_id="sensor.pump_hours",
        runtime_threshold=100,
    )
    await hass.async_block_till_done()
    store = hass.data[DOMAIN].store
    assert store.tasks[task_id].runtime_baseline is None

    for reading in ("nan", "inf", "1_000"):
        hass.states.async_set("sensor.pump_hours", reading)
        await hass.async_block_till_done()
        assert store.tasks[task_id].runtime_baseline is None, reading

    hass.states.async_set("sensor.pump_hours", "5000")
    await hass.async_block_till_done()
    assert store.tasks[task_id].runtime_baseline == 5000
    assert store.get(task_id)["due"] is False
    hass.states.async_set("sensor.pump_hours", "5150")
    await hass.async_block_till_done()
    assert store.get(task_id)["due"] is True
    assert "Error while dispatching" not in caplog.text


async def test_corrupt_stored_fields_are_repaired(hass, hass_storage, caplog) -> None:
    """
    Values NaN/inf persist as (null), or hand edits, used to crash entity
    setup and the panel for every task; they are now repaired on load.
    """
    base = {"interval_type": "days", "last_performed": "2026-01-01T00:00:00"}
    seed_storage(
        hass_storage,
        {
            "tasks": [
                {
                    **base,
                    "id": "t_runtime",
                    "title": "Pump",
                    "interval_value": 1,
                    "trigger_type": "runtime",
                    "runtime_entity_id": "Sensor.Pump",
                    "runtime_threshold": None,
                    "runtime_baseline": None,
                },
                {**base, "id": "t_huge", "title": 7, "interval_value": 10**9},
                {**base, "id": "t_null", "title": "Null", "interval_value": None},
                {
                    **base,
                    "id": "t_group",
                    "title": "G",
                    "interval_value": 3,
                    "group_id": 12,
                    "notification_time": None,
                },
                {
                    **base,
                    "id": "t_date",
                    "title": "D",
                    "interval_value": 3,
                    "last_performed": "9999-12-31T00:00:00",
                },
            ],
            "groups": ["Kitchen", 5],
        },
    )
    await _setup_from_storage(hass)

    store = hass.data[DOMAIN].store
    tasks = store.tasks
    assert tasks["t_runtime"].runtime_threshold == 0
    assert tasks["t_runtime"].runtime_entity_id == "sensor.pump"
    assert tasks["t_huge"].interval_value == 36525
    assert tasks["t_huge"].title == "7"
    assert tasks["t_null"].interval_value == 1
    assert tasks["t_group"].group_id is None
    assert tasks["t_group"].notification_time == "09:00"
    assert store.get_groups() == ["Kitchen"]
    assert len(store.get_all()) == 5  # the panel renders
    for task_id in tasks:
        assert hass.states.get(entity_id_for(hass, task_id)) is not None
    # The out-of-range date reads as unparseable (due), not as a crash.
    assert store.get("t_date")["due"] is True
    assert "Repaired stored task" in caplog.text
    assert "Error while setting up" not in caplog.text


async def test_serialized_area_follows_entity_registry(hass, setup_entry) -> None:
    """The panel shows the registry area, which entity settings can change."""
    from homeassistant.helpers import area_registry as ar
    from homeassistant.helpers import label_registry as lr

    areas = ar.async_get(hass)
    kitchen = areas.async_create("Kitchen")
    garage = areas.async_create("Garage")
    label = lr.async_get(hass).async_create("Filters")

    data: TasksData = hass.data[DOMAIN]
    data.store.add(
        Task(
            id="tasks_area",
            title="Area Task",
            interval_value=30,
            interval_type="days",
            last_performed=dt_util.now().isoformat(),
            area_id=kitchen.id,
        )
    )
    await hass.async_block_till_done()
    entity_id = entity_id_for(hass, "tasks_area")
    registry = er.async_get(hass)
    assert registry.async_get(entity_id).area_id == kitchen.id
    assert data.store.get("tasks_area")["area_id"] == kitchen.id

    # Changed in the entity settings: the task's own copy is stale, the
    # serialized task follows the registry.
    registry.async_update_entity(entity_id, area_id=garage.id)
    assert data.store.get("tasks_area")["area_id"] == garage.id

    # update_task writes area and labels through to the registry.
    data.store.update_task(
        "tasks_area", {"area_id": kitchen.id, "labels": [label.label_id]}
    )
    entry = registry.async_get(entity_id)
    assert entry.area_id == kitchen.id
    assert entry.labels == {label.label_id}


async def test_counter_services_reject_non_count_task(hass, setup_entry) -> None:
    """increment_count / reset_count on a task without a counter fail loudly."""
    from custom_components.tasks.const import (
        SERVICE_INCREMENT_COUNT,
        SERVICE_RESET_COUNT,
    )

    data: TasksData = hass.data[DOMAIN]
    data.store.add(
        Task(
            id="tasks_timey",
            title="Time Task",
            interval_value=30,
            interval_type="days",
            last_performed=dt_util.now().isoformat(),
        )
    )
    await hass.async_block_till_done()
    for service in (SERVICE_INCREMENT_COUNT, SERVICE_RESET_COUNT):
        with pytest.raises(ServiceValidationError, match="not count-based"):
            await hass.services.async_call(
                DOMAIN,
                service,
                {"entity_id": entity_id_for(hass, "tasks_timey")},
                blocking=True,
            )


def _runtime_task(**overrides) -> Task:
    defaults = {
        "id": "tasks_rt",
        "title": "Service Pump",
        "interval_value": 1,
        "interval_type": "days",
        "last_performed": "2026-01-01T00:00:00",
        "trigger_type": "runtime",
        "runtime_entity_id": "sensor.pump_hours",
        "runtime_threshold": 100,
    }
    defaults.update(overrides)
    return Task(**defaults)


async def _set(hass, value: str) -> None:
    hass.states.async_set("sensor.pump_hours", value)
    await hass.async_block_till_done()


async def test_runtime_reset_carries_progress(hass, setup_entry) -> None:
    """
    A confirmed sensor reset keeps the progress made before it.

    It used to restart the count and then drop progress back to zero once
    the sensor climbed past the old baseline (here: 49 -> 0 at reading 50).
    """
    from custom_components.tasks.triggers import get_trigger

    trigger = get_trigger("runtime")
    hass.states.async_set("sensor.pump_hours", "50")
    data: TasksData = hass.data[DOMAIN]
    task = _runtime_task()
    data.store.add(task)
    await hass.async_block_till_done()
    assert task.runtime_baseline == 50

    await _set(hass, "80")
    assert trigger.delta(hass, task) == 30

    # First low reading: unconfirmed, nothing stored, no progress counted.
    await _set(hass, "0")
    assert task.runtime_baseline == 50
    assert trigger.delta(hass, task) == 0

    # Second low reading confirms the reset; the 30 carry over.
    await _set(hass, "10")
    assert trigger.delta(hass, task) == 40
    assert trigger.is_due(hass, task) is False

    # Climbing past the old baseline no longer drops progress.
    await _set(hass, "50")
    assert trigger.delta(hass, task) == 80
    await _set(hass, "70")
    assert trigger.delta(hass, task) == 100
    assert trigger.is_due(hass, task) is True


async def test_runtime_reset_confirmation_spans_unavailable(hass, setup_entry) -> None:
    """A device restart (unavailable, then a low value) still carries progress."""
    from custom_components.tasks.triggers import get_trigger

    trigger = get_trigger("runtime")
    hass.states.async_set("sensor.pump_hours", "50")
    data: TasksData = hass.data[DOMAIN]
    task = _runtime_task()
    data.store.add(task)
    await hass.async_block_till_done()

    await _set(hass, "80")
    await _set(hass, "unavailable")
    await _set(hass, "0")
    await _set(hass, "unavailable")
    await _set(hass, "5")
    assert trigger.delta(hass, task) == 35


async def test_runtime_reset_settling_lower_is_one_reset(hass, setup_entry) -> None:
    """A sensor that keeps dropping right after a reset re-baselines once."""
    from custom_components.tasks.triggers import get_trigger

    trigger = get_trigger("runtime")
    hass.states.async_set("sensor.pump_hours", "50")
    data: TasksData = hass.data[DOMAIN]
    task = _runtime_task()
    data.store.add(task)
    await hass.async_block_till_done()

    await _set(hass, "80")
    await _set(hass, "5")
    await _set(hass, "2")  # confirms, from the lower reading
    assert task.runtime_baseline == 2 - 30
    await _set(hass, "3")
    assert task.runtime_baseline == 2 - 30
    assert trigger.delta(hass, task) == 31


async def test_runtime_completion_discards_pending_reset(hass, setup_entry) -> None:
    """A low reading pending confirmation is void once the task re-baselines."""
    from custom_components.tasks.triggers import get_trigger

    trigger = get_trigger("runtime")
    hass.states.async_set("sensor.pump_hours", "50")
    data: TasksData = hass.data[DOMAIN]
    task = _runtime_task()
    data.store.add(task)
    await hass.async_block_till_done()

    await _set(hass, "80")
    await _set(hass, "2")  # pending
    data.store.update_last_performed(task.id)  # baseline := 2
    assert task.runtime_baseline == 2
    await _set(hass, "1")  # below the *new* baseline: a fresh pending reading
    assert task.runtime_baseline == 2
    await _set(hass, "6")
    assert trigger.delta(hass, task) == 4


async def test_runtime_readings_pruned_when_task_removed(hass, setup_entry) -> None:
    hass.states.async_set("sensor.pump_hours", "50")
    data: TasksData = hass.data[DOMAIN]
    data.store.add(_runtime_task())
    await hass.async_block_till_done()
    assert data.runtime_readings["tasks_rt"].last_good == 50

    data.store.delete("tasks_rt")
    await hass.async_block_till_done()
    assert "tasks_rt" not in data.runtime_readings


async def test_entities_share_the_registered_device(hass, setup_entry) -> None:
    """Setup registers one hub device, and every entity attaches to it."""
    from homeassistant.helpers import device_registry as dr
    from homeassistant.helpers import entity_registry as er

    from custom_components.tasks import const

    entry_id = setup_entry.entry_id
    devices = dr.async_entries_for_config_entry(dr.async_get(hass), entry_id)
    assert len(devices) == 1
    device = devices[0]
    assert device.identifiers == {(const.DOMAIN, const.DEVICE_KEY)}
    assert (device.name, device.manufacturer) == (const.NAME, const.MANUFACTURER)
    assert device.sw_version == const.VERSION

    entries = er.async_entries_for_config_entry(er.async_get(hass), entry_id)
    assert entries
    assert {entry.device_id for entry in entries} == {device.id}
