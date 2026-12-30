import {useFetchPosts} from '../hooks/Hooks';
export type { Post } from '../types/Post';




export default function PageList() {
    const { posts, loading, error } = useFetchPosts('https://jsonplaceholder.typicode.com/posts');
    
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