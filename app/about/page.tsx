import AboutClientPage from "./about-client-page"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "About iMediaff Global",
  description:
    "A legacy of global influence — imediaff operates with 10,000+ verified influencers and 150+ brand partners across Dubai, MENA, and beyond. Learn our story.",
  path: "/about",
})

export default function AboutPage() {
  return <AboutClientPage />
}
