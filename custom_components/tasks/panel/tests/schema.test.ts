import { describe, expect, it } from 'vitest';

import {
    TRIGGER_UPDATE_FIELDS,
    changedTaskUpdates,
    computeISODate,
    emptyTaskFormData,
    hasInvalidLastPerformed,
    monthOptions,
    notifyTargetOptions,
    taskFormToAddPayload,
    taskFormToUpdates,
    taskToFormData,
    validateTaskForm,
    withFieldChange,
} from '../src/schema';
import type { Task, TaskFormData } from '../src/types';

const formData = (overrides: Partial<TaskFormData> = {}): TaskFormData => ({
    ...emptyTaskFormData(),
    title: 'Test Task',
    interval_value: 30,
    interval_type: 'days',
    ...overrides,
});

describe('validateTaskForm', () => {
    it('requires a title', () => {
        expect(validateTaskForm(formData({ title: '  ' }))).toBe(false);
    });

    it('validates time tasks on interval fields', () => {
        expect(validateTaskForm(formData())).toBe(true);
        expect(validateTaskForm(formData({ interval_value: '' }))).toBe(false);
    });

    it('validates date tasks on anchor and interval', () => {
        const valid = formData({ trigger_type: 'date', anchor_date: '2026-10-01' });
        expect(validateTaskForm(valid)).toBe(true);
        expect(validateTaskForm({ ...valid, anchor_date: '' })).toBe(false);
        expect(validateTaskForm({ ...valid, anchor_date: '2026-02-30' })).toBe(false);
        expect(validateTaskForm({ ...valid, interval_value: '' })).toBe(false);
    });

    it('validates count tasks on entity and threshold', () => {
        const valid = formData({ trigger_type: 'count', count_entity_id: 'switch.x', count_threshold: 5 });
        expect(validateTaskForm(valid)).toBe(true);
        expect(validateTaskForm({ ...valid, count_entity_id: '' })).toBe(false);
        expect(validateTaskForm({ ...valid, count_threshold: '' })).toBe(false);
    });

    it('validates runtime tasks on sensor and threshold', () => {
        const valid = formData({ trigger_type: 'runtime', runtime_entity_id: 'sensor.x', runtime_threshold: 50 });
        expect(validateTaskForm(valid)).toBe(true);
        expect(validateTaskForm({ ...valid, runtime_entity_id: '' })).toBe(false);
    });

    it('validates state tasks on entity and a value that fits the condition', () => {
        const valid = formData({ trigger_type: 'state', state_entity_id: 'sensor.x', state_value: 'on', interval_value: '' });
        expect(validateTaskForm(valid)).toBe(true);
        expect(validateTaskForm({ ...valid, state_entity_id: '' })).toBe(false);
        expect(validateTaskForm({ ...valid, state_value: ' ' })).toBe(false);
        expect(validateTaskForm({ ...valid, state_value: 'unavailable' })).toBe(false);
        // The state picker emits undefined when cleared.
        expect(validateTaskForm({ ...valid, state_value: undefined as any })).toBe(false);

        const below = { ...valid, state_condition: 'below' as const };
        expect(validateTaskForm(below)).toBe(false);
        expect(validateTaskForm({ ...below, state_value: 0 })).toBe(true);
        expect(validateTaskForm({ ...below, state_value: '-2.5' })).toBe(true);
    });
});

describe('notifyTargetOptions', () => {
    const state = (friendly_name?: string) => ({ attributes: { friendly_name } });

    it('lists notify services and entities, but not send_message', () => {
        expect(notifyTargetOptions({
            services: { notify: { notify: {}, send_message: {}, persistent_notification: {} }, light: { turn_on: {} } },
            states: { 'notify.jane_example_com': state('Mail Jane'), 'notify.plain': state(), 'light.x': state('Lamp') },
        })).toEqual([
            { value: 'notify.jane_example_com', label: 'Mail Jane (notify.jane_example_com)' },
            { value: 'notify.persistent_notification', label: 'notify.persistent_notification' },
            { value: 'notify.plain', label: 'notify.plain' },
        ]);
    });

    it('lists a phone once, as the service that supports buttons', () => {
        const phone = {
            services: { notify: { mobile_app_pixel: {} } } as Record<string, Record<string, unknown>>,
            states: { 'notify.pixel': state('Pixel') },
            entities: { 'notify.pixel': { platform: 'mobile_app' } },
        };
        expect(notifyTargetOptions(phone).map((o) => o.value)).toEqual(['notify.mobile_app_pixel']);
        expect(notifyTargetOptions({ ...phone, services: {} }).map((o) => o.value)).toEqual(['notify.pixel']);
    });

    it('lists an entity once when a service shares its name, and copes with no data', () => {
        expect(notifyTargetOptions({ services: { notify: { mail: {} } }, states: { 'notify.mail': state('Mail') } })).toHaveLength(1);
        expect(notifyTargetOptions({})).toEqual([]);
    });
});

