"use client"

import { CONSENT_OPEN_EVENT } from "@/lib/consent"

export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))} className={className}>
      Cookie Settings
    </button>
  )
}
