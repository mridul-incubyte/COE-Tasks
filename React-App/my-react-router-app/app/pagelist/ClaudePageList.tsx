import { useEffect, useState } from "react";

const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

type FetchState =
    | { status: "loading" }
    | { status: "error"; message: string }
    | { status: "success"; posts: Post[] };

export default function ClaudePageList() {
    const [state, setState] = useState<FetchState>({ status: "loading" });

    useEffect(() => {
        const controller = new AbortController();

        async function loadPosts() {
            try {
                const response = await fetch(POSTS_URL, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }
                const posts: Post[] = await response.json();
                setState({ status: "success", posts });
            } catch (error) {
                if (controller.signal.aborted) return;
                const message = error instanceof Error ? error.message : "Unknown error";
                setState({ status: "error", message });
            }
        }

        loadPosts();
        return () => controller.abort();
    }, []);

    if (state.status === "loading") {
        return <p role="status">Loading posts...</p>;
    }

    if (state.status === "error") {
        return <p role="alert">Could not load posts: {state.message}</p>;
    }

    if (state.posts.length === 0) {
        return <p role="status">No posts found.</p>;
    }

    return (
        <ul className="page-list">
            {state.posts.map((post) => (
                <li key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                </li>
            ))}
        </ul>
    );
}
