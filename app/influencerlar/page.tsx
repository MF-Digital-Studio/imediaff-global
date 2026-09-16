import InfluencerHeader from "@/components/influencers/influencer-header"
import InfluencerGrid from "@/components/influencers/influencer-grid"
import InfluencerCta from "@/components/influencers/influencer-cta"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Talent | imediaff Global",
  description:
    "A curated global creator roster built for premium campaigns and measurable brand growth.",
  path: "/influencerlar",
})

export default function InfluencerPage() {
  return (
    <>
      <InfluencerHeader />
      <InfluencerGrid />
      <InfluencerCta />
    </>
  )
}
