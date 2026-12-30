import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import PageList from '../pagelist/Pagelist';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';
const NOT_FOUND_URL = 'https://jsonplaceholder.typicode.com/does-not-exist';

const REQUEST_TIMEOUT = { timeout: 4000 };

afterEach(cleanup);

describe('PageList', () => {
    it('shows only a loading message while posts are loading', () => {
        render(<PageList url={POSTS_URL} />);

        expect(screen.getByText('Loading posts...')).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        expect(screen.queryAllByRole('article')).toHaveLength(0);
    });

    it('shows only an error message when loading posts fails', async () => {
        render(<PageList url={NOT_FOUND_URL} />);

        expect(await screen.findByRole('alert', {}, REQUEST_TIMEOUT)).toHaveTextContent(
            'Could not load posts: Network response was not ok'
        );
        expect(screen.queryByText('Loading posts...')).not.toBeInTheDocument();
        expect(screen.queryAllByRole('article')).toHaveLength(0);
    });

    it('shows only the posts when loading succeeds', async () => {
        render(<PageList url={`${POSTS_URL}?id=1`} />);

        expect(await screen.findAllByRole('article', {}, REQUEST_TIMEOUT)).toHaveLength(1);
        expect(
            screen.getByRole('heading', { name: 'sunt aut facere repellat provident' })
        ).toBeInTheDocument();
        expect(screen.getByText('quia et suscipit')).toBeInTheDocument();
        expect(screen.queryByText('Loading posts...')).not.toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
});
