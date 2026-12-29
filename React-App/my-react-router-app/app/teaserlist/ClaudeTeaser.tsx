import { useState } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import type { CardItem } from "./Teaserlist";

interface TeaserProps {
    item: CardItem;
}

export function Teaser({ item }: TeaserProps) {
    const [liked, setLiked] = useState(false);
    const [showDescription, setShowDescription] = useState(false);

    return (
        <article className="tease-item">
            <h2>{item.name}</h2>
            <div className="tease-media">
                <img className="tease-image" src={item.image} alt={item.name} />
                <button
                    type="button"
                    className="tease-button"
                    onClick={() => setLiked((prev) => !prev)}
                    aria-label={liked ? "Unlike" : "Like"}
                    aria-pressed={liked}
                >
                    {liked ? <AiFillHeart color="red" /> : <AiOutlineHeart color="black" />}
                </button>
            </div>
            <div className="tease-content">
                <p>{item.shortdescription}</p>
            </div>
            <button
                type="button"
                className="tease-link"
                onClick={() => setShowDescription((prev) => !prev)}
                aria-expanded={showDescription}
            >
                {showDescription ? "Hide Details" : "Show Details"}
            </button>
            {showDescription && (
                <div className="tease-description">
                    <p>{item.description}</p>
                </div>
            )}
        </article>
    );
}

interface TeaserListProps {
    items: CardItem[];
    emptyMessage?: string;
}

export default function TeaserList({
    items,
    emptyMessage = "No teasers to show.",
}: TeaserListProps) {
    if (items.length === 0) {
        return (
            <p className="tease-empty" role="status">
                {emptyMessage}
            </p>
        );
    }

    return (
        <div className="tease-list">
            {items.map((item) => (
                <Teaser key={item.key} item={item} />
            ))}
        </div>
    );
}
