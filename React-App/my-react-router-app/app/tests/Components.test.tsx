import {render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import {describe, expect, it} from 'vitest';
import TeaserList from '../Components/TeaserList';

describe('TeaserList Component',()=>{
    
    it('returns No Teasers found when the teaserlist is empty.',()=>{
        render(<TeaserList/>);
        const result = screen.getByText(/No Teasers found/);
        expect(result).toBeInTheDocument();
    });

    it('renders the Teaser Cards when the teaserList is passed',()=>{

        render(<TeaserList/>)
        const result= screen.getAllByTestId('mock-teaser-card');
        expect(result).toHaveLength(2);
        expect(result[0]).toHaveTextContent('Teaser 1');
        expect(result[1]).toHaveTextContent('Teaser2');
    }
    );

});