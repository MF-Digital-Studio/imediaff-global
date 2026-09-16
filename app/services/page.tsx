import ServicesClientPage from "./services-client-page"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Services | iMediaff Global",
  description:
    "We integrate strategy, creative production, performance media, and analytics under one roof for global-first brand expansion.",
  path: "/services",
})

export default function ServicesPage() {
  return <ServicesClientPage />
}
