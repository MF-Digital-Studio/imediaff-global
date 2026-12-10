"use client"

import { useEffect, useState } from "react"
import Script from "next/script"
import { CONSENT_CHANGE_EVENT, readConsent } from "@/lib/consent"

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function removeGaCookies() {
  const labels = window.location.hostname.split(".")
  const domains = ["", ...labels.slice(0, -1).map((_, i) => `; domain=.${labels.slice(i).join(".")}`)]

  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim()
    if (name !== "_ga" && !name.startsWith("_ga_")) return
    domains.forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
    })
  })
}

// Loads GA4 only after the visitor allows analytics cookies. Nothing is requested from Google before that.
export default function GoogleAnalytics() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!GA_ID) return

    const applyConsent = () => {
      const { analytics, marketing } = readConsent()
      const ads = marketing ? "granted" : "denied"
      const state = {
        analytics_storage: analytics ? "granted" : "denied",
        ad_storage: ads,
        ad_user_data: ads,
        ad_personalization: ads,
      }

      ;(window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = !analytics

      if (window.gtag) {
        window.gtag("consent", "update", state)
      } else if (analytics) {
        window.dataLayer = window.dataLayer || []
        window.gtag = function gtag() {
          // gtag.js only accepts the arguments object, not an array.
          window.dataLayer!.push(arguments)
        }
        window.gtag("consent", "default", state)
        window.gtag("js", new Date())
        window.gtag("config", GA_ID)
        setEnabled(true)
      }

      if (!analytics) removeGaCookies()
    }

    applyConsent()
    window.addEventListener(CONSENT_CHANGE_EVENT, applyConsent)
    window.addEventListener("storage", applyConsent)
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, applyConsent)
      window.removeEventListener("storage", applyConsent)
    }
  }, [])

  if (!GA_ID || !enabled) return null

  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
}
