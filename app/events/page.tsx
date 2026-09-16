import EventsClientPage from "./events-client-page"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Events | iMediaff Global",
  description: "Explore iMediaff Global events, creator gatherings, brand activations, and regional campaign moments across MENA, Europe, Gulf, Turkey, and Azerbaijan.",
  path: "/events",
})

export default function EventsPage() {
  return <EventsClientPage />
}

