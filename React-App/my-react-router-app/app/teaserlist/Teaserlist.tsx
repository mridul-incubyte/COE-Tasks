import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai'; 
import { useLocalStorage, useToggle } from "../hooks/Hooks";
import { useState } from 'react';

export interface CardItem {
    key: string;
    name: string;
    shortdescription: string;
    description: string;
    image: string;
    link: string;
}

interface CardItemProps{
    cardItem: CardItem;
}
interface TeaserListProps{
    teasers: CardItem[];
}
export function TeaserCard({cardItem}:CardItemProps){

    const [liked, setLiked] = useLocalStorage(`liked-${cardItem.key}`, false);
    function handleLike(){
        setLiked(prev => !prev);
    }
   
    const [value, toggleValue] = useToggle(false);

    return(
        <article className="tease-item" >
                    <h1>{cardItem.name}</h1>
                    <div className="tease-media">
                        <img className="tease-image" src={cardItem?.image} alt={cardItem?.name} />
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
                        <p>{cardItem?.shortdescription}</p>
                    </div>
                    <button className="tease-link" 
                    onClick={toggleValue}>
                        {value ? "Hide Details" : "Show Details"}
                    </button>
                    {value&&(
                        <div className="tease-description">
                            <p>{cardItem?.description}</p>
                        </div>
                    )}
                </article>
    );
}

export default function TeaserList(teasersProps: TeaserListProps) {
    const [query,setQuery]= useState('');
    const teasers= teasersProps.teasers;
    
    const filteredTeasers = teasers.filter((teaser) =>
    teaser.name.toLowerCase().includes(query.toLowerCase())
  );
    
    return (
        <><label htmlFor="teaser-search">Search Teasers</label>
             <input
                id="teaser-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by title"
      />
        <div className="tease-list">
             
            {filteredTeasers.length? filteredTeasers?.map((item) => (
                <TeaserCard 
                key={item.key}
                cardItem={item}/>
                )):("No Teasers Found")
                
                }
        </div>
        </>
    );
}

