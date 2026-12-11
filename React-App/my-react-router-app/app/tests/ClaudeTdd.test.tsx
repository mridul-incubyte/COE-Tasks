import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useFetchAPI, useLocalStorage, useToggle } from '../hooks/ClaudeHooks';

describe('useToggle (object API)', () => {
    it('is off by default', () => {
        const { result } = renderHook(() => useToggle());

        expect(result.current.on).toBe(false);
    });

    it('starts with the value it is given', () => {
        const { result } = renderHook(() => useToggle(true));

        expect(result.current.on).toBe(true);
    });

    it('flips the value each time toggle is called', () => {
        const { result } = renderHook(() => useToggle());

        act(() => result.current.toggle());
        expect(result.current.on).toBe(true);

        act(() => result.current.toggle());
        expect(result.current.on).toBe(false);
    });

    it('turnOn and turnOff set the value regardless of its current state', () => {
        const { result } = renderHook(() => useToggle());

        act(() => result.current.turnOn());
        act(() => result.current.turnOn());
        expect(result.current.on).toBe(true);

        act(() => result.current.turnOff());
        expect(result.current.on).toBe(false);
    });

    it('keeps the same action functions between renders', () => {
        const { result } = renderHook(() => useToggle());
        const first = result.current;

        act(() => result.current.toggle());

        expect(result.current.toggle).toBe(first.toggle);
        expect(result.current.turnOn).toBe(first.turnOn);
        expect(result.current.turnOff).toBe(first.turnOff);
    });
});

type Todo = { id: number; title: string };

function jsonResponse(body: unknown, status = 200) {
    return new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json' },
    });
}

describe('useFetchAPI', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('starts loading, then returns the data from the given URL', async () => {
        const todos: Todo[] = [{ id: 1, title: 'Write tests first' }];
        const fetchMock = vi.fn().mockResolvedValue(jsonResponse(todos));
        vi.stubGlobal('fetch', fetchMock);

        const { result } = renderHook(() => useFetchAPI<Todo[]>('/api/todos'));

        expect(result.current.status).toBe('loading');

        await waitFor(() => expect(result.current.status).toBe('success'));
        expect(result.current.data).toEqual(todos);
        expect(result.current.error).toBeNull();
        expect(fetchMock.mock.calls[0][0]).toBe('/api/todos');
    });

    it('reports the HTTP status when the server responds with an error', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({ message: 'nope' }, 404)));

        const { result } = renderHook(() => useFetchAPI<Todo[]>('/api/todos'));

        await waitFor(() => expect(result.current.status).toBe('error'));
        expect(result.current.error).toBe('Request failed with status 404');
        expect(result.current.data).toBeNull();
    });

    it('reports the error message when the network request fails', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

        const { result } = renderHook(() => useFetchAPI<Todo[]>('/api/todos'));

        await waitFor(() => expect(result.current.status).toBe('error'));
        expect(result.current.error).toBe('Failed to fetch');
    });

    it('ignores a slow earlier response after the URL changes', async () => {
        // The first request is held open until we resolve it by hand.
        let resolveFirst!: (response: Response) => void;
        const fetchMock = vi.fn()
            .mockImplementationOnce(() => new Promise<Response>(resolve => { resolveFirst = resolve; }))
            .mockResolvedValueOnce(jsonResponse({ id: 2, title: 'Second' }));
        vi.stubGlobal('fetch', fetchMock);

        const { result, rerender } = renderHook(({ url }) => useFetchAPI<Todo>(url), {
            initialProps: { url: '/api/todos/1' },
        });
        rerender({ url: '/api/todos/2' });

        await waitFor(() => expect(result.current.data).toEqual({ id: 2, title: 'Second' }));

        await act(async () => resolveFirst(jsonResponse({ id: 1, title: 'First' })));

        expect(result.current.data).toEqual({ id: 2, title: 'Second' });
    });

    it('aborts the request when the component unmounts', () => {
        const fetchMock = vi.fn(() => new Promise<Response>(() => {}));
        vi.stubGlobal('fetch', fetchMock);

        const { unmount } = renderHook(() => useFetchAPI<Todo[]>('/api/todos'));
        const init = (fetchMock.mock.calls[0] as unknown[])[1] as RequestInit | undefined;
        unmount();

        expect(init?.signal?.aborted).toBe(true);
    });

    it('refetch loads the URL again and keeps the old data while it loads', async () => {
        let resolveSecond!: (response: Response) => void;
        const fetchMock = vi.fn()
            .mockResolvedValueOnce(jsonResponse([{ id: 1, title: 'Old' }]))
            .mockImplementationOnce(() => new Promise<Response>(resolve => { resolveSecond = resolve; }));
        vi.stubGlobal('fetch', fetchMock);

        const { result } = renderHook(() => useFetchAPI<Todo[]>('/api/todos'));
        await waitFor(() => expect(result.current.status).toBe('success'));

        act(() => result.current.refetch());

        expect(result.current.status).toBe('loading');
        expect(result.current.data).toEqual([{ id: 1, title: 'Old' }]);

        await act(async () => resolveSecond(jsonResponse([{ id: 1, title: 'New' }])));

        expect(result.current.status).toBe('success');
        expect(result.current.data).toEqual([{ id: 1, title: 'New' }]);
        expect(fetchMock).toHaveBeenCalledTimes(2);
    });
});

