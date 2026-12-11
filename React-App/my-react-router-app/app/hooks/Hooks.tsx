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