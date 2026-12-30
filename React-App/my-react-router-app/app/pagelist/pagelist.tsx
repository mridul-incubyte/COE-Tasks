import {useFetchPosts} from '../hooks/Hooks';
export type { Post } from '../types/Post';




const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

interface PageListProps {
    url?: string;
}

export default function PageList({ url = POSTS_URL }: PageListProps) {
    const { posts, loading, error } = useFetchPosts(url);
    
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