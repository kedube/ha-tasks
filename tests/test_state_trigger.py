"""Tests for the state trigger: tasks due because of another entity."""

import pytest
from homeassistant.exceptions import ServiceValidationError
from pytest_homeassistant_custom_component.common import async_capture_events

from custom_components.tasks import const
from custom_components.tasks.store import TaskStore, new_task_from_fields

FILTER = "binary_sensor.fridge_filter"
SALT = "sensor.softener_salt"


def _store(hass) -> TaskStore:
    return hass.data[const.DOMAIN].store


def _add(hass, **fields) -> str:
    """Add a state task through the shared API path, returning its id."""
    task = new_task_from_fields(
        {
            "title": "Replace fridge filter",
            "interval_value": 1,
            "interval_type": "days",
            "trigger_type": "state",
            "state_entity_id": FILTER,
            "state_value": "on",
            **fields,
        }
    )
    return _store(hass).add(task)


def _is_due(hass, task_id: str) -> bool:
    return _store(hass).get(task_id)["due"]


async def _set(hass, entity_id: str, state: str) -> None:
    hass.states.async_set(entity_id, state)
    await hass.async_block_till_done()


async def test_due_follows_entity(hass, setup_entry) -> None:
    """The task and its entity turn due with the entity, and clear with it."""
    await _set(hass, FILTER, "off")
    events = async_capture_events(hass, const.EVENT_TASK_DUE)
    task_id = _add(hass)
    await hass.async_block_till_done()
    entity_id = _store(hass)._entity_id_for(task_id)
    assert hass.states.get(entity_id).state == "off"

    await _set(hass, FILTER, "on")
    assert _is_due(hass, task_id) is True
    state = hass.states.get(entity_id)
    assert state.state == "on"
    assert state.attributes["state_entity_id"] == FILTER
    assert state.attributes["state_condition"] == "is"
    assert state.attributes["state_value"] == "on"
    assert [event.data["trigger_type"] for event in events] == ["state"]

    await _set(hass, FILTER, "off")
    assert _is_due(hass, task_id) is False
    assert hass.states.get(entity_id).state == "off"
    # Clearing by itself is not a completion.
    assert _store(hass).get(task_id)["history"] == []


async def test_already_met_on_creation_is_due(hass, setup_entry) -> None:
    await _set(hass, FILTER, "on")
    assert _is_due(hass, _add(hass)) is True


async def test_completion_acknowledges_until_condition_recurs(
    hass, setup_entry
) -> None:
    await _set(hass, FILTER, "on")
    task_id = _add(hass)
    await hass.async_block_till_done()

    _store(hass).update_last_performed(task_id)
    assert _is_due(hass, task_id) is False

    # Still on: attribute updates and dropouts must not raise it again.
    hass.states.async_set(FILTER, "on", {"battery": 50})
    await _set(hass, FILTER, "unavailable")
    await _set(hass, FILTER, "on")
    assert _is_due(hass, task_id) is False

    await _set(hass, FILTER, "off")
    await _set(hass, FILTER, "on")
    assert _is_due(hass, task_id) is True


async def test_unavailable_entity_keeps_task_due(hass, setup_entry) -> None:
    await _set(hass, FILTER, "on")
    task_id = _add(hass)
    await hass.async_block_till_done()

    for state in ("unavailable", "unknown"):
        await _set(hass, FILTER, state)
        assert _is_due(hass, task_id) is True
    hass.states.async_remove(FILTER)
    await hass.async_block_till_done()
    assert _is_due(hass, task_id) is True


@pytest.mark.parametrize(
    ("condition", "not_met", "met"),
    [("below", "10", "9.9"), ("above", "10", "10.1")],
)
async def test_numeric_conditions(hass, setup_entry, condition, not_met, met) -> None:
    await _set(hass, SALT, not_met)
    task_id = _add(
        hass, state_entity_id=SALT, state_condition=condition, state_value="10"
    )
    await hass.async_block_till_done()
    assert _is_due(hass, task_id) is False

    # A non-numeric reading says nothing about the condition.
    await _set(hass, SALT, "error")
    assert _is_due(hass, task_id) is False

    await _set(hass, SALT, met)
    assert _is_due(hass, task_id) is True


async def test_state_match_ignores_case(hass, setup_entry) -> None:
    await _set(hass, "sensor.dryer", "Clean Filter")
    task_id = _add(hass, state_entity_id="sensor.dryer", state_value="clean filter")
    assert _is_due(hass, task_id) is True


@pytest.mark.parametrize(
    "fields",
    [
        {"state_entity_id": None},
        {"state_value": None},
        {"state_value": "  "},
        {"state_value": "unavailable"},
        {"state_condition": "below", "state_value": "low"},
        {"state_condition": "above", "state_value": "nan"},
    ],
)
async def test_invalid_fields_rejected(hass, setup_entry, fields) -> None:
    with pytest.raises(RuntimeError):
        _add(hass, **fields)


async def test_editing_condition_reevaluates(hass, setup_entry) -> None:
    await _set(hass, SALT, "20")
    task_id = _add(
        hass, state_entity_id=SALT, state_condition="below", state_value="10"
    )
    await hass.async_block_till_done()
    assert _is_due(hass, task_id) is False

    _store(hass).update_task(task_id, {"state_value": "25"})
    assert _is_due(hass, task_id) is True

    # An edit that leaves the condition alone keeps an acknowledgement.
    _store(hass).update_last_performed(task_id)
    _store(hass).update_task(task_id, {"title": "Refill salt", "state_value": "25"})
    assert _is_due(hass, task_id) is False


