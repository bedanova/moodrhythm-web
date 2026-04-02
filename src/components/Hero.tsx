'use client'

import { useLang } from '@/contexts/LanguageContext'
import PhoneMockup from './PhoneMockup'

export default function Hero() {
  const { t } = useLang()

  return (
    <section className="min-h-screen flex items-center pt-20 pb-12 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left — copy */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Launch announcement */}
            <div className="inline-flex items-center gap-2 bg-[#1F2937] text-white text-xs font-medium px-4 py-1.5 rounded-full mb-3">
              <span className="relative flex w-2 h-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5BFC9] opacity-75" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-[#F5BFC9]" />
              </span>
              {t.hero.launchBadge}
            </div>

            {/* Badge */}
            <div className="flex items-center gap-2 bg-[#F0E0E6] text-[#8B3A54] text-xs font-medium px-3 py-1.5 rounded-full mb-5 w-fit mx-auto lg:mx-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B3A54] shrink-0" />
              {t.hero.badge}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-semibold text-[#1F2937] leading-[1.15] tracking-tight mb-4">
              {t.hero.headline}{' '}
              <span className="text-[#8B3A54]">{t.hero.headlineAccent}</span>
            </h1>

            <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed mb-7 max-w-md mx-auto lg:mx-0">
              {t.hero.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3">
              <a
                href="#pricing"
                className="bg-[#8B3A54] text-white font-medium px-6 py-3.5 rounded-full text-sm text-center hover:bg-[#6E2D41] transition-colors shadow-sm"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#features"
                className="bg-[#F9FAFB] text-[#1F2937] font-medium px-6 py-3.5 rounded-full text-sm text-center hover:bg-[#F0E0E6] hover:text-[#8B3A54] transition-colors border border-gray-100"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-5 gap-y-2 mt-7">
              {t.hero.trust.map((label) => (
                <div key={label} className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1.5C4 1.5 1.5 4 1.5 7S4 12.5 7 12.5 12.5 10 12.5 7 10 1.5 7 1.5z" stroke="#1D9E75" strokeWidth="1.2" />
                    <path d="M4.5 7l2 2 3-3" stroke="#1D9E75" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right — phone mockups */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="flex sm:hidden">
              <PhoneMockup variant="dashboard" size="sm" />
            </div>
            <div className="hidden sm:flex items-end gap-4">
              <PhoneMockup variant="dashboard" className="-mb-4" />
              <PhoneMockup variant="symptoms" className="-mt-8 scale-95" />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
