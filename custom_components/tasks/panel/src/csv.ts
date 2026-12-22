import { localize } from '../localize/localize';
import { datePart } from './compute';
import { COUNT_ENTITY_DOMAINS, STATE_CONDITIONS, computeISODate, computeStateValue, emptyTaskFormData } from './schema';
import { INTERVAL_TYPES, IntervalType, StateCondition, Task, TaskFormData, TriggerType } from './types';

/**
 * Minimal CSV support for task import/export. Pure and DOM-free so the
 * parsing rules are unit-testable; file reading and downloads live in the
 * components that use this module.
 */

/**
 * Columns written on export and understood on import; `title` is the only
 * required one. The trigger columns (trigger_type onward) are optional on
 * import, so files written before they existed still import as time-based
 * tasks.
 */
const CSV_COLUMNS = [
    'title',
    'description',
    'interval_value',
    'interval_type',
    'last_performed',
    'icon',
    'group_id',
    'trigger_type',
    'anchor_date',
    'active_months',
    'count_entity_id',
    'count_threshold',
    'runtime_entity_id',
    'runtime_threshold',
    'state_entity_id',
    'state_condition',
    'state_value',
] as const;

const TRIGGER_TYPES: TriggerType[] = ['time', 'date', 'count', 'runtime', 'state'];

export interface CsvTaskRow {
    title: string;
    description?: string;
    trigger_type: TriggerType;
    interval_value: number;
    interval_type: IntervalType;
    last_performed?: string;
    icon?: string;
    group_id?: string;
    /** Fixed-date tasks: the anchor date (YYYY-MM-DD). */
    anchor_date?: string;
    /** Time-based tasks: seasonal months (1-12); absent = year-round. */
    active_months?: number[];
    count_entity_id?: string;
    count_threshold?: number;
    runtime_entity_id?: string;
    runtime_threshold?: number;
    state_entity_id?: string;
    state_condition?: StateCondition;
    state_value?: string;
}

export interface CsvImportResult {
    tasks: CsvTaskRow[];
    /** Human-readable (localized) problems, one per skipped row. */
    errors: string[];
}

/**
 * Parse CSV text into rows of fields (RFC-4180 style): quoted fields may
 * contain commas, newlines, and doubled quotes; both \n and \r\n records are
 * accepted, and a leading byte-order mark (Excel's "CSV UTF-8") is ignored.
 * Blank records are dropped.
 */
