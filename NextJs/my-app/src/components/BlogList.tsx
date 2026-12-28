import Link from 'next/link';
export interface BlogPost{
    id:string,
    title: string,
    content: string
}
export default async function BlogList() {
  
  await new Promise((resolve) => setTimeout(resolve, 2000))
  const data = await fetch('https://api.vercel.app/blog')
  if (!data.ok) {
    return 'There was an error.'
  }
  const posts: BlogPost[] = await data.json()
  
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link></li>
      ))}
    </ul>
  )
}