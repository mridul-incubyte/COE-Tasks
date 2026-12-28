import { Suspense } from "react";
import PostDetail from "@/components/PostDetail";
import BlogPostSkeleton from "@/components/BlogSkeleton";

export default  function Page({ params }: { params: Promise<{ id: string }> }){

return(
  <>
    <Suspense fallback={<BlogPostSkeleton />}>
      <PostDetail paramsPromise={params} />
    </Suspense>
  </>
)
}