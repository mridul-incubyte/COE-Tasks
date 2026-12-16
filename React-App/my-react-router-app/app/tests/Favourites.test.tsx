import { describe, expect, it } from 'vitest';
import { favouritesReducer, type FavouritesState } from '../Components/Favourites';
import { type Teaser } from '../Components/TeaserCard';

function buildTeaser(id: number): Teaser {
    return {
        id,
        title: `Teaser ${id}`,
        image: `https://example.com/teaser-${id}.jpg`,
        shortDescription: `Short ${id}`,
        description: `Full ${id}`,
    };
}

const empty: FavouritesState = { items: [] };

describe('favouritesReducer', () => {
    it('adds a teaser on toggle when it is not a favourite yet', () => {
        const state = favouritesReducer(empty, { type: 'toggle', teaser: buildTeaser(1) });

        expect(state.items).toEqual([buildTeaser(1)]);
    });

    it('removes a teaser on toggle when it is already a favourite', () => {
        const state = favouritesReducer({ items: [buildTeaser(1)] }, { type: 'toggle', teaser: buildTeaser(1) });

        expect(state.items).toEqual([]);
    });

    it('keeps favourites in the order they were added', () => {
        let state = favouritesReducer(empty, { type: 'toggle', teaser: buildTeaser(2) });
        state = favouritesReducer(state, { type: 'toggle', teaser: buildTeaser(1) });

        expect(state.items.map((teaser) => teaser.id)).toEqual([2, 1]);
    });

    it('removes a teaser by id', () => {
        const state = favouritesReducer(
            { items: [buildTeaser(1), buildTeaser(2)] },
            { type: 'remove', id: 1 },
        );

        expect(state.items).toEqual([buildTeaser(2)]);
    });

    it('returns the same state when removing an id that is not a favourite', () => {
        const before: FavouritesState = { items: [buildTeaser(1)] };

        expect(favouritesReducer(before, { type: 'remove', id: 99 })).toBe(before);
    });

    it('clears every favourite', () => {
        const state = favouritesReducer({ items: [buildTeaser(1), buildTeaser(2)] }, { type: 'clear' });

        expect(state.items).toEqual([]);
    });

    it('never mutates the previous state', () => {
        const before: FavouritesState = { items: [buildTeaser(1)] };
        const snapshot = structuredClone(before);

        favouritesReducer(before, { type: 'toggle', teaser: buildTeaser(2) });
        favouritesReducer(before, { type: 'remove', id: 1 });
        favouritesReducer(before, { type: 'clear' });

        expect(before).toEqual(snapshot);
    });
});
