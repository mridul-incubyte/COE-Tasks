import TeaserCard, { type Teaser } from './TeaserCard';

export interface TeaserListProps {
    teasers: Teaser[];
}

export default function TeaserList({ teasers }: TeaserListProps) {
    return (
        <div className="teaser-list">
            {teasers.length > 0 ? (
                teasers.map((teaser) => (
                    <TeaserCard key={teaser.id} teaser={teaser} />
                ))
            ) : (
                <p>No Teasers found</p>
            )}
        </div>
    );
}
