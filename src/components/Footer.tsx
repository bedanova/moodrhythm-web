'use client'

import { useLang } from '@/contexts/LanguageContext'

export default function Footer() {
  const year = new Date().getFullYear()
  const { t } = useLang()
  const f = t.footer

  const productLinks = [
    { label: f.links.features, href: '#features' },
    { label: f.links.tracker, href: '#tracker' },
    { label: f.links.pregnancyMode, href: '#pregnancy' },
    { label: f.links.privacy, href: '#privacy' },
    { label: f.links.pricing, href: '#pricing' },
  ]

  const legalLinks = [
    { label: f.links.privacyPolicy, href: '#' },
    { label: f.links.terms, href: '#' },
    { label: f.links.gdpr, href: '#privacy' },
  ]

  return (
    <footer className="bg-[#1F2937] text-white">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full bg-[#8B3A54] flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="5" stroke="white" strokeWidth="1.5" />
                  <circle cx="8" cy="8" r="2" fill="white" />
                </svg>
              </div>
              <span className="font-semibold text-sm tracking-tight">MoodRhythm</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              {f.tagline}
            </p>
          </div>

          {/* Product links */}
          <div>
            <p className="text-xs font-medium text-white/40 uppercase tracking-widest mb-4">{f.product}</p>
            <ul className="flex flex-col gap-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <p className="text-xs font-medium text-white/40 uppercase tracking-widest mb-4">{f.legal}</p>
            <ul className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="text-xs font-medium text-white/40 uppercase tracking-widest mb-3">{f.contact}</p>
              <a
                href="mailto:hello@moodrhythm.app"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                hello@moodrhythm.app
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/30">
            © {year} MoodRhythm. {f.copyright}
          </p>
          <p className="text-xs text-white/30">
            {f.hostedNote}
          </p>
        </div>
      </div>
    </footer>
  )
}
