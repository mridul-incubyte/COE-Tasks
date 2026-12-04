import { useState, useRef,useEffect } from 'react';

interface Post{
    userId: number;
    id: number;
    title: string;
    body: string;
}


export default function PageList() {

    const pageRef=useRef(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then((data: Post[]) => {
               
                pageRef.current.innerHTML = data.map(post => `
                    <div class="page-item">
                        <h2>${post.title}</h2>
                        <p>${post.body}</p>
                    </div>
                `).join('');
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            });
    },[]);

    return (
        <div ref={pageRef} className="page-list">
           
        </div>
    );
}