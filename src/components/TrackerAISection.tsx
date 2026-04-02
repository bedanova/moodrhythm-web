'use client'

import { useLang } from '@/contexts/LanguageContext'

const FlowStepIcon = {
  log: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 4h8l4 4v8H4V4z" stroke="#8B3A54" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 4v4h4" stroke="#8B3A54" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7 10h6M7 13h4" stroke="#8B3A54" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ),
  entries: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 15V9M7 15V6M11 15V10M15 15V4" stroke="#8B3A54" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  ai: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="#8B3A54" strokeWidth="1.4" />
      <path d="M10 6v4l2.5 2.5" stroke="#8B3A54" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6.5 4l-.8-1.5M13.5 4l.8-1.5M16 6.5l1.5-.8M16 13.5l1.5.8" stroke="#8B3A54" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
}

function TrackerWireframe() {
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

      {/* Status bar dots */}
      <circle cx="30" cy="26" r="2" fill="#D1D5DB" />
      <rect x="195" y="23" width="18" height="6" rx="3" fill="#D1D5DB" />

      {/* Header */}
      <text x="120" y="52" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1F2937" fontFamily="system-ui, sans-serif">Today · Day 14</text>
      <text x="120" y="65" textAnchor="middle" fontSize="8" fill="#6B7280" fontFamily="system-ui, sans-serif">Follicular phase</text>

      {/* Cycle ring background */}
      <circle cx="120" cy="118" r="42" stroke="#F0E0E6" strokeWidth="7" />
      {/* Cycle ring progress ~50% */}
      <circle
        cx="120" cy="118" r="42"
        stroke="#8B3A54" strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="131 264"
        strokeDashoffset="66"
      />
      {/* Ring center text */}
      <text x="120" y="113" textAnchor="middle" fontSize="18" fontWeight="700" fill="#1F2937" fontFamily="system-ui, sans-serif">14</text>
      <text x="120" y="125" textAnchor="middle" fontSize="7.5" fill="#6B7280" fontFamily="system-ui, sans-serif">of 28 days</text>

      {/* Phase badge */}
      <rect x="88" y="173" width="64" height="16" rx="8" fill="#F0E0E6" />
      <text x="120" y="184" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#8B3A54" fontFamily="system-ui, sans-serif">● Follicular</text>

      {/* Divider */}
      <line x1="24" y1="200" x2="216" y2="200" stroke="#F3F4F6" strokeWidth="1" />

      {/* Variables label */}
      <text x="24" y="218" fontSize="8" fontWeight="600" fill="#9CA3AF" fontFamily="system-ui, sans-serif" letterSpacing="0.08em">MY VARIABLES</text>

      {/* Mood slider */}
      <text x="24" y="234" fontSize="8.5" fontWeight="500" fill="#1F2937" fontFamily="system-ui, sans-serif">🌤 Mood</text>
      <rect x="24" y="239" width="155" height="4" rx="2" fill="#F3F4F6" />
      <rect x="24" y="239" width="109" height="4" rx="2" fill="#8B3A54" />
      <circle cx="133" cy="241" r="5.5" fill="white" stroke="#8B3A54" strokeWidth="1.5" />
      <text x="186" y="245" fontSize="8" fontWeight="600" fill="#8B3A54" fontFamily="system-ui, sans-serif">7</text>

      {/* Energy slider */}
      <text x="24" y="261" fontSize="8.5" fontWeight="500" fill="#1F2937" fontFamily="system-ui, sans-serif">⚡ Energy</text>
      <rect x="24" y="266" width="155" height="4" rx="2" fill="#F3F4F6" />
      <rect x="24" y="266" width="70" height="4" rx="2" fill="#8B3A54" />
      <circle cx="94" cy="268" r="5.5" fill="white" stroke="#8B3A54" strokeWidth="1.5" />
      <text x="186" y="272" fontSize="8" fontWeight="600" fill="#8B3A54" fontFamily="system-ui, sans-serif">5</text>

      {/* Anxiety slider */}
      <text x="24" y="289" fontSize="8.5" fontWeight="500" fill="#1F2937" fontFamily="system-ui, sans-serif">🌀 Anxiety</text>
      <rect x="24" y="294" width="155" height="4" rx="2" fill="#F3F4F6" />
      <rect x="24" y="294" width="47" height="4" rx="2" fill="#8B3A54" />
      <circle cx="71" cy="296" r="5.5" fill="white" stroke="#8B3A54" strokeWidth="1.5" />
      <text x="186" y="300" fontSize="8" fontWeight="600" fill="#8B3A54" fontFamily="system-ui, sans-serif">3</text>

      {/* Symptoms card */}
      <rect x="24" y="314" width="192" height="56" rx="10" fill="#F9FAFB" stroke="#F3F4F6" strokeWidth="1" />
      <text x="36" y="328" fontSize="8" fontWeight="600" fill="#9CA3AF" fontFamily="system-ui, sans-serif" letterSpacing="0.08em">SYMPTOMS</text>
      {/* Symptom chips */}
      <rect x="36" y="334" width="38" height="14" rx="7" fill="#F0E0E6" />
      <text x="55" y="344" textAnchor="middle" fontSize="7" fontWeight="500" fill="#8B3A54" fontFamily="system-ui, sans-serif">Cramps 3</text>
      <rect x="80" y="334" width="46" height="14" rx="7" fill="#F3F4F6" />
      <text x="103" y="344" textAnchor="middle" fontSize="7" fontWeight="500" fill="#6B7280" fontFamily="system-ui, sans-serif">Headache 0</text>
      <rect x="132" y="334" width="34" height="14" rx="7" fill="#F3F4F6" />
      <text x="149" y="344" textAnchor="middle" fontSize="7" fontWeight="500" fill="#6B7280" fontFamily="system-ui, sans-serif">+ More</text>
      <text x="36" y="360" fontSize="7.5" fill="#9CA3AF" fontFamily="system-ui, sans-serif">Fatigue: 4 · No flag</text>

      {/* Save button */}
      <rect x="24" y="384" width="192" height="36" rx="18" fill="#8B3A54" />
      <text x="120" y="406" textAnchor="middle" fontSize="10" fontWeight="600" fill="white" fontFamily="system-ui, sans-serif">Save today's log</text>

      {/* Bottom nav bar */}
      <rect x="8" y="430" width="224" height="46" rx="0" fill="#FAFAFA" />
      <rect x="8" y="430" width="224" height="1" fill="#F3F4F6" />
      {/* Nav icons */}
      {[40, 80, 120, 160, 200].map((x, i) => (
        <g key={i}>
          <rect x={x - 10} y="441" width="20" height="3" rx="1.5" fill={i === 1 ? "#8B3A54" : "#E5E7EB"} />
          <circle cx={x} cy="465" r="2" fill={i === 1 ? "#8B3A54" : "#D1D5DB"} />
        </g>
      ))}
    </svg>
  )
}

