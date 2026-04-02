'use client'

import { useLang } from '@/contexts/LanguageContext'

export default function PricingSection() {
  const { t } = useLang()
  const p = t.pricing

  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-xs font-medium text-[#8B3A54] uppercase tracking-widest mb-3">
            {p.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1F2937] tracking-tight">
            {p.headline}
          </h2>
          <p className="text-[#6B7280] mt-3 text-sm">
            {p.subheadline}
          </p>
        </div>

        {/* Free trial banner */}
        <div className="flex items-center justify-center gap-3 bg-[#1F2937] text-white rounded-2xl px-6 py-4 mb-8">
          <div className="w-8 h-8 rounded-full bg-[#8B3A54] flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2v4l2.5 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1.5"/>
            </svg>
          </div>
          <p className="text-sm font-medium">
            {p.trialBannerPrefix}{' '}
            <span className="text-[#F5BFC9] font-semibold">{p.trialDays}</span>
            {' '}{p.trialBannerSuffix}
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Free */}
          <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm flex flex-col">
            <div className="mb-6">
              <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wider mb-2">{p.freePlanName}</p>
              <div className="flex items-end gap-1">
                <span className="text-4xl font-semibold text-[#1F2937]">€0</span>
                <span className="text-sm text-[#6B7280] mb-1.5">{p.freePeriod}</span>
              </div>
            </div>

            <ul className="flex flex-col gap-3 flex-1 mb-6">
              {p.freeFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-[#6B7280]">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                    <path d="M2.5 7l3 3 6-6" stroke="#1D9E75" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="block text-center text-sm font-medium text-[#8B3A54] bg-[#F0E0E6] px-5 py-3 rounded-full hover:bg-[#8B3A54] hover:text-white transition-colors"
            >
              {p.freeCta}
            </a>
          </div>

          {/* Premium Monthly */}
          <div className="bg-[#8B3A54] rounded-2xl p-7 shadow-lg relative flex flex-col">
            <div className="mb-6">
              <p className="text-xs font-medium text-[#F5BFC9] uppercase tracking-wider mb-2">{p.premiumPlanName}</p>
              <div className="flex items-end gap-1">
                <span className="text-4xl font-semibold text-white">€4</span>
                <span className="text-sm text-[#F5BFC9] mb-1.5">{p.premiumPeriod}</span>
              </div>
              <p className="text-xs text-white/60 mt-1">{p.premiumTrial}</p>
            </div>

            <ul className="flex flex-col gap-3 flex-1 mb-6">
              {p.premiumFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-white/90">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                    <path d="M2.5 7l3 3 6-6" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="block text-center text-sm font-medium text-[#8B3A54] bg-white px-5 py-3 rounded-full hover:bg-[#F0E0E6] transition-colors"
            >
              {p.premiumCta}
            </a>
          </div>

          {/* Premium Yearly */}
          <div className="bg-white rounded-2xl p-7 border-2 border-[#8B3A54] shadow-sm relative sm:col-span-2 lg:col-span-1 mt-4 sm:mt-6 lg:mt-0 flex flex-col">
            {/* Recommended badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#8B3A54] text-white text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap">
              {p.yearlyBadge}
            </div>

            <div className="mb-6">
              <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wider mb-2">{p.yearlyPlanName}</p>
              <div className="flex items-end gap-1">
                <span className="text-4xl font-semibold text-[#1F2937]">€40</span>
                <span className="text-sm text-[#6B7280] mb-1.5">{p.yearlyPeriod}</span>
              </div>
              <p className="text-xs text-[#1D9E75] font-medium mt-1">
                {p.yearlySavings}
              </p>
              <p className="text-xs text-[#6B7280] mt-0.5">{p.yearlyTrial}</p>
            </div>

            <ul className="flex flex-col gap-3 flex-1 mb-6">
              {p.premiumFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-[#6B7280]">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                    <path d="M2.5 7l3 3 6-6" stroke="#8B3A54" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="block text-center text-sm font-medium text-white bg-[#8B3A54] px-5 py-3 rounded-full hover:bg-[#6E2D41] transition-colors"
            >
              {p.yearlyCta}
            </a>
          </div>
        </div>

        {/* FAQ microcopy */}
        <div className="mt-10 text-center space-y-2">
          <p className="text-xs text-[#6B7280]">{p.footnote1}</p>
          <p className="text-xs text-[#6B7280]">{p.footnote2}</p>
        </div>
      </div>
    </section>
  )
}
