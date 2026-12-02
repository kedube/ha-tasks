import { LitElement, html, css, nothing } from "lit";
import { property, query, state } from "lit/decorators.js";
import type { HomeAssistant } from "custom-card-helpers";
import { fireEvent } from "custom-card-helpers";

import { localize } from '../localize/localize';
import { loadConfigDashboard } from './helpers';
import { Debouncer } from './compute';
import { loadGroups, subscribeUpdates } from './data/websockets';
import { ConnectionGeneration, keepIfCurrent, safeUnsubscribe } from './lifecycle';
import './components/task-form';

/**
 * A Lovelace card wrapping the panel's "Add New Task" form, so tasks can be
 * created from any dashboard. Reuses hm-task-form — the exact form the panel
 * shows — including trigger types, groups, and all optional fields — with
 * the Add Task button in the card's footer. Only admins can create tasks, so
 * other users see a note instead of a form that would fail.
 */

interface CardConfig {
    /** The card heading: absent = the localized default, "" = no heading. */
    title?: string;
}

const RELOAD_DEBOUNCE_MS = 300;

/** The card heading for a config: its own title, else the localized default. */
const cardTitle = (config: CardConfig, lang: string): string =>
    config.title ?? localize('card.add_task.default_title', lang);

/**
 * The frontend's language before any card has `hass` (for the card picker
 * entry): the app's hass, else Home Assistant's stored choice, else the
 * browser's.
 */
const frontendLanguage = (): string => {
    try {
        const language = (document.querySelector("home-assistant") as any)?.hass?.language;
        if (typeof language === "string" && language) return language;
    } catch {
        // Fall through.
    }
    try {
        const stored = JSON.parse(localStorage.getItem("selectedLanguage") ?? "null");
        if (typeof stored === "string" && stored) return stored;
    } catch {
        // Storage unavailable or not JSON.
    }
    return navigator.language || "en";
};

class TasksAddTaskCard extends LitElement {
    @property({ attribute: false }) hass?: HomeAssistant;
    @state() private _config: CardConfig = {};
    @state() private _groups: string[] = [];
    @state() private _ready = false;
    @state() private _submitting = false;

    @query('hm-task-form') private _form?: any;

    private _unsubscribe?: () => Promise<void>;
    private _reload = new Debouncer(() => this._loadGroups(), RELOAD_DEBOUNCE_MS);
    private _lifecycle = new ConnectionGeneration();
    private _generation = 0;
    private _initialized = false;

    setConfig(config: CardConfig) {
        this._config = { ...config };
    }

    static getConfigElement() {
        return document.createElement("tasks-add-task-card-editor");
    }

    static getStubConfig() {
        // No title: the card shows the localized default until one is set.
        return {};
    }

    getCardSize() {
        return 6;
    }

    connectedCallback() {
        this._generation = this._lifecycle.connect();
        this._initialized = false;
        super.connectedCallback();
        // Set up again (see updated) even if no property changes on reconnect.
        this.requestUpdate();
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        // Stales any setup still in flight: it tears down what it creates.
        this._lifecycle.disconnect();
        this._reload.cancel();
        safeUnsubscribe(this._unsubscribe);
        this._unsubscribe = undefined;
        this._initialized = false;
    }

    private get _canAdd(): boolean {
        return !!this.hass?.user?.is_admin;
    }

    updated() {
        if (this.hass && this._canAdd && !this._initialized && this.isConnected) {
            this._initialized = true;
            this._initialize(this._generation);
        }
    }

    private async _initialize(generation: number) {
        const current = () => this._lifecycle.isCurrent(generation);
        // Dashboards don't ship ha-form and friends by default; load the
        // config panel's components the same way the sidebar panel does.
        // Every await may outlive this connection; bail out when it did.
        await loadConfigDashboard();
        if (!current()) return;
        this._ready = true;
        await this._loadGroups();
        if (!current()) return;
        try {
            const unsubscribe = await keepIfCurrent(
                subscribeUpdates(this.hass!, () => this._reload.schedule()),
                current,
            );
            if (unsubscribe) this._unsubscribe = unsubscribe;
        } catch (e) {
            console.error("Failed to subscribe to task updates:", e);
        }
    }

