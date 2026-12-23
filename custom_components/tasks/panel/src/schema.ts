import { localize } from '../localize/localize';
import { INTERVAL_TYPES, getIntervalTypeLabels, StateCondition, Task, TaskFormData, EntityRegistryEntry, Label } from './types';

export const emptyTaskFormData = (): TaskFormData => ({
    title: "",
    trigger_type: "time",
    interval_value: "",
    interval_type: "days",
    last_performed: "",
    anchor_date: "",
    active_months: [],
    icon: "",
    label: [],
    tag: "",
    count_entity_id: "",
    count_threshold: "",
    runtime_entity_id: "",
    runtime_threshold: "",
    state_entity_id: "",
    state_condition: "is",
    state_value: "",
    area: "",
    description: "",
    group_id: "",
    notifications_enabled: false,
    notification_target: "",
    notification_time: "09:00",
    notification_url: "",
    notify_when: "due_and_overdue",
    notify_days_before_due: "",
});

export const taskToFormData = (
    task: Task,
    entity: EntityRegistryEntry | undefined,
    labels: Label[],
): TaskFormData => ({
    title: task.title,
    trigger_type: task.trigger_type ?? "time",
    interval_value: task.interval_value,
    interval_type: task.interval_type,
    last_performed: task.last_performed ?? "",
    anchor_date: task.anchor_date ?? "",
    active_months: (task.active_months ?? []).map(String),
    icon: task.icon ?? "",
    label: labels.map((l) => l.label_id),
    tag: task.tag_id ?? "",
    count_entity_id: task.count_entity_id ?? "",
    count_threshold: task.count_threshold ?? "",
    runtime_entity_id: task.runtime_entity_id ?? "",
    runtime_threshold: task.runtime_threshold ?? "",
    state_entity_id: task.state_entity_id ?? "",
    state_condition: task.state_condition ?? "is",
    state_value: task.state_value ?? "",
    area: entity?.area_id ?? "",
    description: task.description ?? "",
    group_id: task.group_id ?? "",
    notifications_enabled: task.notifications_enabled ?? false,
    notification_target: task.notification_target ?? "",
    notification_time: task.notification_time ?? "09:00",
    notification_url: task.notification_url ?? "",
    notify_when: task.notify_when ?? "due_and_overdue",
    notify_days_before_due: task.notify_days_before_due ?? "",
});

const triggerTypeSelector = (lang: string) => ({
    name: "trigger_type",
    required: true,
    selector: {
        select: {
            options: [
                { value: "time", label: localize("trigger_types.time", lang) },
                { value: "date", label: localize("trigger_types.date", lang) },
                { value: "count", label: localize("trigger_types.count", lang) },
                { value: "runtime", label: localize("trigger_types.runtime", lang) },
                { value: "state", label: localize("trigger_types.state", lang) },
            ],
            mode: "dropdown",
        },
    },
});

/** Localized month names (1-12) from Intl, so no per-language keys needed. */
export const monthOptions = (lang: string): { value: string; label: string }[] => {
    let formatter: Intl.DateTimeFormat;
    try {
        formatter = new Intl.DateTimeFormat(lang, { month: "long" });
    } catch {
        formatter = new Intl.DateTimeFormat("en", { month: "long" });
    }
    return Array.from({ length: 12 }, (_, index) => ({
        value: String(index + 1),
        // Noon dodges timezone edge cases around the month boundary.
        label: formatter.format(new Date(2026, index, 1, 12)),
    }));
};

/** Seasonal month multi-select, shown for time-based tasks. */
const activeMonthsField = (lang: string) => ({
    name: "active_months",
    selector: {
        select: {
            options: monthOptions(lang),
            multiple: true,
            mode: "dropdown",
        },
    },
});

const intervalTypeField = (lang: string) => ({
    name: "interval_type",
    required: true,
    selector: {
        select: {
            options: INTERVAL_TYPES.map((type) => ({
                value: type,
                label: getIntervalTypeLabels(lang)[type],
            })),
            mode: "dropdown",
        },
    },
});

