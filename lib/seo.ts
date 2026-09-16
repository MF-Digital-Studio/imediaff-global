import type { Metadata } from "next"

export const SITE_URL = "https://www.imediaffglobal.com"
export const SITE_NAME = "iMediaff Global"
export const SITE_DESCRIPTION =
  "iMediaff Global connects brands and creators through influencer, affiliate, and digital marketing across MENA, Europe, Turkey, and Azerbaijan."

export function absoluteUrl(path = "/") {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`
  return `${SITE_URL}${normalizedPath}`
}

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website" },
    twitter: { card: "summary", title, description },
  }
}
