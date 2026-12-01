import { useState } from "react";
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai'; 

export interface CardItem {
    key: string;
    name: string;
    description: string;
    image: string;
    link: string;
}

interface CardItemProps{
    cardItem: CardItem;
}

function TeaserCard({cardItem}:CardItemProps){

    const [liked, setLiked] = useState(false);

    function handleLike(){
        setLiked(!liked);
    }

    return(
        <article className="tease-item">
                    <h1>{cardItem.name}</h1>
                    <div className="tease-media">
                        <img className="tease-image" src={cardItem.image} alt={cardItem.name} />
                        <button
                            className="tease-button"
                            onClick={handleLike}
                            style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '2rem', // Adjust size of the icon
        outline: 'none',
        transition: 'transform 0.1s ease'
      }}
      onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.8)'}
      onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
      aria-label={liked ? "Unlike" : "Like"}
                        >
                           {liked ? (
        <AiFillHeart color="red" />
      ) : (
        <AiOutlineHeart color="black" />
      )}
                        </button>
                    </div>
                    <div className="tease-content">
                        <p>{cardItem.description}</p>
                    </div>
                </article>
    );
}



export default function TeaseList() {

    const TeaseListData: CardItem[] = [
    {key:"tease-1", name:"Tease 1", description: "This is the first tease.", image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/1"},
    {key:"tease-2", name:"Tease 2", description: "This is the second tease.", image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/2"},
    {key:"tease-3", name:"Tease 3", description: "This is the third tease.", image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/3"},
    {key:"tease-4", name:"Tease 4", description: "This is the fourth tease.", image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/4"},
    {key:"tease-5", name:"Tease 5", description: "This is the fifth tease.", image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/5"},
]
const [liked, setLiked] = useState(false);

    return (
        <div className="tease-list">
            {TeaseListData.map((item) => (

                <TeaserCard 
                key={item.key}
                cardItem={item}/>
                ))}
        </div>
    );
}

