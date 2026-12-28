import { BlogPost } from "./BlogList"
export default async function PostDetail({ paramsPromise }: { paramsPromise: Promise<{ id: string }> }) {
  const { id } = await paramsPromise;
  console.log('log data',id);
   const data = await fetch(`https://api.vercel.app/blog/${id}`)
    console.log('log data',JSON.stringify(data));
    const post: BlogPost = await data.json()
  return (
    <div>
      <h1> Detail Post </h1>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  )
}