// A count task counts off -> on transitions, so only domains whose entities
// report on/off can drive one. Picking a cover or lock (open/closed,
// locked/unlocked) used to be allowed and then silently never counted.
export const COUNT_ENTITY_DOMAINS = [
    "binary_sensor",
    "fan",
    "group",
    "humidifier",
    "input_boolean",
    "light",
    "media_player",
    "remote",
    "script",
    "siren",
    "switch",
];

export const STATE_CONDITIONS: StateCondition[] = ["is", "above", "below"];

/** Whether a state condition compares numbers rather than state names. */
const isNumericCondition = (condition: StateCondition): boolean => condition !== "is";

/** States that mean "no information"; the backend never matches them. */
const UNAVAILABLE_STATES = ["unavailable", "unknown"];

/** The trimmed state value when it fits the condition, else null. */
export const computeStateValue = (
    condition: StateCondition, value: string | number | null | undefined,
): string | null => {
    const text = String(value ?? "").trim();
    if (!text) return null;
    if (isNumericCondition(condition)) return Number.isFinite(Number(text)) ? text : null;
    return UNAVAILABLE_STATES.includes(text.toLowerCase()) ? null : text;
};

/**
 * The form data after one field changed. Switching a state task between a
 * state name and a number clears the value: "on" is no number, and the
 * number box would show it as blank.
 */
export const withFieldChange = (data: TaskFormData, name: string, value: any): TaskFormData => {
    const next = { ...data, [name]: value };
    if (
        name === "state_condition"
        && isNumericCondition(next.state_condition) !== isNumericCondition(data.state_condition)
    ) {
        next.state_value = "";
    }
    return next;
};

const stateFields = (formData: TaskFormData, lang: string): any[] => [
    { name: "state_entity_id", required: true, selector: { entity: {} }, },
    {
        name: "state_condition",
        required: true,
        selector: {
            select: {
                options: STATE_CONDITIONS.map((condition) => ({
                    value: condition,
                    label: localize(`state_conditions.${condition}`, lang),
                })),
                mode: "dropdown",
            },
        },
    },
    {
        name: "state_value",
        required: true,
        selector: isNumericCondition(formData.state_condition)
            ? { number: { mode: "box", step: "any" } }
            // Offers the entity's own states under their display names
            // ("Problem" for on), and accepts a typed-in one.
            : { state: { entity_id: formData.state_entity_id || undefined, hide_states: UNAVAILABLE_STATES } },
    },
];

const triggerFields = (formData: TaskFormData, lang: string): any[] => {
    if (formData.trigger_type === "date") {
        return [
            { name: "anchor_date", required: true, selector: { date: {} }, },
            { name: "interval_value", required: true, selector: { number: { min: 1, mode: "box" } }, },
            intervalTypeField(lang),
        ];
    }
    if (formData.trigger_type === "count") {
        return [
            { name: "count_entity_id", required: true, selector: { entity: { filter: { domain: COUNT_ENTITY_DOMAINS } } }, },
            { name: "count_threshold", required: true, selector: { number: { min: 1, mode: "box" } }, },
        ];
    }
    if (formData.trigger_type === "runtime") {
        return [
            { name: "runtime_entity_id", required: true, selector: { entity: { filter: { domain: "sensor" } } }, },
            { name: "runtime_threshold", required: true, selector: { number: { min: 0.1, step: 0.1, mode: "box" } }, },
        ];
    }
    if (formData.trigger_type === "state") return stateFields(formData, lang);
    return [
        { name: "interval_value", required: true, selector: { number: { min: 1, mode: "box" } }, },
        intervalTypeField(lang),
        activeMonthsField(lang),
    ];
};

/** Group dropdown that also accepts a typed-in (new) group name. */
export const groupSelector = (groups: string[], lang: string) => ({
    name: "group_id",
    selector: {
        select: {
            options: [
                { value: "", label: localize("common.ungrouped", lang) },
                ...groups.map((group) => ({ value: group, label: group })),
            ],
            mode: "dropdown",
            custom_value: true,
        },
    },
});

/**
 * Main task fields, rendered on one line in the add form (wraps on narrow
 * screens): title | trigger type | the trigger's own fields.
 */
