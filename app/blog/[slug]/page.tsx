import { BLOG_POSTS } from "@/lib/blog-data"
import BlogDetailClientPage from "./blog-detail-client-page"
import { notFound } from "next/navigation"
import { pageMetadata } from "@/lib/seo"

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = BLOG_POSTS.find((p) => p.slug === slug)
  if (!post) return { title: 'Post Not Found' }
  return pageMetadata({
    title: `${post.title} | Insights`,
    description: post.summary,
    path: `/blog/${post.slug}`,
  })
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = BLOG_POSTS.find((p) => p.slug === slug)
  
  if (!post) {
    notFound()
  }

  return <BlogDetailClientPage post={post} allPosts={BLOG_POSTS} />
}
