import { describe, expect, it } from 'vitest';

import { csvRowToFormData, csvToTasks, parseCsv, tasksToCsv } from '../src/csv';
import { taskFormToAddPayload } from '../src/schema';
import type { Task } from '../src/types';

describe('parseCsv', () => {
    it('parses simple rows and drops blank lines', () => {
        expect(parseCsv('a,b,c\n\n1,2,3\n')).toEqual([
            ['a', 'b', 'c'],
            ['1', '2', '3'],
        ]);
    });

    it('handles quoted fields with commas, quotes, and newlines', () => {
        const text = 'title,description\n"Clean, oil","He said ""go""\nnow"\n';
        expect(parseCsv(text)).toEqual([
            ['title', 'description'],
            ['Clean, oil', 'He said "go"\nnow'],
        ]);
    });

    it('accepts CRLF line endings', () => {
        expect(parseCsv('a,b\r\n1,2\r\n')).toEqual([['a', 'b'], ['1', '2']]);
    });

    it('ignores a byte-order mark, even before a quoted header', () => {
        expect(parseCsv('\uFEFF"title","group_id"\r\nA,B\r\n')).toEqual([['title', 'group_id'], ['A', 'B']]);
        expect(csvToTasks(parseCsv('\uFEFF"title"\r\nA\r\n')).tasks.map((t) => t.title)).toEqual(['A']);
    });
});

describe('csvToTasks', () => {
    const HEADER = 'title,description,interval_value,interval_type,last_performed,icon,group_id';

    it('maps well-formed rows to tasks', () => {
        const rows = parseCsv(
            `${HEADER}\nReplace filter,MERV 13,90,days,2026-01-15,mdi:air-filter,HVAC\n`,
        );
        const result = csvToTasks(rows);
        expect(result.errors).toEqual([]);
        expect(result.tasks).toEqual([{
            title: 'Replace filter',
            description: 'MERV 13',
            trigger_type: 'time',
            interval_value: 90,
            interval_type: 'days',
            last_performed: '2026-01-15',
            icon: 'mdi:air-filter',
            group_id: 'HVAC',
        }]);
    });

    it('applies defaults for omitted optional columns', () => {
        const result = csvToTasks(parseCsv('title\nJust a title\n'));
        expect(result.tasks).toEqual([{
            title: 'Just a title',
            description: undefined,
            trigger_type: 'time',
            interval_value: 30,
            interval_type: 'days',
            last_performed: undefined,
            icon: undefined,
            group_id: undefined,
        }]);
    });

    it('skips bad rows with line-numbered errors without dropping good ones', () => {
        const rows = parseCsv([
            HEADER,
            ',missing title,30,days,,,',
            'Bad interval,,abc,days,,,',
            'Bad unit,,30,fortnights,,,',
            'Bad date,,30,days,01/15/2026,,',
            'Good,,30,days,,,',
        ].join('\n'));
        const result = csvToTasks(rows);
        expect(result.tasks.map((task) => task.title)).toEqual(['Good']);
        expect(result.errors).toHaveLength(4);
        expect(result.errors[0]).toContain('Line 2');
        expect(result.errors[3]).toContain('YYYY-MM-DD');
    });

    it('requires a title header', () => {
        const result = csvToTasks(parseCsv('name,interval\nX,30\n'));
        expect(result.tasks).toEqual([]);
        expect(result.errors[0]).toContain('title');
    });

    it('rejects impossible dates instead of rolling them over', () => {
        const result = csvToTasks(parseCsv('title,last_performed\nA,2026-02-30\nB,2026-13-45\nC,2028-02-29\n'));
        expect(result.tasks.map((task) => task.last_performed)).toEqual(['2028-02-29']);
        expect(result.errors).toHaveLength(2);
        expect(result.errors[0]).toContain('Line 2');
        expect(result.errors[1]).toContain('Line 3');
    });

    it('localizes its errors', () => {
        const result = csvToTasks(parseCsv('title,icon\n,mdi:x\nOk,\n'), 'de');
        expect(result.errors).toEqual(['Zeile 2: Titel fehlt.']);
        expect(csvToTasks([], 'fr').errors).toEqual(['Le fichier est vide.']);
    });
});

