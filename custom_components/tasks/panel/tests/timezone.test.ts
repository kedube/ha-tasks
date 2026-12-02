import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { computeTaskSchedule } from '../src/compute';
import { computeISODate, emptyTaskFormData, taskFormToAddPayload, taskFormToUpdates } from '../src/schema';

/**
 * Dates must not shift when the browser's time zone differs from Home
 * Assistant's. This file runs in a zone far ahead of UTC (UTC+14) — where
 * turning a browser-local midnight into a UTC instant lands on the previous
 * day — while vitest.config.ts runs everything else in America/Los_Angeles.
 */
const ORIGINAL_TZ = process.env.TZ;

beforeAll(() => {
    process.env.TZ = 'Pacific/Kiritimati';
});

afterAll(() => {
    process.env.TZ = ORIGINAL_TZ;
});

describe('in a browser zone ahead of UTC', () => {
    it('really runs in that zone', () => {
        expect(new Date(2026, 10, 30).getTimezoneOffset()).toBe(-14 * 60);
    });

    it('sends form dates as the same calendar date', () => {
        expect(computeISODate('2026-11-30')).toBe('2026-11-30');
        expect(computeISODate('2026-01-01')).toBe('2026-01-01');
        expect(computeISODate('2026-11-29T00:00:00-05:00')).toBe('2026-11-29');
    });

    it('builds add and update payloads without a day shift', () => {
        const data = { ...emptyTaskFormData(), title: 'Filter', interval_value: 30 as const, last_performed: '2026-11-30' };
        expect(taskFormToAddPayload(data).last_performed).toBe('2026-11-30');
        // An unchanged edit re-reads the stored value: it must come back
        // exactly, not a day earlier on every save.
        const stored = { ...data, last_performed: '2026-11-30T00:00:00-05:00' };
        expect(taskFormToUpdates(stored, '2026-12-01').last_performed).toBe('2026-11-30');
    });

    it("counts days in Home Assistant's zone, not the browser's", () => {
        // 03:00 UTC on Dec 1 is still Nov 30 in New York but already the
        // afternoon of Dec 1 here.
        const now = new Date(Date.UTC(2026, 11, 1, 3));
        const task = {
            id: 'tasks_x',
            title: 'Filter',
            interval_value: 30,
            interval_type: 'days' as const,
            trigger_type: 'time' as const,
            last_performed: '2026-11-30T00:00:00-05:00',
            next_due: '2026-12-01T00:00:00-05:00',
            due: false,
        };
        const ha = computeTaskSchedule(task, 14, now, 'America/New_York');
        expect(ha.daysUntilDue).toBe(1);
        expect(ha.completedToday).toBe(true);
        const browser = computeTaskSchedule(task, 14, now);
        expect(browser.daysUntilDue).toBe(0);
        expect(browser.completedToday).toBe(false);
    });
});
