import type { Metadata } from "next"
import { Instrument_Sans, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import SiteNav from "@/components/site-nav"
import SiteFooter from "@/components/site-footer"
import LenisProvider from "@/components/providers/LenisProvider"
import CookieConsent from "@/components/cookie-consent"
import GoogleAnalytics from "@/components/google-analytics"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo"

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "iMediaff Global | Influencer & Affiliate Marketing Agency",
    template: "%s | iMediaff Global",
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png?v=2", type: "image/png" },
    ],
  },
  openGraph: {
    title: "iMediaff Global | Influencer & Affiliate Marketing Agency",
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    type: "website",
  },
}

export const viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${geistMono.variable} bg-background dark`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground overflow-x-hidden grain" suppressHydrationWarning>
        <LenisProvider>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
            { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, alternateName: "iMediaff", url: `${SITE_URL}/` },
            { "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/`, logo: `${SITE_URL}/logos/imediaff-global-logo.png`, sameAs: ["https://www.instagram.com/imediaff/", "https://www.linkedin.com/company/imediaff-global"] },
          ]) }} />
          <SiteNav />
          <main>{children}</main>
          <SiteFooter />
          <CookieConsent />
          <GoogleAnalytics />
          {process.env.NODE_ENV === "production" && <Analytics />}
        </LenisProvider>
      </body>
    </html>
  )
}