describe('useLocalStorage (synced store)', () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it('returns the initial value when nothing is stored', () => {
        const { result } = renderHook(() => useLocalStorage('theme', 'light'));

        expect(result.current[0]).toBe('light');
    });

    it('returns the stored value on the very first render', () => {
        window.localStorage.setItem('theme', JSON.stringify('dark'));

        const { result } = renderHook(() => useLocalStorage('theme', 'light'));

        expect(result.current[0]).toBe('dark');
    });

    it('setValue updates the value and saves it', () => {
        const { result } = renderHook(() => useLocalStorage('theme', 'light'));

        act(() => result.current[1]('dark'));

        expect(result.current[0]).toBe('dark');
        expect(window.localStorage.getItem('theme')).toBe('"dark"');
    });

    it('setValue accepts an updater function', () => {
        const { result } = renderHook(() => useLocalStorage('visits', 0));

        act(() => result.current[1](n => n + 1));
        act(() => result.current[1](n => n + 1));

        expect(result.current[0]).toBe(2);
    });

    it('keeps every hook using the same key in sync', () => {
        const { result: header } = renderHook(() => useLocalStorage('theme', 'light'));
        const { result: settings } = renderHook(() => useLocalStorage('theme', 'light'));

        act(() => settings.current[1]('dark'));

        expect(header.current[0]).toBe('dark');
    });

    it('picks up changes made in another browser tab', () => {
        const { result } = renderHook(() => useLocalStorage('theme', 'light'));

        // Another tab writes to localStorage; the browser then fires a storage event here.
        act(() => {
            window.localStorage.setItem('theme', JSON.stringify('dark'));
            window.dispatchEvent(new StorageEvent('storage', { key: 'theme' }));
        });

        expect(result.current[0]).toBe('dark');
    });

    it('remove deletes the key and goes back to the initial value', () => {
        window.localStorage.setItem('theme', JSON.stringify('dark'));
        const { result } = renderHook(() => useLocalStorage('theme', 'light'));

        act(() => result.current[2]());

        expect(result.current[0]).toBe('light');
        expect(window.localStorage.getItem('theme')).toBeNull();
    });

    it('falls back to the initial value when the stored text is not valid JSON', () => {
        window.localStorage.setItem('theme', '{broken');

        const { result } = renderHook(() => useLocalStorage('theme', 'light'));

        expect(result.current[0]).toBe('light');
    });
});