describe('withFieldChange', () => {
    it('clears the state value only when it switches between a state and a number', () => {
        const data = formData({ trigger_type: 'state', state_value: 'on' });
        const below = withFieldChange(data, 'state_condition', 'below');
        expect(below).toEqual({ ...data, state_condition: 'below', state_value: '' });
        const filled = withFieldChange(below, 'state_value', 10);
        expect(withFieldChange(filled, 'state_condition', 'above').state_value).toBe(10);
        expect(withFieldChange(filled, 'state_condition', 'is').state_value).toBe('');
        expect(withFieldChange(data, 'title', 'New').state_value).toBe('on');
    });
});

describe('state task payloads', () => {
    const data = formData({
        trigger_type: 'state', state_entity_id: 'sensor.salt', state_condition: 'below', state_value: 10, interval_value: '',
    });

    it('sends the condition as text with a placeholder interval', () => {
        expect(taskFormToAddPayload(data)).toMatchObject({
            trigger_type: 'state', interval_value: 1, interval_type: 'days',
            state_entity_id: 'sensor.salt', state_condition: 'below', state_value: '10',
        });
        expect(taskFormToAddPayload(formData())).not.toHaveProperty('state_condition');
    });

    it('sees no change when a stored value is reopened as is', () => {
        const stored = {
            id: 'x', title: 'Test Task', interval_value: 1, interval_type: 'days', last_performed: '2026-01-01T00:00:00+00:00',
            trigger_type: 'state', state_entity_id: 'sensor.salt', state_condition: 'below', state_value: '10',
        } as Task;
        const opened = taskToFormData(stored, undefined, []);
        const initial = taskFormToUpdates(opened, '2026-01-02');
        // The number box emits a number for the same value.
        expect(changedTaskUpdates(initial, taskFormToUpdates({ ...opened, state_value: 10 }, '2026-01-02'))).toEqual({});
        expect(changedTaskUpdates(initial, taskFormToUpdates({ ...opened, state_value: 15 }, '2026-01-02')))
            .toEqual({ state_value: '15' });
    });
});

describe('computeISODate', () => {
    it('returns the plain calendar date, never a browser-zone instant', () => {
        expect(computeISODate('2026-10-01')).toBe('2026-10-01');
        expect(computeISODate(' 2026-10-01 ')).toBe('2026-10-01');
    });

    it('keeps the date part of a stored datetime, dropping time and offset', () => {
        expect(computeISODate('2026-11-29T00:00:00+00:00')).toBe('2026-11-29');
        expect(computeISODate('2026-08-21T00:00:00-07:00')).toBe('2026-08-21');
    });

    it('rejects impossible calendar dates instead of rolling them over', () => {
        expect(computeISODate('2026-02-30')).toBeNull();
        expect(computeISODate('2026-13-01')).toBeNull();
        expect(computeISODate('2026-00-10')).toBeNull();
        expect(computeISODate('2026-04-31')).toBeNull();
        expect(computeISODate('2028-02-29')).toBe('2028-02-29');
        expect(computeISODate('2026-02-29')).toBeNull();
    });

    it("rejects years outside the backend's supported range", () => {
        expect(computeISODate('1899-12-31')).toBeNull();
        expect(computeISODate('2201-01-01')).toBeNull();
        expect(computeISODate('9999-12-31')).toBeNull();
    });

    it('rejects blank and garbage', () => {
        expect(computeISODate('')).toBeNull();
        expect(computeISODate(undefined)).toBeNull();
        expect(computeISODate('not-a-date')).toBeNull();
        expect(computeISODate('01/15/2026')).toBeNull();
    });

    it('flags only a non-blank invalid last-performed value', () => {
        expect(hasInvalidLastPerformed(formData({ last_performed: '' }))).toBe(false);
        expect(hasInvalidLastPerformed(formData({ last_performed: '2026-10-01' }))).toBe(false);
        expect(hasInvalidLastPerformed(formData({ last_performed: '2026-02-30' }))).toBe(true);
    });
});

