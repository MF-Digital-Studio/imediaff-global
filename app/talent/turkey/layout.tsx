import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({ title: "Turkey Talent Program", description: "Join iMediaff Global's Turkey affiliate program for creators.", path: "/talent/turkey" })
export default function Layout({ children }: { children: React.ReactNode }) { return children }
