import { useState } from "react";
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai'; 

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

function TeaserCard({cardItem}:CardItemProps){

    const [liked, setLiked] = useState(false);
    function handleLike(){
        setLiked(!liked);
    }
    const [ displayDescription, setDisplayDescription] = useState(false);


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
                        <p>{cardItem.shortdescription}</p>
                    </div>
                    <button className="tease-link" 
                    onClick={() => setDisplayDescription(!displayDescription)}>
                        {displayDescription ? "Hide Details" : "Show Details"}
                    </button>
                    {displayDescription&&(
                        <div className="tease-description">
                            <p>{cardItem.description}</p>
                        </div>
                    )}
                </article>
    );
}



export default function TeaseList() {

    const TeaseListData: CardItem[] = [
    {key:"tease-1", name:"Tease 1", 
        shortdescription: "This is the first tease.", 
        image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/1", 
        description:"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum."},
    {key:"tease-2", name:"Tease 2", 
        shortdescription: "This is the second tease.", 
        image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/2", 
        description:"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like)."},
    {key:"tease-3", name:"Tease 3", 
        shortdescription: "This is the third tease.", image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/3", 
        description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc."},
    {key:"tease-4", name:"Tease 4", 
        shortdescription: "This is the fourth tease.", image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/4", 
        description:"On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue; and equal blame belongs to those who fail in their duty through weakness of will, which is the same as saying through shrinking from toil and pain. These cases are perfectly simple and easy to distinguish."},
    {key:"tease-5", name:"Tease 5", 
        shortdescription: "This is the fifth tease.", image: "https://react.dev/images/docs/scientists/ZF6s192.jpg", link: "/tease/5", 
        description:"Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of  (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum."},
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

