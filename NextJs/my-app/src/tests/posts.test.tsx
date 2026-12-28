import { vi, test, expect } from "vitest";
import { render, screen } from '@testing-library/react';
import Page from '@/app/posts/page';
import BlogList from '@/components/BlogList';



test('When Posts Page is called, it should render level 1 Heading & paragraph', ()=>{

    render(<Page />);
    expect(screen.getByRole('heading',{level:1, name:'Posts'})).toBeDefined();
    expect(screen.getByRole('paragraph'))
});

test('Posts shows loading page until the posts load',()=>{

    render(<Page/>);
    expect(screen.getByText('Loading....')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
})

test('Posts show list data when the api call is success', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok:true,
        json: async () => [
            { id: '1', title: 'First Post' },
            { id: '2', title: 'Second Post' },
        ],
    }));

   
    const listPromise = BlogList();
    await vi.advanceTimersByTimeAsync(2000); 
    render(await listPromise);

    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('First Post')).toBeInTheDocument();
    expect(screen.queryByText('Loading....')).not.toBeInTheDocument();

    vi.useRealTimers();
    vi.unstubAllGlobals();
})


test('Posts show an error message when the api call fails', async () => {    
    vi.useFakeTimers();    
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({        
    ok: false,        
    json: async () => { 
        throw new Error('json should not be read on error'); 
    },    }));    
    const listPromise = BlogList(); 
    await vi.advanceTimersByTimeAsync(2000);    
    render(<>{await listPromise}</>);    
    expect(screen.getByText('There was an error.')).toBeInTheDocument();    
    expect(screen.queryByRole('list')).not.toBeInTheDocument();    
    vi.useRealTimers();    vi.unstubAllGlobals();})