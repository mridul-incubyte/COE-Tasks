import { useState } from 'react';

export interface Teaser {
    id: number;
    title: string;
    image: string;
    shortDescription: string;
    description: string;
}

export interface TeaserCardProps {
    teaser: Teaser;
}

export default function TeaserCard({ teaser }: TeaserCardProps) {
    const [liked, setLiked] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    return (
        <article className="teaser-card">
            <h2>{teaser.title}</h2>
            <img src={teaser.image} alt={teaser.title} />
            <button
                type="button"
                aria-pressed={liked}
                onClick={() => setLiked((prev) => !prev)}
            >
                {liked ? 'Unlike' : 'Like'}
            </button>
            <p>{teaser.shortDescription}</p>
            <button
                type="button"
                aria-expanded={showDetails}
                onClick={() => setShowDetails((prev) => !prev)}
            >
                {showDetails ? 'Hide Details' : 'Show Details'}
            </button>
            {showDetails && <p>{teaser.description}</p>}
        </article>
    );
}
