import ContactHero from "@/components/contact/contact-hero"
import ContactForm from "@/components/contact/contact-form"
import ContactFooterInfo from "@/components/contact/contact-footer-info"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Contact | iMediaff Global",
  description:
    "Request a proposal, share your brief, or discuss a partnership with our global team.",
  path: "/iletisim",
})

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactFooterInfo />
    </>
  )
}
