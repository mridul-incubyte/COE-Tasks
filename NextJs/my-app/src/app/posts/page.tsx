import Link from 'next/link';
import { Suspense } from 'react';
import BlogList from '@/components/BlogList'
import BlogListSkeleton from '@/components/BlogSkeleton'


export default function Page(){
  return(
    <>
    <h1>Posts</h1>
    <p>List of Posts displayed below</p>
    <Suspense fallback={<BlogListSkeleton />}>
          <BlogList />
        </Suspense>
    </>

  )
}