describe('csvToTasks trigger columns', () => {
    const HEADER = 'title,trigger_type,interval_value,interval_type,anchor_date,active_months,'
        + 'count_entity_id,count_threshold,runtime_entity_id,runtime_threshold';
    const parse = (...lines: string[]) => csvToTasks(parseCsv([HEADER, ...lines].join('\n')));

    it('imports every trigger type', () => {
        const result = parse(
            'Mow,time,2,weeks,,4 5;10,,,,',
            'Winterize,date,1,years,2026-10-15,,,,,',
            'Descale,count,,,,,Switch.Coffee,60,,',
            'Furnace filter,runtime,,,,,,,sensor.furnace_hours,250.5',
        );
        expect(result.errors).toEqual([]);
        expect(result.tasks).toEqual([
            expect.objectContaining({ trigger_type: 'time', interval_value: 2, interval_type: 'weeks', active_months: [4, 5, 10] }),
            expect.objectContaining({ trigger_type: 'date', interval_value: 1, interval_type: 'years', anchor_date: '2026-10-15' }),
            expect.objectContaining({ trigger_type: 'count', count_entity_id: 'switch.coffee', count_threshold: 60, interval_value: 1, interval_type: 'days' }),
            expect.objectContaining({ trigger_type: 'runtime', runtime_entity_id: 'sensor.furnace_hours', runtime_threshold: 250.5 }),
        ]);
    });

    it('validates trigger fields the way the form does', () => {
        const result = parse(
            'A,weekly,,,,,,,,',
            'B,date,1,years,,,,,,',
            'C,date,1,years,2026-02-30,,,,,',
            'D,time,1,months,,13,,,,',
            'E,count,,,,,cover.garage,5,,',
            'F,count,,,,,switch.x,0,,',
            'G,count,,,,,switch.x,2.5,,',
            'H,runtime,,,,,,,switch.x,10',
            'I,runtime,,,,,,,sensor.x,0',
            'J,count,,,,,,,,',
        );
        expect(result.tasks).toEqual([]);
        expect(result.errors).toHaveLength(10);
        expect(result.errors[0]).toContain('trigger_type');
        expect(result.errors[1]).toContain('anchor_date');
        expect(result.errors[2]).toContain('anchor_date');
        expect(result.errors[3]).toContain('active_months');
        expect(result.errors[4]).toContain('count_entity_id');
        expect(result.errors[5]).toContain('count_threshold');
        expect(result.errors[6]).toContain('count_threshold');
        expect(result.errors[7]).toContain('runtime_entity_id');
        expect(result.errors[8]).toContain('runtime_threshold');
        expect(result.errors[9]).toContain('count_entity_id');
    });

    it('ignores interval columns for count and runtime tasks', () => {
        const result = parse('Descale,count,abc,fortnights,,,switch.coffee,60,,');
        expect(result.errors).toEqual([]);
        expect(result.tasks[0]).toMatchObject({ interval_value: 1, interval_type: 'days' });
    });

    it('builds the same add payload as the form', () => {
        const [row] = parse('Descale,count,,,,,switch.coffee,60,,').tasks;
        expect(taskFormToAddPayload(csvRowToFormData(row))).toMatchObject({
            title: 'Descale',
            trigger_type: 'count',
            interval_value: 1,
            interval_type: 'days',
            count_entity_id: 'switch.coffee',
            count_threshold: 60,
            icon: 'mdi:calendar-check',
        });
        const [dated] = csvToTasks(parseCsv('title,trigger_type,anchor_date,last_performed\nW,date,2026-10-15,2026-01-02')).tasks;
        const payload = taskFormToAddPayload(csvRowToFormData(dated));
        expect(payload).toMatchObject({ trigger_type: 'date', anchor_date: '2026-10-15', last_performed: '2026-01-02' });
        // A blank last_performed is left to the backend's default.
        const [blank] = csvToTasks(parseCsv('title\nX')).tasks;
        expect('last_performed' in taskFormToAddPayload(csvRowToFormData(blank))).toBe(false);
    });
});

