import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({ title: "Gulf Talent Program", description: "Join iMediaff Global's Gulf affiliate program for creators.", path: "/talent/gulf" })
export default function Layout({ children }: { children: React.ReactNode }) { return children }
