import { cleanup,act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useFetchPosts, useLocalStorage, useToggle } from '../hooks/Hooks';
import type { Post } from '../types/Post';

afterEach(cleanup);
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

describe('useFetchPosts', () => {
    it('starts in a loading state with no posts and no error', () => {
        const { result } = renderHook(() => useFetchPosts(POSTS_URL));

        expect(result.current.loading).toBe(true);
        expect(result.current.posts).toEqual([]);
        expect(result.current.error).toBeNull();
    });

    it('returns the posts when the request succeeds', async () => {
        const { result } = renderHook(() => useFetchPosts(POSTS_URL));

        await waitFor(() => expect(result.current.loading).toBe(false), { timeout: 4000 });

        expect(result.current.error).toBeNull();
        expect(result.current.posts.length).toBeGreaterThan(0);
        expect(result.current.posts[0]).toHaveProperty('title');
    });

    it('sets an error when the response is not ok', async () => {
        const { result } = renderHook(() =>
            useFetchPosts('https://jsonplaceholder.typicode.com/does-not-exist')
        );

        await waitFor(() => expect(result.current.loading).toBe(false), { timeout: 4000 });

        expect(result.current.error);
        expect(result.current.posts).toEqual([]);
    });

    it('sets an error when the server cannot be reached', async () => {
        const { result } = renderHook(() => useFetchPosts('http://localhost:1'));

        await waitFor(() => expect(result.current.loading).toBe(false), { timeout: 4000 });

        expect(result.current.error).not.toBeNull();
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