async def test_switching_entity_moves_the_listener(hass, setup_entry) -> None:
    await _set(hass, FILTER, "off")
    await _set(hass, "binary_sensor.dryer_filter", "off")
    task_id = _add(hass)
    await hass.async_block_till_done()
    _store(hass).update_task(task_id, {"state_entity_id": "binary_sensor.dryer_filter"})
    await hass.async_block_till_done()

    await _set(hass, FILTER, "on")
    assert _is_due(hass, task_id) is False
    await _set(hass, "binary_sensor.dryer_filter", "on")
    assert _is_due(hass, task_id) is True


async def test_reload_keeps_acknowledgement_and_catches_up(hass, setup_entry) -> None:
    """A reload neither re-raises a handled task nor misses a change."""
    await _set(hass, FILTER, "on")
    await _set(hass, SALT, "50")
    done = _add(hass)
    missed = _add(hass, state_entity_id=SALT, state_condition="below", state_value="10")
    still_due = _add(hass, title="Order a spare filter")
    await hass.async_block_till_done()
    _store(hass).update_last_performed(done)
    await hass.async_block_till_done()

    assert await hass.config_entries.async_unload(setup_entry.entry_id)
    # While unloaded: one entity crosses its limit, the other drops out.
    await _set(hass, SALT, "5")
    await _set(hass, FILTER, "unavailable")
    events = async_capture_events(hass, const.EVENT_TASK_DUE)
    assert await hass.config_entries.async_setup(setup_entry.entry_id)
    await hass.async_block_till_done()

    assert _is_due(hass, done) is False
    assert _is_due(hass, still_due) is True
    assert _is_due(hass, missed) is True
    # Only the new one is announced.
    assert [event.data["task_id"] for event in events] == [missed]

    await _set(hass, FILTER, "on")
    assert _is_due(hass, done) is False
    assert [event.data["task_id"] for event in events] == [missed]


async def test_mark_overdue_until_completed(hass, setup_entry) -> None:
    await _set(hass, FILTER, "off")
    task_id = _add(hass)
    _store(hass).mark_overdue(task_id)
    assert _is_due(hass, task_id) is True
    _store(hass).update_last_performed(task_id)
    assert _is_due(hass, task_id) is False


async def test_create_task_service(hass, setup_entry) -> None:
    """An unquoted YAML on (a boolean) means the state "on"."""
    await _set(hass, FILTER, "on")
    data = {
        "title": "Replace fridge filter",
        "interval_value": 1,
        "trigger_type": "state",
        "state_entity_id": FILTER,
        "state_value": True,
    }
    response = await hass.services.async_call(
        const.DOMAIN, "create_task", data, blocking=True, return_response=True
    )
    task = _store(hass).get(response["task_id"])
    assert task["state_value"] == "on"
    assert task["due"] is True
    assert (task["next_due"], task["progress_target"]) == (None, None)

    del data["state_entity_id"]
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(const.DOMAIN, "create_task", data, blocking=True)


async def test_corrupt_stored_fields_are_repaired(hass, hass_storage) -> None:
    hass_storage["tasks.storage"] = {
        "version": 1,
        "minor_version": 5,
        "key": "tasks.storage",
        "data": {
            "tasks": [
                {
                    "id": "tasks_bad",
                    "title": "Bad",
                    "interval_value": 1,
                    "interval_type": "days",
                    "last_performed": "2026-01-01T00:00:00+00:00",
                    "trigger_type": "state",
                    "state_entity_id": "Sensor.Mixed",
                    "state_condition": "bogus",
                    "state_value": 5,
                    "state_met": None,
                    "state_due": "yes",
                }
            ],
            "groups": [],
        },
    }
    store = TaskStore(hass)
    await store.async_load()
    task = store.tasks["tasks_bad"]
    assert task.state_entity_id == "sensor.mixed"
    assert task.state_condition == "is"
    assert task.state_value is None
    assert (task.state_met, task.state_due) == (False, False)
    # Without a value there is nothing to compare: never due, never a crash.
    store.observe_state("tasks_bad", "5")
    assert store.get("tasks_bad")["due"] is False


async def test_websocket_add_and_update(hass, setup_entry, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    await _set(hass, SALT, "8")
    task = {
        "type": "tasks/add_task",
        "title": "Refill softener salt",
        "interval_value": 1,
        "interval_type": "days",
        "trigger_type": "state",
        "state_entity_id": "Sensor.Softener_Salt",
        "state_condition": "below",
        "state_value": " 10 ",
    }
    await client.send_json_auto_id(task)
    response = await client.receive_json()
    assert response["success"] is True
    task_id = response["result"]["id"]
    stored = _store(hass).get(task_id)
    assert (stored["state_entity_id"], stored["state_value"]) == (SALT, "10")
    assert stored["due"] is True

    await client.send_json_auto_id({**task, "state_value": None})
    response = await client.receive_json()
    assert response["error"]["code"] == "invalid_input"

    # The due flag is integration-managed, not client-writable.
    await client.send_json_auto_id(
        {
            "type": "tasks/update_task",
            "task_id": task_id,
            "updates": {"state_due": False},
        }
    )
    assert (await client.receive_json())["success"] is False
    assert _is_due(hass, task_id) is True
