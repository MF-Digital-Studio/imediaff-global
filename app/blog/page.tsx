import BlogClientPage from "./blog-client-page"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Blog | Influencer Marketing Insights | iMediaff Global",
  description: "Editorial intelligence from iMediaff Global. In-depth analysis on influencer ROI, MENA creator economy, performance creative, and social commerce strategy for enterprise brands.",
  path: "/blog",
})

export default function BlogPage() {
  return <BlogClientPage />
}
