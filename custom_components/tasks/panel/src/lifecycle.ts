/**
 * Connect/disconnect bookkeeping for elements whose setup is asynchronous
 * (load data, then subscribe). DOM-free so the race handling is unit-tested
 * in plain Node.
 *
 * An element can be disconnected — and even reconnected — while its setup is
 * still awaiting. Each connection takes a new generation; setup checks after
 * every await that its generation is still the current one and bails
 * otherwise, tearing down anything it created in the meantime. Without this,
 * a subscription that resolves after disconnectedCallback ran is never
 * unsubscribed, and a reconnect adds a second one on top.
 */
export class ConnectionGeneration {
    private _current = 0;
    private _connected = false;

    /** Start a new connection; returns its generation. */
    connect(): number {
        this._current += 1;
        this._connected = true;
        return this._current;
    }

    /** End the current connection: every outstanding generation goes stale. */
    disconnect(): void {
        this._current += 1;
        this._connected = false;
    }

    /** Whether setup started under `generation` should keep going. */
    isCurrent(generation: number): boolean {
        return this._connected && generation === this._current;
    }
}

/** Call an unsubscribe function, swallowing a failure (e.g. a closed socket). */
export const safeUnsubscribe = (unsubscribe?: () => unknown): void => {
    if (!unsubscribe) return;
    try {
        Promise.resolve(unsubscribe()).catch(() => undefined);
    } catch {
        // Already gone.
    }
};

/**
 * Await a subscription and keep it only if its connection is still current;
 * a subscription that resolves too late is unsubscribed on the spot.
 */
export const keepIfCurrent = async <U extends () => unknown>(
    subscription: Promise<U>,
    isCurrent: () => boolean,
): Promise<U | undefined> => {
    const unsubscribe = await subscription;
    if (isCurrent()) return unsubscribe;
    safeUnsubscribe(unsubscribe);
    return undefined;
};
