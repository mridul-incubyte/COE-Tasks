import {cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import {afterEach, describe, expect, it, vi} from 'vitest';
import TeaserList from '../Components/TeaserList';
import { type Teaser } from '../Components/TeaserCard';

vi.mock('../Components/TeaserCard',()=>({
    default: function DummyTeaserCard({teaser}:{teaser:Teaser}){
        return <div data-testid="mock-teaser-card">{teaser.title}</div>
    }
}));

describe('TeaserList Component',()=>{
    
    it('returns No Teasers found when the teaserlist is empty.',()=>{
        render(<TeaserList teasers={[]}/>);
        const result = screen.getByText(/No Teasers found/);
        expect(result).toBeInTheDocument();
    });
  
    it('renders the Teaser Cards when the teaserList is passed',()=>{

        const teasers: Teaser[] = [
            { id: 1, title: 'Teaser 1' },
            { id: 2, title: 'Teaser 2' },
        ];
        render(<TeaserList teasers={teasers}/>);
        const result= screen.getAllByTestId('mock-teaser-card');
        expect(result).toHaveLength(2);
        expect(result[0]).toHaveTextContent('Teaser 1');
        expect(result[1]).toHaveTextContent('Teaser 2');
    }
    );

});