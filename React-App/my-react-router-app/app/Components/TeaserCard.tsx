export interface Teaser {
    id: number;
    title: string;
}

export interface TeaserCardProps {
    teaser: Teaser;
}

export default function TeaserCard({ teaser }: TeaserCardProps) {
    return (
        <div className="teaser-card">
            <h3>{teaser.title}</h3>
        </div>
    );
}