export const parseCsv = (text: string): string[][] => {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = '';
    let inQuotes = false;
    // A BOM before a quoted first field would otherwise keep the quote
    // from being recognized ("title" read as a literal "﻿"title"").
    let i = text.charCodeAt(0) === 0xfeff ? 1 : 0;

    const endField = () => {
        row.push(field);
        field = '';
    };
    const endRow = () => {
        endField();
        // A record of nothing but empty fields is a blank line.
        if (row.some((value) => value.trim() !== '')) rows.push(row);
        row = [];
    };

    while (i < text.length) {
        const char = text[i];
        if (inQuotes) {
            if (char === '"') {
                if (text[i + 1] === '"') {
                    field += '"';
                    i += 2;
                    continue;
                }
                inQuotes = false;
                i += 1;
                continue;
            }
            field += char;
            i += 1;
            continue;
        }
        if (char === '"' && field === '') {
            inQuotes = true;
            i += 1;
            continue;
        }
        if (char === ',') {
            endField();
            i += 1;
            continue;
        }
        if (char === '\n' || char === '\r') {
            if (char === '\r' && text[i + 1] === '\n') i += 1;
            endRow();
            i += 1;
            continue;
        }
        field += char;
        i += 1;
    }
    if (field !== '' || row.length) endRow();
    return rows;
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ENTITY_ID_RE = /^[a-z0-9_]+\.[a-z0-9_]+$/;

// Spreadsheet formula triggers (OWASP CSV injection): a cell starting with
// one is evaluated when the file is opened in Excel / Sheets / LibreOffice.
const FORMULA_START = /^'*[=+\-@\t\r]/;
// What the export's neutralizing apostrophe looks like on the way back in.
const NEUTRALIZED = /^'+[=+\-@\t\r]/;

/** Undo the export's formula neutralization: drop the one leading apostrophe it added. */
const unneutralize = (value: string): string => (NEUTRALIZED.test(value) ? value.slice(1) : value);

/** A valid date cell (strict YYYY-MM-DD, and a real calendar date), or null. */
const csvDate = (value: string): string | null =>
    DATE_RE.test(value) ? computeISODate(value) : null;

/**
 * Interpret parsed CSV rows as importable tasks. The first row must be a
 * header naming at least a `title` column; unknown columns are ignored.
 * Rows with problems are reported in `errors` (localized to `lang`) and
 * skipped, so one bad line never blocks the rest of the file. The checks
 * mirror the add-task form's: a fixed-date task needs an anchor date, a
 * count task an on/off entity and a threshold of at least 1, a runtime task
 * a sensor and a positive threshold, a state task an entity and a state (or a
 * number, for above/below).
 */
export const csvToTasks = (rows: string[][], lang = 'en'): CsvImportResult => {
    const error = (key: string, ...args: any[]) =>
        localize(`panel.dialog.templates.csv_errors.${key}`, lang, ...args);

    if (!rows.length) return { tasks: [], errors: [error('empty_file')] };

    const header = rows[0].map((name) => name.trim().toLowerCase());
    if (!header.includes('title')) {
        return { tasks: [], errors: [error('no_title_header')] };
    }

    const tasks: CsvTaskRow[] = [];
    const errors: string[] = [];
    rows.slice(1).forEach((row, index) => {
        const line = index + 2; // 1-based, after the header
        const get = (column: string): string => {
            const at = header.indexOf(column);
            return at >= 0 ? unneutralize(row[at] ?? '').trim() : '';
        };
        const fail = (key: string, value?: string) => {
            errors.push(error(key, '{line}', line, '{value}', value ?? ''));
        };

        const title = get('title');
        if (!title) return fail('missing_title');

        const rawTrigger = get('trigger_type').toLowerCase();
        const triggerType = (rawTrigger === '' ? 'time' : rawTrigger) as TriggerType;
        if (!TRIGGER_TYPES.includes(triggerType)) return fail('invalid_trigger_type', rawTrigger);
        const dated = triggerType === 'time' || triggerType === 'date';

        // Count/runtime/state tasks have no interval (the backend stores 1 day).
        let intervalValue = 1;
        let intervalType: IntervalType = 'days';
        if (dated) {
            const rawValue = get('interval_value');
            const value = rawValue === '' ? 30 : Number(rawValue);
            if (!Number.isFinite(value) || value < 1) return fail('invalid_interval_value', rawValue);
            intervalValue = Math.floor(value);

            const rawType = get('interval_type').toLowerCase();
            intervalType = (rawType === '' ? 'days' : rawType) as IntervalType;
            if (!INTERVAL_TYPES.includes(intervalType)) return fail('invalid_interval_type', rawType);
        }

        const rawLastPerformed = get('last_performed');
        const lastPerformed = rawLastPerformed ? csvDate(rawLastPerformed) : undefined;
        if (lastPerformed === null) return fail('invalid_last_performed');

        const task: CsvTaskRow = {
            title,
            description: get('description') || undefined,
            trigger_type: triggerType,
            interval_value: intervalValue,
            interval_type: intervalType,
            last_performed: lastPerformed,
            icon: get('icon') || undefined,
            group_id: get('group_id') || undefined,
        };

        if (triggerType === 'date') {
            const anchor = csvDate(get('anchor_date'));
            if (!anchor) return fail('invalid_anchor_date');
            task.anchor_date = anchor;
        } else if (triggerType === 'time') {
            const rawMonths = get('active_months');
            if (rawMonths) {
                const months = rawMonths.split(/[\s,;]+/).filter(Boolean).map(Number);
                if (!months.every((month) => Number.isInteger(month) && month >= 1 && month <= 12)) {
                    return fail('invalid_active_months');
                }
                task.active_months = [...new Set(months)].sort((a, b) => a - b);
            }
        } else if (triggerType === 'count') {
            const entityId = get('count_entity_id').toLowerCase();
            if (!ENTITY_ID_RE.test(entityId) || !COUNT_ENTITY_DOMAINS.includes(entityId.split('.')[0])) {
                return fail('invalid_count_entity');
            }
            const threshold = Number(get('count_threshold') || NaN);
            if (!Number.isInteger(threshold) || threshold < 1) return fail('invalid_count_threshold');
            task.count_entity_id = entityId;
            task.count_threshold = threshold;
        } else if (triggerType === 'state') {
            const entityId = get('state_entity_id').toLowerCase();
            if (!ENTITY_ID_RE.test(entityId)) return fail('invalid_state_entity');
            const rawCondition = get('state_condition').toLowerCase();
            const condition = (rawCondition === '' ? 'is' : rawCondition) as StateCondition;
            if (!STATE_CONDITIONS.includes(condition)) return fail('invalid_state_condition', rawCondition);
            const value = computeStateValue(condition, get('state_value'));
            if (value === null) return fail('invalid_state_value');
            task.state_entity_id = entityId;
            task.state_condition = condition;
            task.state_value = value;
        } else {
            const entityId = get('runtime_entity_id').toLowerCase();
            if (!ENTITY_ID_RE.test(entityId) || entityId.split('.')[0] !== 'sensor') {
                return fail('invalid_runtime_entity');
            }
            const threshold = Number(get('runtime_threshold') || NaN);
            if (!Number.isFinite(threshold) || threshold <= 0) return fail('invalid_runtime_threshold');
            task.runtime_entity_id = entityId;
            task.runtime_threshold = threshold;
        }

        tasks.push(task);
    });
    return { tasks, errors };
};

/**
 * An imported row as add-task form data, so the import builds its payload
 * with the form's own taskFormToAddPayload — the same defaults (icon,
 * notifications) and trigger normalization as adding a task by hand.
 */
export const csvRowToFormData = (row: CsvTaskRow): TaskFormData => ({
    ...emptyTaskFormData(),
    title: row.title,
    description: row.description ?? '',
    trigger_type: row.trigger_type,
    interval_value: row.interval_value,
    interval_type: row.interval_type,
    last_performed: row.last_performed ?? '',
    icon: row.icon ?? '',
    group_id: row.group_id ?? '',
    anchor_date: row.anchor_date ?? '',
    active_months: (row.active_months ?? []).map(String),
    count_entity_id: row.count_entity_id ?? '',
    count_threshold: row.count_threshold ?? '',
    runtime_entity_id: row.runtime_entity_id ?? '',
    runtime_threshold: row.runtime_threshold ?? '',
    state_entity_id: row.state_entity_id ?? '',
    state_condition: row.state_condition ?? 'is',
    state_value: row.state_value ?? '',
});

const escapeField = (value: string): string => {
    // Neutralize spreadsheet formula injection: a cell starting with = + -
    // @, a tab, or a carriage return would be evaluated as a formula when
    // the export is opened in Excel/Sheets. The leading apostrophe makes it
    // inert text there, and the importer strips it again. A value that
    // already starts with apostrophes before such a character gets one
    // more, so the importer's strip gives it back unchanged.
    const neutralized = FORMULA_START.test(value) ? `'${value}` : value;
    return /[",\n\r]/.test(neutralized)
        ? `"${neutralized.replace(/"/g, '""')}"`
        : neutralized;
};

/** The export cells of one task, in CSV_COLUMNS order. */
const taskCells = (task: Task): string[] => {
    const trigger = task.trigger_type ?? 'time';
    const cells: Record<(typeof CSV_COLUMNS)[number], string> = {
        title: task.title,
        description: task.description ?? '',
        interval_value: String(task.interval_value),
        interval_type: task.interval_type,
        last_performed: task.last_performed ? datePart(task.last_performed) : '',
        icon: task.icon ?? '',
        group_id: task.group_id ?? '',
        trigger_type: trigger,
        // Only the current trigger's fields: stale ones from an earlier
        // trigger type must not come back on import.
        anchor_date: trigger === 'date' && task.anchor_date ? datePart(task.anchor_date) : '',
        active_months: trigger === 'time' ? (task.active_months ?? []).join(' ') : '',
        count_entity_id: trigger === 'count' ? task.count_entity_id ?? '' : '',
        count_threshold: trigger === 'count' && task.count_threshold != null ? String(task.count_threshold) : '',
        runtime_entity_id: trigger === 'runtime' ? task.runtime_entity_id ?? '' : '',
        runtime_threshold: trigger === 'runtime' && task.runtime_threshold != null ? String(task.runtime_threshold) : '',
        state_entity_id: trigger === 'state' ? task.state_entity_id ?? '' : '',
        state_condition: trigger === 'state' ? task.state_condition ?? 'is' : '',
        state_value: trigger === 'state' ? task.state_value ?? '' : '',
    };
    return CSV_COLUMNS.map((column) => cells[column]);
};

/** Build export CSV text (import-compatible columns) from the task list. */
export const tasksToCsv = (tasks: Task[]): string => {
    const lines = [CSV_COLUMNS.join(',')];
    tasks.forEach((task) => lines.push(taskCells(task).map(escapeField).join(',')));
    return lines.join('\r\n') + '\r\n';
};
