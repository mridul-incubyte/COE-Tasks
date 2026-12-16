import { useId } from 'react';
import { useFavourites } from './Favourites';

export default function FavouritesPanel() {
    const { favourites, removeFavourite, clearFavourites } = useFavourites();
    const headingId = useId();

    return (
        <section className="favourites-panel" aria-labelledby={headingId}>
            <h2 id={headingId}>Favourites ({favourites.length})</h2>
            {favourites.length === 0 ? (
                <p>No favourites yet</p>
            ) : (
                <>
                    <ul>
                        {favourites.map((teaser) => (
                            <li key={teaser.id}>
                                <span>{teaser.title}</span>
                                <button
                                    type="button"
                                    aria-label={`Remove ${teaser.title} from favourites`}
                                    onClick={() => removeFavourite(teaser.id)}
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                    <button type="button" onClick={clearFavourites}>
                        Clear favourites
                    </button>
                </>
            )}
        </section>
    );
}