describe('tasksToCsv', () => {
    it('round-trips through the importer', () => {
        const tasks = [
            {
                id: 'x',
                title: 'Clean, gutters',
                description: 'With "care"',
                interval_value: 6,
                interval_type: 'months',
                last_performed: '2026-08-01T00:00:00-07:00',
                icon: 'mdi:home-roof',
                group_id: 'Exterior',
            },
        ] as Task[];
        const parsed = csvToTasks(parseCsv(tasksToCsv(tasks)));
        expect(parsed.errors).toEqual([]);
        expect(parsed.tasks).toEqual([{
            title: 'Clean, gutters',
            description: 'With "care"',
            trigger_type: 'time',
            interval_value: 6,
            interval_type: 'months',
            last_performed: '2026-08-01',
            icon: 'mdi:home-roof',
            group_id: 'Exterior',
        }]);
    });
});

describe('tasksToCsv trigger round-trip', () => {
    const base = { last_performed: '2026-08-01T00:00:00-07:00', interval_value: 1, interval_type: 'days' };
    const tasks = [
        { ...base, id: 'a', title: 'Mow', trigger_type: 'time', interval_value: 2, interval_type: 'weeks', active_months: [4, 5, 10] },
        { ...base, id: 'b', title: 'Winterize', trigger_type: 'date', interval_type: 'years', anchor_date: '2026-10-15' },
        { ...base, id: 'c', title: 'Descale', trigger_type: 'count', count_entity_id: 'switch.coffee', count_threshold: 60 },
        { ...base, id: 'd', title: 'Filter', trigger_type: 'runtime', runtime_entity_id: 'sensor.hours', runtime_threshold: 250.5 },
        // Stale fields of an earlier trigger type are not exported.
        { ...base, id: 'e', title: 'Retyped', trigger_type: 'time', anchor_date: '2026-01-01', count_entity_id: 'switch.old', count_threshold: 3 },
    ] as Task[];

    it('keeps trigger type and fields through export and import', () => {
        const parsed = csvToTasks(parseCsv(tasksToCsv(tasks)));
        expect(parsed.errors).toEqual([]);
        expect(parsed.tasks).toEqual([
            expect.objectContaining({ title: 'Mow', trigger_type: 'time', interval_value: 2, interval_type: 'weeks', active_months: [4, 5, 10] }),
            expect.objectContaining({ title: 'Winterize', trigger_type: 'date', interval_type: 'years', anchor_date: '2026-10-15' }),
            expect.objectContaining({ title: 'Descale', trigger_type: 'count', count_entity_id: 'switch.coffee', count_threshold: 60 }),
            expect.objectContaining({ title: 'Filter', trigger_type: 'runtime', runtime_entity_id: 'sensor.hours', runtime_threshold: 250.5 }),
            expect.objectContaining({ title: 'Retyped', trigger_type: 'time' }),
        ]);
        expect(parsed.tasks[4].anchor_date).toBeUndefined();
        expect(parsed.tasks[4].count_entity_id).toBeUndefined();
    });

    it('still imports files from before the trigger columns', () => {
        const legacy = 'title,description,interval_value,interval_type,last_performed,icon,group_id\nA,,90,days,2026-01-15,,\n';
        const parsed = csvToTasks(parseCsv(legacy));
        expect(parsed.errors).toEqual([]);
        expect(parsed.tasks).toEqual([expect.objectContaining({ title: 'A', trigger_type: 'time', interval_value: 90 })]);
    });
});

