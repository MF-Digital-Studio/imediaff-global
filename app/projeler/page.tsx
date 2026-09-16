import ProjectsHeader from "@/components/projects/projects-header"
import HorizontalGallery from "@/components/projects/horizontal-gallery"
import ProjectsIndex from "@/components/projects/projects-index"
import ProjectsCta from "@/components/projects/projects-cta"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Case Studies | imediaff Global",
  description:
    "Selected global campaigns across fashion, beauty, automotive, and technology.",
  path: "/projeler",
})

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHeader />
      <HorizontalGallery />
      <ProjectsIndex />
      <ProjectsCta />
    </>
  )
}
