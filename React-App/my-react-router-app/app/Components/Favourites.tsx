import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { type Teaser } from './TeaserCard';

export interface FavouritesState {
    items: Teaser[];
}

export type FavouritesAction =
    | { type: 'toggle'; teaser: Teaser }
    | { type: 'remove'; id: Teaser['id'] }
    | { type: 'clear' };

export function favouritesReducer(state: FavouritesState, action: FavouritesAction): FavouritesState {
    switch (action.type) {
        case 'toggle': {
            const isFavourite = state.items.some((item) => item.id === action.teaser.id);
            return isFavourite
                ? { items: state.items.filter((item) => item.id !== action.teaser.id) }
                : { items: [...state.items, action.teaser] };
        }
        case 'remove':
            return state.items.some((item) => item.id === action.id)
                ? { items: state.items.filter((item) => item.id !== action.id) }
                : state;
        case 'clear':
            return { items: [] };
    }
}

interface FavouritesContextValue {
    favourites: Teaser[];
    isFavourite: (id: Teaser['id']) => boolean;
    toggleFavourite: (teaser: Teaser) => void;
    removeFavourite: (id: Teaser['id']) => void;
    clearFavourites: () => void;
}

const FavouritesContext = createContext<FavouritesContextValue | null>(null);

export function FavouritesProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(favouritesReducer, { items: [] });

    const value = useMemo<FavouritesContextValue>(
        () => ({
            favourites: state.items,
            isFavourite: (id) => state.items.some((item) => item.id === id),
            toggleFavourite: (teaser) => dispatch({ type: 'toggle', teaser }),
            removeFavourite: (id) => dispatch({ type: 'remove', id }),
            clearFavourites: () => dispatch({ type: 'clear' }),
        }),
        [state.items],
    );

    return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

export function useFavourites(): FavouritesContextValue {
    const context = useContext(FavouritesContext);
    if (!context) {
        throw new Error('useFavourites must be used within a FavouritesProvider');
    }
    return context;
}