describe('formula injection', () => {
    it('neutralizes cells starting with formula characters on export', () => {
        const tasks = [
            {
                id: 'x',
                title: '=1+2',
                description: '+SUM(A1:A9)',
                interval_value: 30,
                interval_type: 'days',
                last_performed: '2026-08-01T00:00:00-07:00',
            },
        ] as Task[];
        const lines = tasksToCsv(tasks).split('\r\n');
        expect(lines[1].startsWith("'=1+2")).toBe(true);
        expect(lines[1]).toContain("'+SUM");
    });

    it('leaves ordinary values untouched', () => {
        const tasks = [
            {
                id: 'x',
                title: 'Clean gutters',
                interval_value: 30,
                interval_type: 'days',
                last_performed: '2026-08-01T00:00:00-07:00',
            },
        ] as Task[];
        expect(tasksToCsv(tasks)).toContain('Clean gutters,');
    });

    it('neutralizes a leading carriage return too', () => {
        const tasks = [
            { id: 'x', title: '\r=1+1', interval_value: 30, interval_type: 'days', last_performed: '2026-08-01' },
        ] as Task[];
        expect(tasksToCsv(tasks).split('\r\n')[1].startsWith(`"'\r=1+1"`)).toBe(true);
    });

    it('strips the neutralizing apostrophe on re-import, so values round-trip', () => {
        const values = ['=1+2', '+SUM(A1:A9)', '-20 check', '@Garage', "'=already quoted", "''@two", "it's fine", "'plain"];
        const tasks = values.map((value, i) => ({
            id: `t${i}`,
            title: value,
            description: value,
            group_id: value,
            interval_value: 30,
            interval_type: 'days',
            last_performed: '2026-08-01',
        })) as Task[];
        const parsed = csvToTasks(parseCsv(tasksToCsv(tasks)));
        expect(parsed.errors).toEqual([]);
        expect(parsed.tasks.map((task) => task.title)).toEqual(values);
        expect(parsed.tasks.map((task) => task.description)).toEqual(values);
        expect(parsed.tasks.map((task) => task.group_id)).toEqual(values);
    });
});

describe('state task CSV', () => {
    const header = 'title,trigger_type,state_entity_id,state_condition,state_value';

    it('round-trips through export and import', () => {
        const base = { interval_value: 1, interval_type: 'days' as const, last_performed: '2026-01-15T00:00:00+00:00', trigger_type: 'state' as const };
        const csv = tasksToCsv([
            { ...base, id: 'a', title: 'Filter', state_entity_id: 'binary_sensor.filter', state_condition: 'is', state_value: 'on' },
            { ...base, id: 'b', title: 'Drain', state_entity_id: 'sensor.temp', state_condition: 'below', state_value: '-5' },
        ]);
        const { tasks, errors } = csvToTasks(parseCsv(csv));
        expect(errors).toEqual([]);
        expect(tasks).toEqual([
            expect.objectContaining({ trigger_type: 'state', state_entity_id: 'binary_sensor.filter', state_condition: 'is', state_value: 'on' }),
            expect.objectContaining({ trigger_type: 'state', state_entity_id: 'sensor.temp', state_condition: 'below', state_value: '-5' }),
        ]);
    });

    it('defaults the condition and reports bad rows', () => {
        const { tasks, errors } = csvToTasks(parseCsv([
            header,
            'A,state,Sensor.X,,Replace',
            'B,state,,is,on',
            'C,state,sensor.x,equals,on',
            'D,state,sensor.x,below,low',
            'E,state,sensor.x,is,',
        ].join('\n')));
        expect(tasks).toEqual([expect.objectContaining({ state_entity_id: 'sensor.x', state_condition: 'is', state_value: 'Replace' })]);
        expect(errors).toHaveLength(4);
        expect(errors[0]).toContain('state_entity_id');
        expect(errors[1]).toContain('"equals"');
        expect(errors[2]).toContain('state_value');
        expect(errors[3]).toContain('state_value');
    });
});