export const basicFields = (formData: TaskFormData, lang: string): any[] => [
    { name: "title", required: true, selector: { text: {} }, },
    triggerTypeSelector(lang),
    ...triggerFields(formData, lang),
];

/**
 * Last performed is optional on creation (blank = today, or anchor-pending
 * for fixed-date tasks), so the add form tucks it into Optional settings;
 * the edit dialog keeps it on the main row, where adjusting the last
 * completion date is a primary action.
 */
export const lastPerformedField = { name: "last_performed", selector: { date: {} } };

/** Optional fields, rendered left-to-right on the expansion panel's line. */
export const optionalFieldList = (groups: string[], lang: string): any[] => [
    groupSelector(groups, lang),
    { name: "icon", selector: { icon: {} }, },
    { name: "tag", selector: { entity: { filter: { domain: "tag" } } }, },
    { name: "area", selector: { area: {} }, },
    { name: "label", selector: { label: { multiple: true } }, },
];

export const descriptionField = (multiline: boolean) => (
    { name: "description", selector: { text: multiline ? { multiline: true } : {} } }
);

export interface SelectOption {
    value: string;
    label: string;
}

/** The parts of `hass` that name notify targets (`entities` isn't in its type). */
interface NotifyTargetSource {
    services?: Record<string, Record<string, unknown>>;
    states?: Record<string, { attributes: { friendly_name?: string } }>;
    entities?: Record<string, { platform?: string }>;
}

// notify.notify is the default for an empty target; send_message is how the
// backend reaches notify entities, not a target of its own.
const NON_TARGET_SERVICES = ["notify", "send_message"];

/**
 * Everything a task can notify: the notify services, and the notify entities
 * newer integrations (SMTP, for one) create instead. A phone has both; only
 * its service is listed, because that one supports the notification's buttons.
 */
export const notifyTargetOptions = (source: NotifyTargetSource): SelectOption[] => {
    const services = Object.keys(source.services?.notify ?? {})
        .filter((service) => !NON_TARGET_SERVICES.includes(service))
        .map((service) => `notify.${service}`);
    const hasPhoneServices = services.some((service) => service.startsWith("notify.mobile_app_"));
    const entities = Object.entries(source.states ?? {}).filter(([entityId]) =>
        entityId.startsWith("notify.")
        && !services.includes(entityId)
        && !(hasPhoneServices && source.entities?.[entityId]?.platform === "mobile_app"));
    return [
        ...services.map((service) => ({ value: service, label: service })),
        ...entities.map(([entityId, state]) => {
            const name = state.attributes.friendly_name;
            return { value: entityId, label: name ? `${name} (${entityId})` : entityId };
        }),
    ].sort((a, b) => a.label.localeCompare(b.label));
};

/**
 * Notification settings fields. Collapsed to just the enable toggle until
 * notifications are turned on; the due-soon offset only applies to
 * time-based tasks (count/runtime/state tasks have no due date to count down to).
 */
export const notificationFieldList = (
    formData: TaskFormData,
    notifyTargets: SelectOption[],
    lang: string,
): any[] => {
    const toggle = { name: "notifications_enabled", selector: { boolean: {} } };
    if (!formData.notifications_enabled) return [toggle];

    return [
        toggle,
        {
            name: "notification_target",
            selector: {
                select: {
                    options: [
                        { value: "", label: localize("notifications.default_target", lang) },
                        ...notifyTargets,
                    ],
                    mode: "dropdown",
                    custom_value: true,
                },
            },
        },
        {
            name: "notify_when",
            selector: {
                select: {
                    options: [
                        { value: "due", label: localize("notifications.when.due", lang) },
                        { value: "overdue", label: localize("notifications.when.overdue", lang) },
                        { value: "due_and_overdue", label: localize("notifications.when.due_and_overdue", lang) },
                    ],
                    mode: "dropdown",
                },
            },
        },
        ...(formData.trigger_type === "time" || formData.trigger_type === "date"
            ? [{ name: "notify_days_before_due", selector: { number: { min: 1, mode: "box" } } }]
            : []),
        { name: "notification_time", selector: { time: { no_second: true } } },
        { name: "notification_url", selector: { text: {} } },
    ];
};

