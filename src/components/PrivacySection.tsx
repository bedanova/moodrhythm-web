'use client'

import { type ReactNode } from 'react'
import { useLang } from '@/contexts/LanguageContext'

const icons: ReactNode[] = [
  <svg key="eu" width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M11 2L4 5v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V5l-7-3z" stroke="#8B3A54" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M8 11l2 2 4-4" stroke="#8B3A54" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="noads" width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="8" stroke="#8B3A54" strokeWidth="1.5" />
    <path d="M8 11l2 2 4-4" stroke="#8B3A54" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 4l2-2M7 4L5 2" stroke="#8B3A54" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
  <svg key="encrypted" width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="4" y="8" width="14" height="11" rx="2" stroke="#8B3A54" strokeWidth="1.5" />
    <path d="M8 8V6a3 3 0 116 0v2" stroke="#8B3A54" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="11" cy="13.5" r="1.5" fill="#8B3A54" />
  </svg>,
  <svg key="export" width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M11 3v4M11 15v4M3 11h4M15 11h4" stroke="#8B3A54" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="11" cy="11" r="3" stroke="#8B3A54" strokeWidth="1.5" />
  </svg>,
]

export default function PrivacySection() {
  const { t } = useLang()

  return (
    <section id="privacy" className="section-padding bg-[#F9FAFB]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-medium text-[#8B3A54] uppercase tracking-widest mb-3">
            {t.privacy.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1F2937] tracking-tight">
            {t.privacy.headline}
          </h2>
          <p className="text-[#6B7280] mt-3 max-w-md mx-auto text-sm leading-relaxed">
            {t.privacy.subheadline}
          </p>
        </div>

        {/* Claims grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {t.privacy.claims.map((c, i) => (
            <div
              key={c.title}
              className="flex gap-5 bg-[#F9FAFB] rounded-2xl p-6 border border-gray-100"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F0E0E6] flex items-center justify-center shrink-0 mt-0.5">
                {icons[i]}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1F2937] mb-1.5">{c.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{c.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-xs text-[#6B7280] mt-8">
          {t.privacy.contact}{' '}
          <a href="mailto:hello@moodrhythm.app" className="text-[#8B3A54] hover:underline">
            hello@moodrhythm.app
          </a>
          {' '}· {t.privacy.privacyPolicy}
        </p>
      </div>
    </section>
  )
}
