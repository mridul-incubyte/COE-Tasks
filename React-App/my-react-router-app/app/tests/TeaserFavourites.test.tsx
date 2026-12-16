import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { type ReactNode } from 'react';
import { FavouritesProvider, useFavourites } from '../Components/Favourites';
import TeaserCard, { type Teaser } from '../Components/TeaserCard';
import TeaserList from '../Components/TeaserList';

afterEach(cleanup);

function buildTeaser(id: number, title = `Teaser ${id}`): Teaser {
    return {
        id,
        title,
        image: `https://example.com/teaser-${id}.jpg`,
        shortDescription: `Short ${id}`,
        description: `Full ${id}`,
    };
}

function renderWithFavourites(ui: ReactNode) {
    return render(<FavouritesProvider>{ui}</FavouritesProvider>);
}

describe('TeaserCard favourites', () => {
    it('adds and removes the teaser from favourites', () => {
        renderWithFavourites(<TeaserCard teaser={buildTeaser(1)} />);

        const addButton = screen.getByRole('button', { name: 'Add to favourites' });
        expect(addButton).toHaveAttribute('aria-pressed', 'false');

        fireEvent.click(addButton);
        expect(screen.getByRole('button', { name: 'Remove from favourites' })).toHaveAttribute('aria-pressed', 'true');

        fireEvent.click(screen.getByRole('button', { name: 'Remove from favourites' }));
        expect(screen.getByRole('button', { name: 'Add to favourites' })).toBeInTheDocument();
    });

    it('shares favourite state between cards under the same provider', () => {
        renderWithFavourites(
            <>
                <div data-testid="first"><TeaserCard teaser={buildTeaser(1)} /></div>
                <div data-testid="second"><TeaserCard teaser={buildTeaser(1)} /></div>
            </>,
        );

        fireEvent.click(within(screen.getByTestId('first')).getByRole('button', { name: 'Add to favourites' }));

        expect(within(screen.getByTestId('second')).getByRole('button', { name: 'Remove from favourites' })).toBeInTheDocument();
    });

    it('keeps the existing like toggle independent of favourites', () => {
        renderWithFavourites(<TeaserCard teaser={buildTeaser(1)} />);

        fireEvent.click(screen.getByRole('button', { name: 'Like' }));

        expect(screen.getByRole('button', { name: 'Add to favourites' })).toBeInTheDocument();
    });
});

describe('useFavourites', () => {
    it('throws a helpful error when used outside a FavouritesProvider', () => {
        function Orphan() {
            useFavourites();
            return null;
        }
        vi.spyOn(console, 'error').mockImplementation(() => {});

        expect(() => render(<Orphan />)).toThrow('useFavourites must be used within a FavouritesProvider');

        vi.restoreAllMocks();
    });
});

describe('TeaserList favourites panel', () => {
    const teasers = [buildTeaser(1, 'Summer Sale'), buildTeaser(2, 'Winter Escape'), buildTeaser(3, 'Spring Picnic')];

    const panel = () => screen.getByRole('region', { name: /Favourites/ });
    const cardFor = (title: string) => screen.getByRole('heading', { name: title }).closest('article') as HTMLElement;
    const favouriteButtonOn = (title: string) =>
        within(cardFor(title)).getByRole('button', { name: /favourites/ });

    it('starts with an empty favourites panel', () => {
        renderWithFavourites(<TeaserList teasers={teasers} />);

        expect(within(panel()).getByRole('heading', { name: 'Favourites (0)' })).toBeInTheDocument();
        expect(within(panel()).getByText('No favourites yet')).toBeInTheDocument();
        expect(within(panel()).queryByRole('button', { name: 'Clear favourites' })).not.toBeInTheDocument();
    });

    it('lists favourited teasers in the order they were added', () => {
        renderWithFavourites(<TeaserList teasers={teasers} />);

        fireEvent.click(favouriteButtonOn('Spring Picnic'));
        fireEvent.click(favouriteButtonOn('Summer Sale'));

        expect(within(panel()).getByRole('heading', { name: 'Favourites (2)' })).toBeInTheDocument();
        const items = within(panel()).getAllByRole('listitem');
        expect(items.map((item) => item.textContent)).toEqual([
            expect.stringContaining('Spring Picnic'),
            expect.stringContaining('Summer Sale'),
        ]);
    });

    it('removes a favourite from the panel and updates its card', () => {
        renderWithFavourites(<TeaserList teasers={teasers} />);
        fireEvent.click(favouriteButtonOn('Summer Sale'));

        fireEvent.click(within(panel()).getByRole('button', { name: 'Remove Summer Sale from favourites' }));

        expect(within(panel()).getByText('No favourites yet')).toBeInTheDocument();
        expect(favouriteButtonOn('Summer Sale')).toHaveAccessibleName('Add to favourites');
    });

    it('keeps favourites listed while the search hides their cards', () => {
        renderWithFavourites(<TeaserList teasers={teasers} />);
        fireEvent.click(favouriteButtonOn('Summer Sale'));

        fireEvent.change(screen.getByRole('searchbox', { name: 'Search Teasers' }), { target: { value: 'winter' } });

        expect(screen.queryByRole('heading', { name: 'Summer Sale' })).not.toBeInTheDocument();
        expect(within(panel()).getByText('Summer Sale')).toBeInTheDocument();
    });

    it('clears every favourite and resets all cards', () => {
        renderWithFavourites(<TeaserList teasers={teasers} />);
        fireEvent.click(favouriteButtonOn('Summer Sale'));
        fireEvent.click(favouriteButtonOn('Winter Escape'));

        fireEvent.click(within(panel()).getByRole('button', { name: 'Clear favourites' }));

        expect(within(panel()).getByRole('heading', { name: 'Favourites (0)' })).toBeInTheDocument();
        for (const title of ['Summer Sale', 'Winter Escape']) {
            expect(favouriteButtonOn(title)).toHaveAccessibleName('Add to favourites');
        }
    });

    it('shares favourites between two lists under the same provider', () => {
        renderWithFavourites(
            <>
                <div data-testid="first"><TeaserList teasers={teasers} /></div>
                <div data-testid="second"><TeaserList teasers={teasers} /></div>
            </>,
        );
        const first = within(screen.getByTestId('first'));
        const second = within(screen.getByTestId('second'));

        const summerCard = first.getByRole('heading', { name: 'Summer Sale' }).closest('article') as HTMLElement;
        fireEvent.click(within(summerCard).getByRole('button', { name: 'Add to favourites' }));

        expect(second.getByRole('heading', { name: 'Favourites (1)' })).toBeInTheDocument();
    });
});