// The backend's supported year range (datetime_utils MIN_YEAR / MAX_YEAR).
const MIN_YEAR = 1900;
const MAX_YEAR = 2200;

/**
 * The calendar date ("YYYY-MM-DD") of a form or stored date value — the
 * date part of a datetime is kept, its time and offset dropped — or null
 * when it is blank or not a real date (2026-02-30, month 13) in the backend's
 * supported years.
 *
 * Dates go to the backend as plain calendar dates, which it reads as Home
 * Assistant's local midnight. Converting a browser-local midnight to a UTC
 * instant instead would land on the previous day whenever the browser's
 * time zone is ahead of Home Assistant's.
 */
export const computeISODate = (value: string | null | undefined): string | null => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec((value ?? "").trim().split("T")[0]);
    if (!match) return null;
    const [year, month, day] = match.slice(1).map(Number);
    if (year < MIN_YEAR || year > MAX_YEAR) return null;
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
    return `${match[1]}-${match[2]}-${match[3]}`;
};

/** Whether the form holds a last-performed value that isn't a real date. */
export const hasInvalidLastPerformed = (data: TaskFormData): boolean =>
    Boolean(data.last_performed?.trim()) && computeISODate(data.last_performed) === null;

/** Validate required fields per trigger type. Returns true when valid. */
export const validateTaskForm = (data: TaskFormData): boolean => {
    if (!data.title?.trim()) return false;
    if (data.trigger_type === "count") {
        return Boolean(data.count_entity_id?.trim() && data.count_threshold);
    }
    if (data.trigger_type === "runtime") {
        return Boolean(data.runtime_entity_id?.trim() && data.runtime_threshold);
    }
    if (data.trigger_type === "state") {
        return Boolean(data.state_entity_id?.trim())
            && computeStateValue(data.state_condition, data.state_value) !== null;
    }
    if (data.trigger_type === "date") {
        return Boolean(computeISODate(data.anchor_date) && data.interval_value && data.interval_type);
    }
    return Boolean(data.interval_value && data.interval_type);
};

const notificationPayloadFields = (data: TaskFormData): Record<string, any> => ({
    notifications_enabled: data.notifications_enabled ?? false,
    notification_target: data.notification_target?.trim() || null,
    notification_time: data.notification_time?.trim() || "09:00",
    notification_url: data.notification_url?.trim() || null,
    notify_when: data.notify_when || "due_and_overdue",
    notify_days_before_due:
        data.notify_days_before_due === "" || data.notify_days_before_due == null
            ? null
            : Number(data.notify_days_before_due),
});

const triggerPayloadFields = (data: TaskFormData): Record<string, any> => {
    const isCount = data.trigger_type === "count";
    const isRuntime = data.trigger_type === "runtime";
    const isDate = data.trigger_type === "date";
    const isState = data.trigger_type === "state";
    const isTime = !isCount && !isRuntime && !isState && !isDate;
    const isDated = isTime || isDate;
    return {
        trigger_type: data.trigger_type || "time",
        interval_value: isDated ? Number(data.interval_value) : 1,
        interval_type: isDated ? data.interval_type : "days",
        // The selector emits YYYY-MM-DD; keep just the date part defensively.
        anchor_date: isDate ? computeISODate(data.anchor_date) : null,
        // Seasonal months only apply to time-based schedules.
        active_months: isTime ? (data.active_months ?? []).map(Number) : [],
        count_entity_id: isCount ? (data.count_entity_id?.trim() || null) : null,
        count_threshold: isCount ? Number(data.count_threshold) : 0,
        runtime_entity_id: isRuntime ? (data.runtime_entity_id?.trim() || null) : null,
        runtime_threshold: isRuntime ? Number(data.runtime_threshold) : 0,
        state_entity_id: isState ? (data.state_entity_id?.trim() || null) : null,
        state_condition: isState ? data.state_condition : "is",
        state_value: isState ? computeStateValue(data.state_condition, data.state_value) : null,
    };
};

/**
 * The add_task payload for a validated form (check hasInvalidLastPerformed
 * first). A blank "last performed" is left out, so the backend applies its
 * own default in Home Assistant's time zone: today — or, for a fixed-date
 * task, the anchor-pending date, so a past anchor is immediately due rather
 * than silently deferred a full interval.
 */
