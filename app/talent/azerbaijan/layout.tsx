import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({ title: "Azerbaijan Talent Program", description: "Join iMediaff Global's Azerbaijan affiliate program for creators.", path: "/talent/azerbaijan" })
export default function Layout({ children }: { children: React.ReactNode }) { return children }
