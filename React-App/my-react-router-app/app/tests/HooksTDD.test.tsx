import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useFetchPosts, useLocalStorage, useToggle } from '../hooks/Hooks';
import type { Post } from '../types/Post';

describe('useToggle', () => {
    it('starts as false when no initial value is given', () => {
        const { result } = renderHook(() => useToggle());

        expect(result.current[0]).toBe(false);
    });

    it('starts with the initial value it is given', () => {
        const { result } = renderHook(() => useToggle(true));

        expect(result.current[0]).toBe(true);
    });

    it('flips false to true when toggled', () => {
        const { result } = renderHook(() => useToggle(false));

        act(() => result.current[1]());

        expect(result.current[0]).toBe(true);
    });
});

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

const samplePosts: Post[] = [
    { userId: 1, id: 1, title: 'First post', body: 'Hello' },
    { userId: 1, id: 2, title: 'Second post', body: 'World' },
];

// A fake fetch that resolves with a response whose json() returns `body`.
function mockFetchResponse(body: unknown, ok = true) {
    return vi.fn().mockResolvedValue({
        ok,
        json: () => Promise.resolve(body),
    });
}

describe('useFetchPosts', () => {
    beforeEach(() => {
        vi.stubGlobal('fetch', mockFetchResponse(samplePosts));
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('starts in a loading state with no posts and no error', () => {
        const { result } = renderHook(() => useFetchPosts());

        expect(result.current.loading).toBe(true);
        expect(result.current.posts).toEqual([]);
        expect(result.current.error).toBeNull();
    });

    it('fetches posts from the posts endpoint once', async () => {
        renderHook(() => useFetchPosts());

        await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
        expect(fetch).toHaveBeenCalledWith(POSTS_URL);
    });

    it('returns the posts and stops loading when the request succeeds', async () => {
        const { result } = renderHook(() => useFetchPosts());

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.posts).toEqual(samplePosts);
        expect(result.current.error).toBeNull();
    });

    it('sets an error and stops loading when the response is not ok', async () => {
        vi.stubGlobal('fetch', mockFetchResponse(null, false));

        const { result } = renderHook(() => useFetchPosts());

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.error).toBe('Network response was not ok');
        expect(result.current.posts).toEqual([]);
    });

    it('sets an error and stops loading when the network request fails', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Failed to fetch')));

        const { result } = renderHook(() => useFetchPosts());

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.error).toBe('Failed to fetch');
        expect(result.current.posts).toEqual([]);
    });
});

describe('useLocalStorage', () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it('returns the initial value when nothing is stored for the key', () => {
        const { result } = renderHook(() => useLocalStorage('liked', false));

        expect(result.current[0]).toBe(false);
    });

    it('loads a previously stored value', async () => {
        window.localStorage.setItem('liked', JSON.stringify(true));

        const { result } = renderHook(() => useLocalStorage('liked', false));

        await waitFor(() => expect(result.current[0]).toBe(true));
    });

    it('updates the value and saves it to localStorage', () => {
        const { result } = renderHook(() => useLocalStorage('liked', false));

        act(() => result.current[1](true));

        expect(result.current[0]).toBe(true);
        expect(window.localStorage.getItem('liked')).toBe('true');
    });

    it('accepts an updater function based on the previous value', () => {
        const { result } = renderHook(() => useLocalStorage('count', 1));

        act(() => result.current[1](prev => prev + 1));

        expect(result.current[0]).toBe(2);
        expect(window.localStorage.getItem('count')).toBe('2');
    });

    it('stores objects as JSON and reads them back', async () => {
        const user = { name: 'Ada', likes: ['tease-1'] };
        const { result, unmount } = renderHook(() => useLocalStorage('user', { name: '', likes: [] as string[] }));

        act(() => result.current[1](user));
        unmount();

        const { result: reloaded } = renderHook(() => useLocalStorage('user', { name: '', likes: [] as string[] }));
        await waitFor(() => expect(reloaded.current[0]).toEqual(user));
    });

    it('keeps values under different keys separate', () => {
        const { result: first } = renderHook(() => useLocalStorage('liked-tease-1', false));
        const { result: second } = renderHook(() => useLocalStorage('liked-tease-2', false));

        act(() => first.current[1](true));

        expect(first.current[0]).toBe(true);
        expect(second.current[0]).toBe(false);
        expect(window.localStorage.getItem('liked-tease-2')).toBeNull();
    });

    it('falls back to the initial value when the stored value is not valid JSON', async () => {
        window.localStorage.setItem('liked', '{not json');
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

        const { result } = renderHook(() => useLocalStorage('liked', false));

        await waitFor(() => expect(consoleError).toHaveBeenCalled());
        expect(result.current[0]).toBe(false);
        consoleError.mockRestore();
    });
});