export default function TrackerAISection() {
  const { lang, t } = useLang()
  const ta = t.trackerAI

  const flowSteps = lang === 'cs'
    ? [
        { icon: FlowStepIcon.log,     label: 'Denní záznam',  sub: '2 min/den',       color: 'bg-[#F8E8EE]' },
        { icon: FlowStepIcon.entries, label: '60+ záznamů',   sub: '2 cykly',          color: 'bg-[#F8E8EE]' },
        { icon: FlowStepIcon.ai,      label: 'AI vzorce',     sub: 'Osobní přehledy',  color: 'bg-[#F8E8EE]' },
      ]
    : [
        { icon: FlowStepIcon.log,     label: 'Daily log',     sub: '2 min/day',        color: 'bg-[#F8E8EE]' },
        { icon: FlowStepIcon.entries, label: '60+ entries',   sub: '2 cycles',         color: 'bg-[#F8E8EE]' },
        { icon: FlowStepIcon.ai,      label: 'AI patterns',   sub: 'Personal insights',color: 'bg-[#F8E8EE]' },
      ]

  return (
    <section id="tracker" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#8B3A54] uppercase tracking-widest mb-3">
            {ta.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1F2937] tracking-tight mb-4">
            {ta.headline}
          </h2>
          <p className="text-[#6B7280] text-base leading-relaxed">
            {ta.subheadline}
          </p>
        </div>

        {/* Three-column layout on lg: content | wireframe | content */}
        <div className="grid lg:grid-cols-[1fr_220px_1fr] gap-10 lg:gap-12 items-start">

          {/* Left: What you track */}
          <div className="flex flex-col">
            <h3 className="text-xs font-semibold text-[#1F2937] uppercase tracking-widest mb-5">
              {ta.howTitle}
            </h3>
            <div className="flex flex-col gap-3">
              {ta.howItems.map((item) => (
                <div
                  key={item.label}
                  className="flex gap-4 bg-white rounded-xl p-4 border border-gray-100"
                >
                  <div className="mt-0.5 shrink-0">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2.5 8l3.5 3.5 7.5-7" stroke="#8B3A54" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1F2937]">{item.label}</p>
                    <p className="text-xs text-[#6B7280] mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Data flow illustration */}
            <div className="mt-8 bg-[#F9FAFB] rounded-2xl p-5 border border-gray-100">
              <div className="flex items-center gap-2">
                {flowSteps.map((step, i) => (
                  <div key={step.label} className="flex items-center gap-2 flex-1">
                    <div className="flex flex-col items-center text-center flex-1">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${step.color}`}>
                        {step.icon}
                      </div>
                      <p className="text-[10px] font-semibold text-[#1F2937]">{step.label}</p>
                      <p className="text-[9px] text-[#6B7280] mt-0.5">{step.sub}</p>
                    </div>
                    {i < flowSteps.length - 1 && (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-[#D1D5DB]">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#6B7280] mt-4 italic lg:mt-auto lg:pt-4">{ta.ctaNote}</p>
          </div>

          {/* Center: Phone wireframe — hidden on mobile, visible lg+ */}
          <div className="hidden lg:flex items-start justify-center pt-2">
            <TrackerWireframe />
          </div>

          {/* Right: What AI reveals */}
          <div className="flex flex-col">
            <h3 className="text-xs font-semibold text-[#1F2937] uppercase tracking-widest mb-5">
              {ta.outputsTitle}
            </h3>
            <div className="flex flex-col gap-3 flex-1 justify-between">
              {ta.outputs.map((output, i) => (
                <div
                  key={output.title}
                  className="bg-white rounded-xl p-4 border border-gray-100 relative overflow-hidden"
                >
                  {/* Subtle accent line */}
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#6048C2] rounded-l-xl" />
                  <div className="pl-3">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] font-bold text-[#6048C2] bg-[#EBE8FF] px-2 py-0.5 rounded-full">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h4 className="text-sm font-semibold text-[#1F2937]">{output.title}</h4>
                    </div>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{output.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
