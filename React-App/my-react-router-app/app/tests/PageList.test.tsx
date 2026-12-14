import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { useFetchPosts } from '../hooks/Hooks';
import PageList from '../pagelist/Pagelist';

vi.mock('../hooks/Hooks', () => ({
    useFetchPosts: vi.fn(),
}));

describe('PageList', () => {
    it('shows a loading message while posts are loading', () => {
        vi.mocked(useFetchPosts).mockReturnValue({
            posts: [],
            loading: true,
            error: null,
        });

        render(<PageList />);

        expect(screen.getByText('Loading posts...')).toBeInTheDocument();
    });

    it('shows an alert when loading posts fails', () => {
        vi.mocked(useFetchPosts).mockReturnValue({
            posts: [],
            loading: false,
            error: 'Failed to fetch',
        });

        render(<PageList />);

        expect(screen.getByRole('alert')).toHaveTextContent('Could not load posts: Failed to fetch');
    });
});
