import { useEffect, useState } from 'react';

interface Post{
    userId: number;
    id: number;
    title: string;
    body: string;
}

function useFetchPosts() {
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

export default function PageList() {
    const { posts, loading, error } = useFetchPosts();
    
    return (
        <div className="page-list">
            {loading && <p>Loading posts...</p>}
            {error && <p role="alert">Could not load posts: {error}</p>}
            {!loading && !error && posts.map((post) => (
                <article key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                </article>
            ))}
        </div>
    );
}