import { localize } from '../localize/localize';
import { EntityRegistryEntry, Task } from './types';

/**
 * Pure task computations for the panel and the Add Task card. This module is
 * deliberately DOM- and lit-free so the vitest unit tests can exercise it in
 * plain Node; anything that renders belongs in util.ts or a component.
 */

/**
 * Parse a stored ISO date/datetime as a local calendar date (midnight).
 * The backend stores local-midnight ISO strings; `new Date(iso)` would shift
 * them through the browser timezone and can land on the neighboring day.
 */
export const parseStoredDate = (value: string): Date => {
    const [datePart] = value.split("T");
    const [year, month, day] = datePart.split("-").map(Number);
    return new Date(year, month - 1, day);
};

/** The "YYYY-MM-DD" calendar part of a stored ISO date or datetime. */
export const datePart = (value: string): string => value.split("T")[0];

const DAY_MS = 24 * 60 * 60 * 1000;

/** Calendar-day number of a "YYYY-MM-DD" date: DST-proof day arithmetic. */
const dayNumber = (value: string): number => {
    const [year, month, day] = datePart(value).split("-").map(Number);
    return Math.round(Date.UTC(year, month - 1, day) / DAY_MS);
};

const pad = (value: number, width = 2): string => String(value).padStart(width, "0");

interface ZonedParts {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
}

const zonedFormatters = new Map<string, Intl.DateTimeFormat>();

/** A cached wall-clock formatter for a zone; an unknown zone falls back to the browser's. */
const zonedFormatter = (timeZone?: string): Intl.DateTimeFormat => {
    const key = timeZone ?? "";
    let formatter = zonedFormatters.get(key);
    if (!formatter) {
        const options: Intl.DateTimeFormatOptions = {
            year: "numeric", month: "numeric", day: "numeric",
            hour: "numeric", minute: "numeric", second: "numeric",
            hourCycle: "h23",
        };
        try {
            formatter = new Intl.DateTimeFormat("en-US", { ...options, timeZone });
        } catch {
            formatter = new Intl.DateTimeFormat("en-US", options);
        }
        zonedFormatters.set(key, formatter);
    }
    return formatter;
};

const zonedParts = (instant: Date, timeZone?: string): ZonedParts => {
    const parts: Record<string, number> = {};
    zonedFormatter(timeZone).formatToParts(instant).forEach((part) => {
        if (part.type !== "literal") parts[part.type] = Number(part.value);
    });
    return {
        year: parts.year,
        month: parts.month,
        day: parts.day,
        hour: parts.hour % 24,
        minute: parts.minute,
        second: parts.second,
    };
};

/**
 * The calendar date ("YYYY-MM-DD") of an instant in a time zone — Home
 * Assistant's (`hass.config.time_zone`), whose local midnights the backend's
 * due dates are. Without a zone (or with an unknown one), the browser's.
 */
export const calendarDateInZone = (instant: Date, timeZone?: string): string => {
    const { year, month, day } = zonedParts(instant, timeZone);
    return `${pad(year, 4)}-${pad(month)}-${pad(day)}`;
};

/** The instant of the next local midnight in a time zone (browser's by default). */
export const nextMidnightInZone = (now: Date, timeZone?: string): Date => {
    const { year, month, day } = zonedParts(now, timeZone);
    // Tomorrow 00:00 on the zone's wall clock, written as if it were UTC;
    // subtracting the zone's offset at that moment gives the instant. Twice,
    // so a DST change between now and then resolves to the right offset.
    const wall = Date.UTC(year, month - 1, day + 1);
    const offsetAt = (instant: number): number => {
        const p = zonedParts(new Date(instant), timeZone);
        return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second)
            - Math.floor(instant / 1000) * 1000;
    };
    const guess = wall - offsetAt(wall);
    return new Date(wall - offsetAt(guess));
};

// Timers land a little after the boundary they wait for, so the refetch
// sees the backend's new state rather than racing it.
const REFRESH_SLACK_MS = 1000;
// setTimeout's ceiling (about 24.8 days); the midnight refresh keeps real
// delays far below it.
const MAX_TIMER_MS = 2 ** 31 - 1;

