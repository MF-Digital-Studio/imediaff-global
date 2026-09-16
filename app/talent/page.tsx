import TalentClientPage from "./talent-client-page"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Talent | iMediaff Global",
  description: "Apply to join the global creator roster and scale with premium brand partnerships.",
  path: "/talent",
})

export default function TalentPage() {
  return <TalentClientPage />
}
