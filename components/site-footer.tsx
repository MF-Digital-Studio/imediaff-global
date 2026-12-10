import Link from "next/link"
import Image from "next/image"
import CookieSettingsButton from "@/components/cookie-settings-button"

const FOOTER_LINKS = {
  Explore: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Brands", href: "/brands" },
    { label: "Affiliate Programs", href: "/affiliate-programs" },
    { label: "Talent", href: "/talent" },
    { label: "Events", href: "/events" },
    { label: "Blog", href: "/blog" },
  ],
  Capabilities: [
    { label: "Creator Strategy", href: "/services" },
    { label: "Campaign Management", href: "/services" },
    { label: "Paid Media", href: "/services" },
    { label: "Influencer Partnerships", href: "/services" },
  ],
  Contact: [
    { label: "info@imediaff.com", href: "mailto:info@imediaff.com" },
    { label: "+971 50 863 8598", href: "tel:+971508638598" },
    { label: "Dubai, UAE", href: "/contact" },
    { label: "Request Proposal", href: "/contact" },
  ],
  Offices: [
    {
      label: "Istanbul HQ: Fikirtepe Mah. Hizirbey Cad. Fortis Sinanli Yeni Kadikoy, Kadikoy/Istanbul",
      href: "/contact",
      isAddress: true
    },
    {
      label: "Dubai Office: Sheikh Mohammed Bin Rashid Boulevard, Downtown Dubai Foundry",
      href: "/contact",
      isAddress: true
    }
  ],
}

const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/imediaff/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/imediaff-global" },
]

export default function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-3">
          <Link href="/" className="font-display text-lg font-semibold tracking-tight text-white">iMediaff<span className="text-[#2563EB]">.</span></Link>
          <p className="mt-4 max-w-sm text-sm text-white/60 leading-relaxed font-sans">A 360° digital agency connecting ambitious brands and world-class creators across Dubai and the MENA region.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 text-xs font-mono tracking-widest text-white/60 hover:border-white hover:text-white transition-colors">{s.label}<span aria-hidden>↗</span></a>
            ))}
          </div>
          <div className="mt-8">
            <Image 
              src="/iab_logo.svg" 
              alt="IAB Member" 
              width={100}
              height={40}
              className="h-10 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity" 
            />
          </div>
        </div>

        {Object.entries(FOOTER_LINKS).map(([heading, items]) => (
          <div key={heading} className={heading === "Offices" ? "md:col-span-3" : "md:col-span-2"}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white font-bold">/ {heading}</p>
            <ul className="mt-6 flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`text-sm text-white/60 hover:text-white transition-colors ${item.isAddress ? "font-mono text-xs leading-loose" : "font-sans"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">© {new Date().getFullYear()} iMediaff Global. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/kvkk" className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">KVKK</Link>
            <Link href="/kvkk" className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">Privacy Policy</Link>
            <CookieSettingsButton className="cursor-pointer font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors" />
            <a href="https://www.mfdigitalstudio.com" target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">Designed by MF Digital Studio</a>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">Dubai / Riyadh / London / Istanbul</p>
        </div>
      </div>
    </footer>
  )
}