/**
 * Milliseconds until the task view next goes stale on its own: the next
 * local midnight in the zone (day counts and "done today" roll over, dated
 * tasks fall due), or an earlier upcoming next_due instant. The backend
 * fires no change event when a task merely falls due, so the panel
 * schedules its own refetch with this.
 */
export const msUntilNextRefresh = (tasks: Task[], now: Date, timeZone?: string): number => {
    const nowMs = now.getTime();
    let target = nextMidnightInZone(now, timeZone).getTime();
    tasks.forEach((task) => {
        if (!task.next_due) return;
        const at = Date.parse(task.next_due);
        if (Number.isFinite(at) && at > nowMs && at < target) target = at;
    });
    return Math.min(Math.max(target - nowMs, 0) + REFRESH_SLACK_MS, MAX_TIMER_MS);
};

/** "Today" for the schedule helpers: a calendar date string, or an instant read in the zone. */
const resolveToday = (now: Date | string | undefined, timeZone?: string): string =>
    typeof now === "string" ? datePart(now) : calendarDateInZone(now ?? new Date(), timeZone);

/** Whether a task's trigger produces calendar due dates (time or date). */
export const isDatedTrigger = (task: Task): boolean => {
    const triggerType = task.trigger_type ?? "time";
    return triggerType === "time" || triggerType === "date";
};

/** "3 / 10" progress label for count/runtime tasks. */
export const formatProgress = (task: Task): string =>
    `${task.progress_current ?? 0} / ${task.progress_target ?? 0}`;

/** Localized "30 Days" / "1 Week" label for a time-based interval. */
export const formatTimeInterval = (value: number, type: string, lang: string): string => {
    const key = value === 1 ? type.slice(0, -1) : type;
    return `${value} ${localize(`intervals.${key}`, lang)}`;
};

/**
 * Trigger-aware interval label: threshold for count/runtime, condition for
 * state, span for dated. `stateLabel` is the state value as Home Assistant
 * displays it ("Problem", "10 %"); without it the raw value is shown.
 */
export const formatTriggerInterval = (task: Task, lang: string, stateLabel?: string): string => {
    const triggerType = task.trigger_type ?? "time";
    if (triggerType === "count") {
        return localize('intervals.every_uses', lang, '{value}', String(task.count_threshold ?? 0));
    }
    if (triggerType === "runtime") {
        return localize('intervals.every_runtime', lang, '{value}', String(task.runtime_threshold ?? 0));
    }
    if (triggerType === "state") {
        return localize(
            `intervals.when_${task.state_condition ?? "is"}`, lang,
            '{value}', stateLabel ?? task.state_value ?? "",
        );
    }
    return formatTimeInterval(task.interval_value, task.interval_type, lang);
};

export type TaskStatus = "overdue" | "due_soon" | "upcoming";

export interface TaskSchedule {
    nextDue: Date | null;
    daysUntilDue: number | null;
    status: TaskStatus;
    completedToday: boolean;
}

/**
 * Bucket a task for the task list: overdue when the backend says it's due,
 * due_soon within the window, upcoming otherwise. Days are counted on
 * calendar dates in `timeZone` (Home Assistant's — the backend's due dates
 * are its local midnights), not the browser's. `now` is an instant or the
 * already-resolved "YYYY-MM-DD" date; it defaults to the current moment and
 * is injectable for tests.
 */
export const computeTaskSchedule = (
    task: Task,
    dueSoonDays: number,
    now?: Date | string,
    timeZone?: string,
): TaskSchedule => {
    const today = resolveToday(now, timeZone);

    let nextDue: Date | null = null;
    let daysUntilDue: number | null = null;
    if (isDatedTrigger(task) && task.next_due) {
        // Parse the calendar date, not the instant: new Date(iso) would
        // shift the backend's local midnight through the browser TZ. Count
        // calendar days, so a 23- or 25-hour DST day still counts as one.
        nextDue = parseStoredDate(task.next_due);
        daysUntilDue = dayNumber(task.next_due) - dayNumber(today);
    }

    let status: TaskStatus;
    if (task.due) status = "overdue";
    else if (daysUntilDue !== null && daysUntilDue <= dueSoonDays) status = "due_soon";
    else status = "upcoming";

    const completedToday = task.last_performed ? datePart(task.last_performed) === today : false;

    return { nextDue, daysUntilDue, status, completedToday };
};

