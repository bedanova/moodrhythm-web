'use client'

import { type ReactNode } from 'react'
import { useLang } from '@/contexts/LanguageContext'

const highlightIcons: ReactNode[] = [
  <svg key="cal" width="18" height="18" viewBox="0 0 20 20" fill="none">
    <rect x="3" y="4" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7 2v4M13 2v4M3 8h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M7 12h2M11 12h2M7 15h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>,
  <svg key="body" width="18" height="18" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="4.5" r="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M10 7c-2 0-3.5 1.3-4 2.8L4.5 14h3l.5 3h4l.5-3h3L14 9.8C13.5 8.3 12 7 10 7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>,
  <svg key="rec" width="18" height="18" viewBox="0 0 20 20" fill="none">
    <path d="M4 5h12M4 9h8M4 13h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="15.5" cy="13" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M14.5 13l.75.75 1.25-1.25" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="report" width="18" height="18" viewBox="0 0 20 20" fill="none">
    <path d="M5 3h7l3 3v11H5V3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M12 3v3h3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M8 9h4M8 12h4M8 15h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>,
]

function PregnancyWireframe() {
  // Arc helper: cx cy r startAngle endAngle (degrees, 0=top, clockwise)
  const arcPath = (cx: number, cy: number, r: number, startDeg: number, endDeg: number) => {
    const toRad = (d: number) => ((d - 90) * Math.PI) / 180
    const x1 = cx + r * Math.cos(toRad(startDeg))
    const y1 = cy + r * Math.sin(toRad(startDeg))
    const x2 = cx + r * Math.cos(toRad(endDeg))
    const y2 = cy + r * Math.sin(toRad(endDeg))
    const large = endDeg - startDeg > 180 ? 1 : 0
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`
  }

  return (
    <svg
      viewBox="0 0 240 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto drop-shadow-xl"
      aria-hidden="true"
    >
      {/* Phone shell */}
      <rect x="8" y="4" width="224" height="472" rx="28" fill="white" stroke="#E5E7EB" strokeWidth="1.5" />
      {/* Notch */}
      <rect x="88" y="10" width="64" height="10" rx="5" fill="#E5E7EB" />

      {/* Status bar */}
      <circle cx="30" cy="26" r="2" fill="#D1D5DB" />
      <rect x="195" y="23" width="18" height="6" rx="3" fill="#D1D5DB" />

      {/* Header */}
      <text x="24" y="52" fontSize="13" fontWeight="700" fill="#1F2937" fontFamily="system-ui, sans-serif">Pregnancy mode</text>
      <text x="24" y="66" fontSize="8" fill="#6B7280" fontFamily="system-ui, sans-serif">Week 14 of 40 · 2nd trimester</text>

      {/* Progress ring background */}
      <circle cx="120" cy="140" r="52" stroke="#F0E0E6" strokeWidth="8" />
      {/* Progress ring ~35% (14/40) */}
      <path
        d={arcPath(120, 140, 52, 0, 126)}
        stroke="#8B3A54"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      {/* Baby icon inside ring */}
      <circle cx="120" cy="128" r="10" stroke="#8B3A54" strokeWidth="1.2" fill="#F0E0E6" />
      <ellipse cx="120" cy="135" rx="7" ry="5" stroke="#8B3A54" strokeWidth="1.2" fill="#F0E0E6" />
      {/* Ring center text */}
      <text x="120" y="154" textAnchor="middle" fontSize="9" fontWeight="700" fill="#8B3A54" fontFamily="system-ui, sans-serif">Week 14</text>
      <text x="120" y="165" textAnchor="middle" fontSize="7" fill="#6B7280" fontFamily="system-ui, sans-serif">~87 mm · lemon 🍋</text>

      {/* Development card */}
      <rect x="24" y="204" width="192" height="52" rx="10" fill="#F7EDEF" stroke="#F0E0E6" strokeWidth="1" />
      <text x="36" y="220" fontSize="8" fontWeight="600" fill="#8B3A54" fontFamily="system-ui, sans-serif" letterSpacing="0.06em">THIS WEEK</text>
      <rect x="36" y="226" width="120" height="6" rx="3" fill="#E5E7EB" />
      <rect x="36" y="236" width="90" height="6" rx="3" fill="#E5E7EB" />
      <rect x="36" y="246" width="104" height="6" rx="3" fill="#E5E7EB" />

      {/* Tips section */}
      <text x="24" y="274" fontSize="8" fontWeight="600" fill="#9CA3AF" fontFamily="system-ui, sans-serif" letterSpacing="0.08em">TIPS FOR YOU</text>
      {[282, 298, 314].map((y, i) => (
        <g key={i}>
          <circle cx="32" cy={y - 3} r="3" fill="#F0E0E6" />
          <rect x="42" y={y - 8} width={[88, 104, 72][i]} height="6" rx="3" fill="#E5E7EB" />
        </g>
      ))}

      {/* Symptom log row */}
      <rect x="24" y="328" width="192" height="38" rx="10" fill="#F9FAFB" stroke="#F3F4F6" strokeWidth="1" />
      <text x="36" y="344" fontSize="8" fontWeight="500" fill="#6B7280" fontFamily="system-ui, sans-serif">Log symptoms today</text>
      <text x="36" y="357" fontSize="7" fill="#9CA3AF" fontFamily="system-ui, sans-serif">Nausea · Fatigue · Cravings</text>
      <rect x="174" y="336" width="30" height="22" rx="6" fill="#8B3A54" />
      <text x="189" y="350" textAnchor="middle" fontSize="8" fontWeight="600" fill="white" fontFamily="system-ui, sans-serif">Log</text>

      {/* Export report button */}
      <rect x="24" y="382" width="192" height="34" rx="17" fill="white" stroke="#8B3A54" strokeWidth="1.5" />
      <text x="120" y="403" textAnchor="middle" fontSize="9" fontWeight="600" fill="#8B3A54" fontFamily="system-ui, sans-serif">Export maternity report</text>

      {/* Bottom nav bar */}
      <rect x="8" y="430" width="224" height="46" rx="0" fill="#FAFAFA" />
      <rect x="8" y="430" width="224" height="1" fill="#F3F4F6" />
      {[40, 80, 120, 160, 200].map((x, i) => (
        <g key={i}>
          <rect x={x - 10} y="441" width="20" height="3" rx="1.5" fill={i === 2 ? "#8B3A54" : "#E5E7EB"} />
          <circle cx={x} cy="465" r="2" fill={i === 2 ? "#8B3A54" : "#D1D5DB"} />
        </g>
      ))}
    </svg>
  )
}

export default function PregnancySection() {
  const { t } = useLang()

  return (
    <section id="pregnancy" className="section-padding bg-[#F7EDEF]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-[#F0E0E6] text-[#8B3A54] text-xs font-medium px-3 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B3A54]" />
              {t.pregnancy.badge}
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#1F2937] tracking-tight mb-3">
              {t.pregnancy.headline}
            </h2>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              {t.pregnancy.subheadline}
            </p>
          </div>
          <a
            href="#pricing"
            className="shrink-0 inline-block bg-[#8B3A54] text-white font-medium px-6 py-3 rounded-full text-sm hover:bg-[#6E2D41] transition-colors"
          >
            {t.pregnancy.cta}
          </a>
        </div>

        {/* Two-column: highlights + wireframe */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">

          {/* Highlights — 2×2 on md, 1 col on sm */}
          <div className="grid sm:grid-cols-2 gap-5">
            {t.pregnancy.highlights.map((h, i) => (
              <div key={h.title} className="bg-[#F9FAFB] rounded-xl p-5 border border-gray-100">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-3 text-[#8B3A54]"
                  style={{ backgroundColor: '#F0E0E6' }}
                >
                  {highlightIcons[i]}
                </div>
                <h4 className="text-sm font-semibold text-[#1F2937] mb-1.5">{h.title}</h4>
                <p className="text-xs text-[#6B7280] leading-relaxed">{h.body}</p>
              </div>
            ))}
          </div>

          {/* Wireframe — hidden on small, shown md+ */}
          <div className="hidden md:flex justify-center">
            <div className="w-full max-w-[240px]">
              <PregnancyWireframe />
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
