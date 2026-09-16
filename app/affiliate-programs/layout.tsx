import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Affiliate Programs | iMediaff Global",
  description: "Explore iMediaff Global's managed affiliate programs for creators and brands across MENA, Europe, Turkey, and Azerbaijan.",
  path: "/affiliate-programs",
})

export default function AffiliateProgramsLayout({ children }: { children: React.ReactNode }) {
  return children
}