/**
 * How far a task has moved toward its next due point, from 0 (just done) to
 * 1 (due): the elapsed share of the interval for dated tasks, the counter or
 * runtime share for count/runtime tasks (a state task has nothing in
 * between, so 0 until it is due). Drives the task list's progress
 * ring. `now` and `timeZone` work as in computeTaskSchedule.
 */
export const computeDueProgress = (
    task: Task,
    schedule: TaskSchedule,
    now?: Date | string,
    timeZone?: string,
): number => {
    if (task.due) return 1;
    const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
    if (!isDatedTrigger(task)) {
        const target = task.progress_target ?? 0;
        return target > 0 ? clamp((task.progress_current ?? 0) / target) : 0;
    }
    if (!schedule.nextDue || !task.next_due || !task.last_performed) return 0;
    const start = dayNumber(task.last_performed);
    const span = dayNumber(task.next_due) - start;
    if (span <= 0) return 1;
    return clamp((dayNumber(resolveToday(now, timeZone)) - start) / span);
};

/** Localized "Due today" / "3 days overdue" / "5 days left" label. */
export const formatDaysLabel = (schedule: TaskSchedule, task: Task, lang: string): string => {
    if (task.trigger_type === "state") {
        return localize(task.due ? 'panel.list.due_now' : 'panel.list.not_due', lang);
    }
    if (!isDatedTrigger(task)) {
        return formatProgress(task);
    }
    const days = schedule.daysUntilDue;
    if (days === null) return "";
    if (days === 0) return localize('panel.list.due_today', lang);
    if (days < 0) {
        return localize('panel.list.days_overdue', lang, '{count}', Math.abs(days));
    }
    return localize('panel.list.days_left', lang, '{count}', days);
};

/**
 * Filter the task list by a free-text query (title/description/group name,
 * case-insensitive — the task list's search semantics) and selected
 * label ids (OR logic — a task matches when its entity carries any selected
 * label). Empty query and no labels returns the input list unchanged so
 * render caches keyed on identity stay warm.
 */
export const filterTasks = (
    tasks: Task[],
    registry: EntityRegistryEntry[],
    query: string,
    labelIds: string[],
): Task[] => {
    const needle = query.trim().toLowerCase();
    if (!needle && !labelIds.length) return tasks;

    const labelsByTask = new Map<string, string[]>();
    if (labelIds.length) {
        registry.forEach((entry) => labelsByTask.set(entry.unique_id, entry.labels));
    }

    return tasks.filter((task) => {
        if (needle) {
            const haystack =
                `${task.title}\n${task.description ?? ''}\n${task.group_id ?? ''}`.toLowerCase();
            if (!haystack.includes(needle)) return false;
        }
        if (labelIds.length) {
            const taskLabels = labelsByTask.get(task.id) ?? [];
            if (!labelIds.some((id) => taskLabels.includes(id))) return false;
        }
        return true;
    });
};

/** Label ids carried by at least one task's entity. */
export const labelIdsInUse = (tasks: Task[], registry: EntityRegistryEntry[]): Set<string> => {
    const taskIds = new Set(tasks.map((task) => task.id));
    const used = new Set<string>();
    registry.forEach((entry) => {
        if (taskIds.has(entry.unique_id)) entry.labels.forEach((id) => used.add(id));
    });
    return used;
};

/**
 * Drop selected label filters that no task carries anymore (removed from
 * its last task, or deleted) — their chips are gone, so they could only
 * silently empty the list. Returns `selected` itself when nothing changed.
 */
export const pruneSelectedLabels = (selected: string[], inUse: Set<string>): string[] => {
    const kept = selected.filter((id) => inUse.has(id));
    return kept.length === selected.length ? selected : kept;
};

/** A task list section: the three statuses plus "completed today". */
export type DisplayBucket = TaskStatus | "done";

interface Bucketable {
    status: TaskStatus;
    nextDue: Date | null;
    completedToday?: boolean;
}

/**
 * Which task list section a task belongs in. A task completed today moves
 * to "done" so the active sections list only what still needs doing —
 * unless it is already due again, which keeps it in "overdue".
 */
export const displayBucket = (task: Bucketable): DisplayBucket =>
    task.completedToday && task.status !== "overdue" ? "done" : task.status;

