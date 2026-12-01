import { describe, expect, it, vi } from 'vitest';

import { ConnectionGeneration, keepIfCurrent, safeUnsubscribe } from '../src/lifecycle';

/** A subscription whose resolution the test controls. */
const deferredSubscription = () => {
    const unsubscribe = vi.fn(() => Promise.resolve());
    let resolve!: (value: typeof unsubscribe) => void;
    const promise = new Promise<typeof unsubscribe>((r) => { resolve = r; });
    return { promise, unsubscribe, resolve: () => resolve(unsubscribe) };
};

describe('ConnectionGeneration', () => {
    it('keeps the setup of the current connection', () => {
        const lifecycle = new ConnectionGeneration();
        const generation = lifecycle.connect();
        expect(lifecycle.isCurrent(generation)).toBe(true);
    });

    it('stales setup when the element disconnects', () => {
        const lifecycle = new ConnectionGeneration();
        const generation = lifecycle.connect();
        lifecycle.disconnect();
        expect(lifecycle.isCurrent(generation)).toBe(false);
    });

    it('stales setup of an earlier connection after a quick reconnect', () => {
        const lifecycle = new ConnectionGeneration();
        const first = lifecycle.connect();
        lifecycle.disconnect();
        const second = lifecycle.connect();
        expect(lifecycle.isCurrent(first)).toBe(false);
        expect(lifecycle.isCurrent(second)).toBe(true);
    });
});

describe('keepIfCurrent', () => {
    it('keeps a subscription that resolves while still connected', async () => {
        const lifecycle = new ConnectionGeneration();
        const generation = lifecycle.connect();
        const sub = deferredSubscription();
        const kept = keepIfCurrent(sub.promise, () => lifecycle.isCurrent(generation));
        sub.resolve();
        expect(await kept).toBe(sub.unsubscribe);
        expect(sub.unsubscribe).not.toHaveBeenCalled();
    });

    it('unsubscribes a subscription that resolves after disconnect', async () => {
        const lifecycle = new ConnectionGeneration();
        const generation = lifecycle.connect();
        const sub = deferredSubscription();
        const kept = keepIfCurrent(sub.promise, () => lifecycle.isCurrent(generation));
        lifecycle.disconnect(); // disconnectedCallback runs before it resolves
        sub.resolve();
        expect(await kept).toBeUndefined();
        expect(sub.unsubscribe).toHaveBeenCalledTimes(1);
    });

    it('leaves exactly one live subscription across a reconnect mid-setup', async () => {
        const lifecycle = new ConnectionGeneration();
        const first = lifecycle.connect();
        const firstSub = deferredSubscription();
        const firstKept = keepIfCurrent(firstSub.promise, () => lifecycle.isCurrent(first));
        lifecycle.disconnect();
        const second = lifecycle.connect();
        const secondSub = deferredSubscription();
        const secondKept = keepIfCurrent(secondSub.promise, () => lifecycle.isCurrent(second));
        secondSub.resolve();
        firstSub.resolve(); // the stale one resolves last
        expect(await firstKept).toBeUndefined();
        expect(await secondKept).toBe(secondSub.unsubscribe);
        expect(firstSub.unsubscribe).toHaveBeenCalledTimes(1);
        expect(secondSub.unsubscribe).not.toHaveBeenCalled();
    });
});

describe('safeUnsubscribe', () => {
    it('swallows a rejected or throwing unsubscribe', async () => {
        expect(() => safeUnsubscribe(() => Promise.reject(new Error('socket closed')))).not.toThrow();
        expect(() => safeUnsubscribe(() => { throw new Error('gone'); })).not.toThrow();
        expect(() => safeUnsubscribe(undefined)).not.toThrow();
        await Promise.resolve();
    });
});
