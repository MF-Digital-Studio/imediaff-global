const STATUS_KEY = "cookie-consent-global"
const PREFERENCES_KEY = "cookie-preferences-global"

export const CONSENT_CHANGE_EVENT = "cookie-consent-change"
export const CONSENT_OPEN_EVENT = "cookie-consent-open"

export type ConsentStatus = "accepted" | "rejected" | "custom"

export interface Consent {
  status: ConsentStatus | null
  analytics: boolean
  marketing: boolean
}

export function readConsent(): Consent {
  try {
    const status = localStorage.getItem(STATUS_KEY) as ConsentStatus | null
    const preferences = JSON.parse(localStorage.getItem(PREFERENCES_KEY) ?? "{}")
    return {
      status,
      analytics: status !== null && preferences.analytics === true,
      marketing: status !== null && preferences.marketing === true,
    }
  } catch {
    return { status: null, analytics: false, marketing: false }
  }
}

export function saveConsent(status: ConsentStatus, analytics: boolean, marketing: boolean) {
  localStorage.setItem(STATUS_KEY, status)
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ essential: true, analytics, marketing }))
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
}