describe('payload builders', () => {
    it('includes anchor_date only for date tasks', () => {
        const datePayload = taskFormToAddPayload(
            formData({ trigger_type: 'date', anchor_date: '2026-10-01' }),
        );
        expect(datePayload.anchor_date).toBe('2026-10-01');
        expect(datePayload.trigger_type).toBe('date');
        expect(datePayload.interval_value).toBe(30);

        const timePayload = taskFormToAddPayload(formData());
        expect(timePayload.anchor_date).toBeUndefined();
    });

    it('nulls anchor_date when a task is retyped away from date', () => {
        const updates = taskFormToUpdates(formData(), '2026-08-21');
        expect(updates.anchor_date).toBeNull();
        expect(updates.trigger_type).toBe('time');
    });

    it('strips a datetime suffix from the anchor defensively', () => {
        const updates = taskFormToUpdates(
            formData({ trigger_type: 'date', anchor_date: '2026-10-01T00:00:00' }),
            '2026-08-21',
        );
        expect(updates.anchor_date).toBe('2026-10-01');
    });

    it('zeroes count/runtime fields for time tasks', () => {
        const payload = taskFormToUpdates(formData(), '2026-08-21');
        expect(payload.count_entity_id).toBeNull();
        expect(payload.count_threshold).toBe(0);
        expect(payload.runtime_entity_id).toBeNull();
        expect(payload.runtime_threshold).toBe(0);
    });

    it('normalizes interval fields for count tasks', () => {
        const payload = taskFormToAddPayload(
            formData({ trigger_type: 'count', count_entity_id: 'switch.x', count_threshold: 60, interval_value: '' }),
        );
        expect(payload.interval_value).toBe(1);
        expect(payload.interval_type).toBe('days');
        expect(payload.count_entity_id).toBe('switch.x');
        expect(payload.count_threshold).toBe(60);
    });
});

describe('taskToFormData', () => {
    it('round-trips the anchor date and years interval', () => {
        const task = {
            id: 'tasks_x',
            title: 'Winterize',
            trigger_type: 'date',
            interval_value: 1,
            interval_type: 'years',
            anchor_date: '2026-10-01',
            last_performed: '2026-08-21T00:00:00-07:00',
        } as Task;
        const data = taskToFormData(task, undefined, []);
        expect(data.anchor_date).toBe('2026-10-01');
        expect(data.interval_type).toBe('years');
        expect(data.trigger_type).toBe('date');
    });
});

describe('active months', () => {
    it('sends numeric active_months for seasonal time tasks', () => {
        const payload = taskFormToAddPayload(
            formData({ active_months: ['4', '5', '10'] }),
        );
        expect(payload.active_months).toEqual([4, 5, 10]);
    });

    it('omits active_months from add payloads when empty', () => {
        const payload = taskFormToAddPayload(formData());
        expect(payload.active_months).toBeUndefined();
    });

    it('clears active_months when a task is retyped away from time', () => {
        const updates = taskFormToUpdates(
            formData({ trigger_type: 'date', anchor_date: '2026-10-01', active_months: ['4'] }),
            '2026-08-21',
        );
        expect(updates.active_months).toEqual([]);
    });

    it('always includes active_months in update payloads so it can be cleared', () => {
        const updates = taskFormToUpdates(
            formData({ active_months: [] }),
            '2026-08-21',
        );
        expect(updates.active_months).toEqual([]);
    });

    it('round-trips task months into string form values', () => {
        const task = {
            id: 'tasks_x',
            title: 'Mow',
            interval_value: 2,
            interval_type: 'weeks',
            last_performed: '2026-08-21T00:00:00-07:00',
            active_months: [4, 5],
        } as Task;
        expect(taskToFormData(task, undefined, []).active_months).toEqual(['4', '5']);
    });
});

describe('monthOptions', () => {
    it('returns twelve localized month options', () => {
        const options = monthOptions('en');
        expect(options).toHaveLength(12);
        expect(options[0]).toEqual({ value: '1', label: 'January' });
        expect(options[11].label).toBe('December');
        expect(monthOptions('de')[2].label).toBe('März');
    });

    it('falls back to English for unknown locales', () => {
        expect(monthOptions('not-a-locale!')[0].label).toBe('January');
    });
});

