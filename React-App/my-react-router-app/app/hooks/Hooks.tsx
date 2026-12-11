import { useState, useEffect } from 'react';
import type { Post } from '../types/Post';

export function useFetchPosts() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data: Post[] = await response.json();
                setPosts(data);
            } catch (error) {
                setError((error as Error).message);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return { posts, loading, error };
}


export function useToggle(intialValue: boolean = false) {
    const [value, setValue]= useState(intialValue);
    function toggleValue() {
        setValue(prevValue => !prevValue);
    }
    return [value, toggleValue] as const;
}

export function useLocalStorage<T>(key: string, initialValue: T) {
    // Start with initialValue on both server and client so the first render
    // matches during hydration; the stored value is read after mount.
    const [storedValue, setStoredValue] = useState<T>(initialValue);

    useEffect(() => {
        try {
            const item = window.localStorage.getItem(key);
            if (item !== null) {
                setStoredValue(JSON.parse(item));
            }
        } catch (error) {
            console.error(error);
        }
    }, [key]);

    function setValue(value: T | ((prev: T) => T)) {
        setStoredValue(prev => {
            const next = value instanceof Function ? value(prev) : value;
            try {
                window.localStorage.setItem(key, JSON.stringify(next));
            } catch (error) {
                console.error(error);
            }
            return next;
        });
    }

    return [storedValue, setValue] as const;
}
