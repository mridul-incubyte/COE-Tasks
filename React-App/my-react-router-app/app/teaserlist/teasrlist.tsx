
export interface Tease {
    name: string;
    description: string;
    image: string;
    link: string;
}

export default function TeaseList({ teases }: { teases: Tease[] }) {
    return (
        <div className="tease-list">
            {teases.map((tease: Tease, index: number) => (
                <div key={index} className="tease-item">
                    <img src={tease.image} alt={tease.name} />
                    <h3>{tease.name}</h3>
                    <p>{tease.description}</p>
                    <a href={tease.link}>Read more</a>
                </div>
            ))}
        </div>
    );
}

