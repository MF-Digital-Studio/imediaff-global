import BrandsClientPage from "./brands-client-page"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Brands | iMediaff Global",
  description: "International inquiries and proposal intake for global and MENA-focused brand partnerships.",
  path: "/brands",
})

export default function BrandsPage() {
  return <BrandsClientPage />
}
