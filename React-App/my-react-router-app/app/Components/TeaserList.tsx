import { useState } from 'react';
import TeaserCard, { type Teaser } from './TeaserCard';
import FavouritesPanel from './FavouritesPanel';

export interface TeaserListProps {
    teasers: Teaser[];
}

export default function TeaserList({ teasers }: TeaserListProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();
    const filteredTeasers = teasers.filter((teaser) =>
        teaser.title.toLowerCase().includes(normalizedSearchTerm),
    );

    return (
        <div className="teaser-list">
            <input
                type="search"
                aria-label="Search Teasers"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
            />
            {filteredTeasers.length > 0 ? (
                filteredTeasers.map((teaser) => (
                    <TeaserCard key={teaser.id} teaser={teaser} />
                ))
            ) : (
                <p>No Teasers found</p>
            )}
            <FavouritesPanel />
        </div>
    );
}