describe('last_performed on add', () => {
    it('omits last_performed for a date task with a blank field', () => {
        const payload = taskFormToAddPayload(
            formData({ trigger_type: 'date', anchor_date: '2026-10-01', last_performed: '' }),
        );
        expect('last_performed' in payload).toBe(false);
    });

    it('omits a blank last_performed for time tasks too, leaving "today" to the backend', () => {
        // The backend resolves today in Home Assistant's time zone; a
        // browser-computed today is the previous day for a browser ahead
        // of it.
        const payload = taskFormToAddPayload(formData({ last_performed: '' }));
        expect('last_performed' in payload).toBe(false);
    });

    it('sends an explicitly chosen date as a plain calendar date', () => {
        const payload = taskFormToAddPayload(
            formData({ trigger_type: 'date', anchor_date: '2026-10-01', last_performed: '2026-08-01' }),
        );
        expect(payload.last_performed).toBe('2026-08-01');
        expect(payload.anchor_date).toBe('2026-10-01');
    });
});

describe('taskFormToUpdates', () => {
    it('sends last_performed as a plain date and resolves blank to the given today', () => {
        expect(taskFormToUpdates(formData({ last_performed: '2026-11-29T00:00:00+00:00' }), '2026-12-01').last_performed)
            .toBe('2026-11-29');
        expect(taskFormToUpdates(formData({ last_performed: '' }), '2026-12-01').last_performed)
            .toBe('2026-12-01');
    });

    it('sends an empty label list when the picker was cleared', () => {
        const data = { ...formData(), label: undefined } as unknown as TaskFormData;
        expect(taskFormToUpdates(data, '2026-12-01').labels).toEqual([]);
    });
});

describe('changedTaskUpdates', () => {
    const task = {
        id: 'tasks_x',
        title: 'Filter',
        trigger_type: 'time',
        interval_value: 3,
        interval_type: 'months',
        last_performed: '2026-11-29T00:00:00+00:00',
        group_id: 'HVAC',
        active_months: [4, 5],
    } as Task;
    const entity = { entity_id: 'binary_sensor.filter', unique_id: 'tasks_x', platform: 'tasks', area_id: 'kitchen', labels: ['a', 'b'] };
    const labels = [{ label_id: 'a', name: 'A' }, { label_id: 'b', name: 'B' }];
    const opened = taskToFormData(task, entity, labels);
    const initial = taskFormToUpdates(opened, '2026-12-01');

    it('sends nothing when nothing changed', () => {
        expect(changedTaskUpdates(initial, taskFormToUpdates({ ...opened }, '2026-12-01'))).toEqual({});
    });

    it('sends only the edited field — not last_performed, labels, or area', () => {
        const updates = changedTaskUpdates(initial, taskFormToUpdates({ ...opened, title: 'Furnace filter' }, '2026-12-01'));
        expect(updates).toEqual({ title: 'Furnace filter' });
    });

    it('ignores a reordered label or month list', () => {
        const reordered = { ...opened, label: ['b', 'a'], active_months: ['5', '4'] };
        expect(changedTaskUpdates(initial, taskFormToUpdates(reordered, '2026-12-01'))).toEqual({});
    });

    it('sends a changed last_performed, labels, or area', () => {
        const edited = { ...opened, last_performed: '2026-11-15', label: ['a'], area: '' };
        expect(changedTaskUpdates(initial, taskFormToUpdates(edited, '2026-12-01'))).toEqual({
            last_performed: '2026-11-15',
            labels: ['a'],
            area_id: null,
        });
    });

    it('sends every trigger field when the trigger type changes', () => {
        const retyped = { ...opened, trigger_type: 'count' as const, count_entity_id: 'switch.x', count_threshold: 5 };
        const updates = changedTaskUpdates(initial, taskFormToUpdates(retyped, '2026-12-01'));
        expect(Object.keys(updates).sort()).toEqual([...TRIGGER_UPDATE_FIELDS].sort());
        expect(updates).toMatchObject({
            trigger_type: 'count',
            interval_value: 1,
            interval_type: 'days',
            anchor_date: null,
            active_months: [],
            count_entity_id: 'switch.x',
            count_threshold: 5,
            runtime_entity_id: null,
            runtime_threshold: 0,
            state_entity_id: null,
            state_condition: 'is',
            state_value: null,
        });
    });
});
