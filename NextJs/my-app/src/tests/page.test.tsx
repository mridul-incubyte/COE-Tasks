import { vitest, test, expect } from "vitest";
import { render, screen } from '@testing-library/react';
import Page from '@/app/page';


test('When Page is called, it should render level 1 Heading', ()=>{

    render(<Page />);
    expect(screen.getByRole('heading',{level:1, name:'Home'})).toBeDefined();
});