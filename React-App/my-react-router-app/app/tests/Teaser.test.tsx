import {cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import {afterEach, describe, expect, it} from 'vitest'; 
import TeaserList, { TeaserCard,type CardItem, } from '../teaserlist/Teaserlist';
import { type ReactNode } from 'react';

afterEach(cleanup);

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

describe('TeaserList Component',()=>{

    it('returns No Teasers found when the teaserlist is empty.',()=>{
        render(<TeaserList teasers={[]}/>);
        expect(screen.getByText('No Teasers Found'));
    });

    it('renders the Teaser Cards when the teaserList is passed',()=>{

         render(<TeaserList teasers={TeaseListData}/>);
         const allTeasers= screen.getAllByRole('article');
         expect(allTeasers.length).toBe(TeaseListData.length);
         
         allTeasers.forEach((teaser,index)=>{
            const heading= within(teaser).getByRole('heading',{level:1});
            expect(heading).toHaveTextContent(TeaseListData[index].name);
         });
    }
    );
});

describe('TeaserCard Component', () => {

    it('shows the teaser title, image and short description', () => {
        render(<TeaserCard cardItem={TeaseListData[0]} />);
        const heading= screen.getByRole('heading',{level:1});
        expect(heading).toHaveTextContent(TeaseListData[0].name);
        expect(screen.getByRole('img')).toHaveAttribute('src', TeaseListData[0].image);
        expect(screen.getByText(TeaseListData[0].shortdescription)).toBeInTheDocument();
    });

    it('shows and hides the full description when the user toggles details', () => {
       render(<TeaserCard cardItem={TeaseListData[0]} />);
        expect(screen.queryByText(TeaseListData[0].description)).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Show Details' }));
        expect(screen.getByText(TeaseListData[0].description)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Hide Details' }));
        expect(screen.queryByText(TeaseListData[0].description)).not.toBeInTheDocument();
    });

    it('likes and unlikes the teaser when the user clicks the like button', () => {
        render(<TeaserCard cardItem={TeaseListData[0]} />);

        fireEvent.click(screen.getByRole('button', { name: 'Like' }));
        expect(screen.getByRole('button', { name: 'Unlike' })).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Unlike' }));
        expect(screen.getByRole('button', { name: 'Like' })).toBeInTheDocument();
    });
});

describe('TeaserList Search',()=>{

    it('renders all teasers initially and displays a search input',()=>{
        render(<TeaserList teasers={TeaseListData}/>);

        expect(screen.getByRole('searchbox', { name: 'Search Teasers' })).toBeInTheDocument();
        const allTeasers= screen.getAllByRole('article');
        expect(allTeasers.length).toBe(TeaseListData.length);
        allTeasers.forEach((teaser,index)=>{
            const heading= within(teaser).getByRole('heading',{level:1});
            expect(heading).toHaveTextContent(TeaseListData[index].name);

        });
    });

    it('filters the list as the user types',()=>{
        render(<TeaserList teasers={TeaseListData}/>);

        const searchInput = screen.getByRole('searchbox', { name: 'Search Teasers'});
        fireEvent.change(searchInput, { target: { value: 'Tease 1' } });

    const allTeasers= screen.getAllByRole('article');
    expect(allTeasers.length).toBe(1);
        allTeasers.forEach((teaser,index)=>{
            const heading= within(teaser).getByRole('heading',{level:1});
            expect(heading).toHaveTextContent('Tease 1');
    });
    });

    it('shows an empty state message when no teasers match',  () => {
    render(<TeaserList teasers={TeaseListData}/>);

    const searchInput = screen.getByRole('searchbox', { name: 'Search Teasers'});
        fireEvent.change(searchInput, { target: { value: 'React' } });
        expect(screen.getByText('No Teasers Found'));
  });
});