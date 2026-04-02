'use client'

import { useLang } from '@/contexts/LanguageContext'

const PURPLE = '#6048C2'
const PURPLE_SOFT = '#EBE8FF'
const ROSE = '#B05A72'       // softer rose for free tier — readable but not aggressive
const ROSE_SOFT = '#F8E8EE'  // very light blush for free tier backgrounds

const icons = {
  tracking: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 3v2M10 15v2M3 10h2M15 10h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  symptoms: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5 3h7l3 3v11H5V3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 3v3h3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7.5 9h5M7.5 12h3.5M7.5 15h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  report: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 16l3-3.5 2.5 2.5 3-4 3.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="2" y="2" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 6h3M6 9h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ),
  ai: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2l1.8 4 4.2.6-3 3 .7 4.2L10 12l-3.7 1.8.7-4.2-3-3 4.2-.6L10 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M3 16l1.5-1.5M16 4l1.5-1.5M3 4l1.5 1.5M16 16l1.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ),
  phase: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2C5.6 2 2 5.6 2 10s3.6 8 8 8 8-3.6 8-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M14 2l2 2-2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  pregnancy: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 8c-2.2 0-3.5 1.3-4 2.8L4.5 15h3l.5 3h4l.5-3h3L14 10.8C13.5 9.3 12.2 8 10 8z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  ),
}

export default function FeaturesOverviewSection() {
  const { t } = useLang()
  const fo = t.featuresOverview

  const iconList = [icons.tracking, icons.symptoms, icons.report, icons.ai, icons.phase, icons.pregnancy]

  return (
    <section id="features" className="section-padding bg-[#F7EDEF]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium text-[#8B3A54] uppercase tracking-widest mb-3">
            {fo.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1F2937] tracking-tight mb-4">
            {fo.headline}
          </h2>
          <p className="text-[#6B7280] text-base leading-relaxed">
            {fo.subheadline}
          </p>
        </div>

        {/* Tier labels */}
        <div className="flex items-center gap-6 mb-6">
          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B05A72]" />
            {fo.freeLabel}
          </div>
          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6048C2]" />
            {fo.premiumLabel}
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {fo.items.map((item, i) => {
            const isPremium = item.tier === 'premium'
            const accentColor = isPremium ? PURPLE : ROSE
            const softColor = isPremium ? PURPLE_SOFT : ROSE_SOFT

            return (
              <div
                key={item.title}
                className="group p-6 rounded-2xl border border-white bg-white hover:shadow-md transition-all"
              >
                {/* Icon + tier tag */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ color: accentColor, backgroundColor: softColor }}
                  >
                    {iconList[i]}
                  </div>
                  <span
                    className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{ color: accentColor, backgroundColor: softColor }}
                  >
                    {isPremium ? fo.premiumLabel : fo.freeLabel}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#1F2937] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{item.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
