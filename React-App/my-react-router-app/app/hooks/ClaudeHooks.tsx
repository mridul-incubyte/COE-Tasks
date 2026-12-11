import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react';

export function useToggle(initial = false) {
    const [on, setOn] = useState(initial);

    // useCallback keeps each action the same function across renders,
    // so callers can put them in dependency arrays without re-running effects.
    const toggle = useCallback(() => setOn(current => !current), []);
    const turnOn = useCallback(() => setOn(true), []);
    const turnOff = useCallback(() => setOn(false), []);

    return { on, toggle, turnOn, turnOff };
}

type FetchState<T> = {
    status: 'loading' | 'success' | 'error';
    data: T | null;
    error: string | null;
};

export function useFetchAPI<T>(url: string) {
    const [state, setState] = useState<FetchState<T>>({ status: 'loading', data: null, error: null });
    // Bumping this number re-runs the effect below, which is how refetch works.
    const [requestId, setRequestId] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function load() {
            try {
                const response = await fetch(url, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }
                const data: T = await response.json();
                if (!controller.signal.aborted) {
                    setState({ status: 'success', data, error: null });
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setState({ status: 'error', data: null, error: (error as Error).message });
                }
            }
        }

        load();
        // Cancel this request if the URL changes or the component unmounts.
        return () => controller.abort();
    }, [url, requestId]);

    const refetch = useCallback(() => {
        setState(previous => ({ ...previous, status: 'loading', error: null }));
        setRequestId(id => id + 1);
    }, []);

    return { ...state, refetch };
}

// Every mounted useLocalStorage hook registers here, so a write from one hook
// re-renders all the others in this tab.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
    listeners.add(listener);
    // The browser fires "storage" when another tab changes localStorage.
    window.addEventListener('storage', listener);
    return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', listener);
    };
}

function notifyAll() {
    listeners.forEach(listener => listener());
}

function readStored<T>(raw: string | null, fallback: T): T {
    if (raw === null) return fallback;
    try {
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

export function useLocalStorage<T>(key: string, initialValue: T) {
    // The snapshot is the raw string, so React can compare it cheaply between renders.
    const raw = useSyncExternalStore(
        subscribe,
        () => window.localStorage.getItem(key),
        () => null, // server render and hydration: nothing stored yet
    );

    // initialValue is left out of the deps on purpose: callers often pass a new
    // object or array literal each render, which would re-parse every time.
    const value = useMemo(() => readStored(raw, initialValue), [raw]);

    const setValue = useCallback(
        (next: T | ((previous: T) => T)) => {
            const previous = readStored(window.localStorage.getItem(key), initialValue);
            const resolved = next instanceof Function ? next(previous) : next;
            window.localStorage.setItem(key, JSON.stringify(resolved));
            notifyAll();
        },
        [key],
    );

    const remove = useCallback(() => {
        window.localStorage.removeItem(key);
        notifyAll();
    }, [key]);

    return [value, setValue, remove] as const;
}