export const taskFormToAddPayload = (data: TaskFormData): Record<string, any> => {
    const trigger = triggerPayloadFields(data);
    const lastPerformed = computeISODate(data.last_performed);
    return {
        title: data.title.trim(),
        interval_value: trigger.interval_value,
        interval_type: trigger.interval_type,
        trigger_type: trigger.trigger_type,
        ...(lastPerformed ? { last_performed: lastPerformed } : {}),
        tag_id: data.tag?.trim() || undefined,
        icon: data.icon?.trim() || "mdi:calendar-check",
        labels: data.label ?? [],
        area_id: data.area?.trim() || undefined,
        description: data.description || undefined,
        group_id: data.group_id?.trim() || undefined,
        ...(trigger.anchor_date ? { anchor_date: trigger.anchor_date } : {}),
        ...(trigger.active_months.length ? { active_months: trigger.active_months } : {}),
        ...(trigger.count_entity_id ? { count_entity_id: trigger.count_entity_id, count_threshold: trigger.count_threshold } : {}),
        ...(trigger.runtime_entity_id ? { runtime_entity_id: trigger.runtime_entity_id, runtime_threshold: trigger.runtime_threshold } : {}),
        ...(trigger.state_entity_id ? {
            state_entity_id: trigger.state_entity_id,
            state_condition: trigger.state_condition,
            state_value: trigger.state_value,
        } : {}),
        ...notificationPayloadFields(data),
    };
};

/**
 * Every update_task field for a validated form. A blank "last performed"
 * becomes `today` (the edit form's "leave blank to use today"), which the
 * caller resolves in Home Assistant's time zone. Send it through
 * changedTaskUpdates so only what the user changed reaches the backend.
 */
export const taskFormToUpdates = (data: TaskFormData, today: string): Record<string, any> => ({
    title: data.title.trim(),
    ...triggerPayloadFields(data),
    last_performed: computeISODate(data.last_performed) ?? today,
    icon: data.icon?.trim() || "mdi:calendar-check",
    labels: data.label ?? [],
    tag_id: data.tag?.trim() || null,
    area_id: data.area?.trim() || null,
    description: data.description ?? "",
    group_id: data.group_id?.trim() || null,
    ...notificationPayloadFields(data),
});

/**
 * Fields that describe the trigger. When the trigger type changes they are
 * sent together, so the backend validates (and re-initializes) the new
 * trigger as a whole.
 */
export const TRIGGER_UPDATE_FIELDS = [
    "trigger_type",
    "interval_value",
    "interval_type",
    "anchor_date",
    "active_months",
    "count_entity_id",
    "count_threshold",
    "runtime_entity_id",
    "runtime_threshold",
    "state_entity_id",
    "state_condition",
    "state_value",
] as const;

// Order-insensitive list fields: a picker may reorder without a change.
const UNORDERED_FIELDS = new Set(["labels", "active_months"]);

const comparable = (key: string, value: unknown): string =>
    Array.isArray(value) && UNORDERED_FIELDS.has(key)
        ? JSON.stringify(value.map(String).sort())
        : JSON.stringify(value ?? null);

/**
 * The update_task fields that differ between the payload of the form as it
 * was opened and as it is now — so a save never rewrites what the user left
 * alone. That matters when something else changed the task meanwhile: a
 * completion (NFC tag, todo list, service) moves last_performed, and labels
 * or the area may have been edited in Home Assistant's entity settings;
 * resending the dialog's stale copies would silently revert those.
 */
export const changedTaskUpdates = (
    initial: Record<string, any>,
    current: Record<string, any>,
): Record<string, any> => {
    const changed: Record<string, any> = {};
    Object.entries(current).forEach(([key, value]) => {
        if (comparable(key, value) !== comparable(key, initial[key])) changed[key] = value;
    });
    if (current.trigger_type !== initial.trigger_type) {
        TRIGGER_UPDATE_FIELDS.forEach((key) => { changed[key] = current[key]; });
    }
    return changed;
};
