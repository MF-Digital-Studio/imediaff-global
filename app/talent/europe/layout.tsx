import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({ title: "Europe Talent Program", description: "Join iMediaff Global's Europe affiliate program for creators.", path: "/talent/europe" })
export default function Layout({ children }: { children: React.ReactNode }) { return children }