    private async _loadGroups() {
        if (!this.hass) return;
        try {
            this._groups = await loadGroups(this.hass);
        } catch {
            // Integration may not be loaded yet
        }
    }

    private async _submit() {
        // A second click while the first add is in flight would duplicate the task.
        if (this._submitting) return;
        this._submitting = true;
        try {
            await this._form?.submit();
        } finally {
            this._submitting = false;
        }
    }

    private _handleTaskAdded(e: CustomEvent) {
        fireEvent(this, "hass-notification" as any, {
            message: localize(
                'card.add_task.added', this.hass!.language,
                '{title}', e.detail?.title ?? '',
            ),
        });
    }

    render() {
        if (!this.hass) return html``;
        const lang = this.hass.language;
        const title = cardTitle(this._config, lang);

        return html`
            <ha-card>
                ${title ? html`
                    <h1 class="card-header">${title}</h1>
                ` : nothing}
                ${this._canAdd ? this._renderForm() : html`
                    <div class="card-content note">
                        <ha-icon icon="mdi:lock-outline"></ha-icon>
                        <span>${localize('card.add_task.admin_only', lang)}</span>
                    </div>
                `}
            </ha-card>
        `;
    }

    private _renderForm() {
        const lang = this.hass!.language;
        if (!this._ready) {
            return html`<div class="card-content"><p>${localize('common.loading', lang)}</p></div>`;
        }
        return html`
            <div class="card-content">
                <hm-task-form
                    .hass=${this.hass}
                    .groups=${this._groups}
                    @task-added=${this._handleTaskAdded}
                ></hm-task-form>
            </div>
            <div class="card-actions">
                <ha-button class="submit-button" ?disabled=${this._submitting} @click=${this._submit}>
                    ${localize('panel.cards.new.actions.add_task', lang)}
                </ha-button>
            </div>
        `;
    }

    static styles = css`
        .card-header {
            font-size: 18px;
            font-weight: 500;
            padding: 12px 16px 0;
            margin: 0;
            color: var(--primary-text-color);
        }

        .card-content {
            padding: 8px 16px 2px;
        }

        /* Home Assistant's card footer: a divider, then the action on the right. */
        .card-actions {
            display: flex;
            justify-content: flex-end;
            padding: 8px 12px;
            border-top: 1px solid var(--divider-color);
        }

        .note {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px 16px;
            color: var(--secondary-text-color);
        }
    `;
}

// --- Config editor ---
class TasksAddTaskCardEditor extends LitElement {
    @property({ attribute: false }) hass?: HomeAssistant;
    @state() private _config: CardConfig = {};

    setConfig(config: CardConfig) {
        this._config = { ...config };
    }

    private _valueChanged(ev: CustomEvent) {
        ev.stopPropagation();
        // A cleared text field arrives as undefined, which the saved config
        // would drop — and a missing title means the default heading. Store
        // "" so "no heading" sticks.
        const title = ev.detail.value?.title ?? "";
        this._config = { ...this._config, title };
        this.dispatchEvent(new CustomEvent("config-changed", {
            detail: { config: this._config },
            bubbles: true,
            composed: true,
        }));
    }

    render() {
        const lang = this.hass?.language ?? frontendLanguage();
        return html`
            <ha-form
                .hass=${this.hass}
                .data=${{ title: cardTitle(this._config, lang) }}
                .schema=${[{ name: "title", selector: { text: {} } }]}
                .computeLabel=${() => localize('card.add_task.editor_title', lang)}
                @value-changed=${(e: CustomEvent) => this._valueChanged(e)}
            ></ha-form>
        `;
    }
}

if (!customElements.get("tasks-add-task-card")) {
    customElements.define("tasks-add-task-card", TasksAddTaskCard);
}
if (!customElements.get("tasks-add-task-card-editor")) {
    customElements.define("tasks-add-task-card-editor", TasksAddTaskCardEditor);
}

const pickerLanguage = frontendLanguage();
(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
    type: "tasks-add-task-card",
    name: localize('card.add_task.card_name', pickerLanguage),
    description: localize('card.add_task.card_description', pickerLanguage),
    preview: false,
});
