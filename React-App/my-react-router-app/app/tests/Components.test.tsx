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
});