export interface StatusBuckets<T> {
    overdue: T[];
    dueSoon: T[];
    upcoming: T[];
    done: T[];
}

/**
 * Per group, how many tasks need attention (overdue or due soon, not done
 * today) and the most urgent status among them. Groups with nothing
 * pending are absent. Feeds the group sidebar and chip badges.
 */
export const attentionByGroup = <T extends Bucketable>(
    tasks: T[],
    groupOf: (task: T) => string,
): Map<string, { count: number; status: TaskStatus }> => {
    const out = new Map<string, { count: number; status: TaskStatus }>();
    tasks.forEach((task) => {
        const bucket = displayBucket(task);
        if (bucket !== "overdue" && bucket !== "due_soon") return;
        const group = groupOf(task);
        const entry = out.get(group);
        if (!entry) {
            out.set(group, { count: 1, status: bucket });
        } else {
            entry.count += 1;
            if (bucket === "overdue") entry.status = "overdue";
        }
    });
    return out;
};

/**
 * Split tasks into the task list's display buckets (see displayBucket),
 * each sorted by due date (undated last, then by title).
 *
 * `titleOf` reads each task's title for the tie-break, so callers can pass
 * their own shape without copying it. Lives here rather than in the list so
 * the bucketing rules stay unit testable in plain Node.
 */
export const bucketTasksByStatus = <T extends Bucketable>(
    tasks: T[],
    titleOf: (task: T) => string,
    language?: string,
): StatusBuckets<T> => {
    // One collator beats a localeCompare call per comparison.
    const collator = new Intl.Collator(language);
    const byDate = (a: T, b: T) => {
        if (a.nextDue && b.nextDue) return a.nextDue.getTime() - b.nextDue.getTime();
        if (a.nextDue) return -1;
        if (b.nextDue) return 1;
        return collator.compare(titleOf(a), titleOf(b));
    };

    // Bucket in a single pass, then sort each bucket — rather than three
    // filter+sort passes over the whole list followed by three more filters.
    const buckets: StatusBuckets<T> = { overdue: [], dueSoon: [], upcoming: [], done: [] };
    tasks.forEach((task) => {
        const bucket = displayBucket(task);
        if (bucket === "overdue") buckets.overdue.push(task);
        else if (bucket === "due_soon") buckets.dueSoon.push(task);
        else if (bucket === "done") buckets.done.push(task);
        else buckets.upcoming.push(task);
    });
    buckets.overdue.sort(byDate);
    buckets.dueSoon.sort(byDate);
    buckets.upcoming.sort(byDate);
    buckets.done.sort(byDate);

    return buckets;
};

/**
 * Split tasks into task-group sections for the panel's "group by group"
 * view: named groups in collator order, then ungrouped ("") last. Within a
 * section tasks run in display order — overdue, due soon, upcoming, then
 * done today — each part sorted by due date as in bucketTasksByStatus.
 */
export const sectionTasksByGroup = <T extends Bucketable>(
    tasks: T[],
    groupOf: (task: T) => string,
    titleOf: (task: T) => string,
    language?: string,
): { group: string; tasks: T[] }[] => {
    const byGroup = new Map<string, T[]>();
    tasks.forEach((task) => {
        const group = groupOf(task);
        const members = byGroup.get(group);
        if (members) members.push(task);
        else byGroup.set(group, [task]);
    });
    const collator = new Intl.Collator(language);
    const names = [...byGroup.keys()].sort((a, b) => {
        if (a === "") return 1;
        if (b === "") return -1;
        return collator.compare(a, b);
    });
    return names.map((group) => {
        const buckets = bucketTasksByStatus(byGroup.get(group)!, titleOf, language);
        return {
            group,
            tasks: [...buckets.overdue, ...buckets.dueSoon, ...buckets.upcoming, ...buckets.done],
        };
    });
};

/** Trailing-edge debouncer for coalescing subscription pushes. */
export class Debouncer {
    private _timer?: ReturnType<typeof setTimeout>;

    constructor(private readonly _fn: () => void, private readonly _ms: number) { }

    schedule() {
        this.cancel();
        this._timer = setTimeout(() => {
            this._timer = undefined;
            this._fn();
        }, this._ms);
    }

    cancel() {
        if (this._timer !== undefined) clearTimeout(this._timer);
        this._timer = undefined;
    }
}
