import {cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import {afterEach, describe, expect, it, vi} from 'vitest';
import TeaserList from '../Components/TeaserList';
import { type Teaser } from '../Components/TeaserCard';
import { FavouritesProvider } from '../Components/Favourites';
import { type ReactNode } from 'react';

vi.mock('../Components/TeaserCard',()=>({
    default: function DummyTeaserCard({teaser}:{teaser:Teaser}){
        return <div data-testid="mock-teaser-card">{teaser.title}</div>
    }
}));

// vi.mock above replaces TeaserCard for this whole file, so the card's own tests load the real one.
const { default: TeaserCard } = await vi.importActual<typeof import('../Components/TeaserCard')>('../Components/TeaserCard');

afterEach(cleanup);

// TeaserList and TeaserCard read favourites from context, so they must render inside a provider.
function renderWithFavourites(ui: ReactNode) {
    return render(<FavouritesProvider>{ui}</FavouritesProvider>);
}

function buildTeaser(overrides: Partial<Teaser> = {}): Teaser {
    return {
        id: 1,
        title: 'Teaser 1',
        image: 'https://example.com/teaser-1.jpg',
        shortDescription: 'A short summary of teaser 1.',
        description: 'The full details of teaser 1.',
        ...overrides,
    };
}

describe('TeaserList Component',()=>{

    it('returns No Teasers found when the teaserlist is empty.',()=>{
        renderWithFavourites(<TeaserList teasers={[]}/>);
        const result = screen.getByText(/No Teasers found/);
        expect(result).toBeInTheDocument();
    });

    it('renders the Teaser Cards when the teaserList is passed',()=>{

        const teasers: Teaser[] = [
            buildTeaser({ id: 1, title: 'Teaser 1' }),
            buildTeaser({ id: 2, title: 'Teaser 2' }),
        ];
        renderWithFavourites(<TeaserList teasers={teasers}/>);
        const result= screen.getAllByTestId('mock-teaser-card');
        expect(result).toHaveLength(2);
        expect(result[0]).toHaveTextContent('Teaser 1');
        expect(result[1]).toHaveTextContent('Teaser 2');
    }
    );

    it('filters teaser cards by title and restores them when the search is cleared', () => {
        const teasers: Teaser[] = [
            buildTeaser({ id: 1, title: 'Summer Sale' }),
            buildTeaser({ id: 2, title: 'Winter Escape' }),
        ];
        renderWithFavourites(<TeaserList teasers={teasers} />);

        const searchBox = screen.getByRole('searchbox', { name: 'Search Teasers' });
        fireEvent.change(searchBox, { target: { value: 'summer' } });

        expect(screen.getAllByTestId('mock-teaser-card')).toHaveLength(1);
        expect(screen.getByText('Summer Sale')).toBeInTheDocument();
        expect(screen.queryByText('Winter Escape')).not.toBeInTheDocument();

        fireEvent.change(searchBox, { target: { value: '' } });

        expect(screen.getAllByTestId('mock-teaser-card')).toHaveLength(2);
    });

});

describe('TeaserCard Component', () => {

    it('shows the teaser title, image and short description', () => {
        renderWithFavourites(<TeaserCard teaser={buildTeaser({
            title: 'Summer Sale',
            image: 'https://example.com/sale.jpg',
            shortDescription: 'Up to 50% off.',
        })} />);
        expect(screen.getByRole('heading', { name: 'Summer Sale' })).toBeInTheDocument();
        expect(screen.getByRole('img', { name: 'Summer Sale' })).toHaveAttribute('src', 'https://example.com/sale.jpg');
        expect(screen.getByText('Up to 50% off.')).toBeInTheDocument();
    });

    it('shows and hides the full description when the user toggles details', () => {
        renderWithFavourites(<TeaserCard teaser={buildTeaser({ description: 'Valid until August.' })} />);
        expect(screen.queryByText('Valid until August.')).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Show Details' }));
        expect(screen.getByText('Valid until August.')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Hide Details' }));
        expect(screen.queryByText('Valid until August.')).not.toBeInTheDocument();
    });

    it('likes and unlikes the teaser when the user clicks the like button', () => {
        renderWithFavourites(<TeaserCard teaser={buildTeaser()} />);

        fireEvent.click(screen.getByRole('button', { name: 'Like' }));
        expect(screen.getByRole('button', { name: 'Unlike' })).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Unlike' }));
        expect(screen.getByRole('button', { name: 'Like' })).toBeInTheDocument();
    });
});
