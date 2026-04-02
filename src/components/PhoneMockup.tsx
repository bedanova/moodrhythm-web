'use client'

import { useLang } from '@/contexts/LanguageContext'

interface PhoneMockupProps {
  variant: 'dashboard' | 'symptoms' | 'pregnancy'
  className?: string
  size?: 'sm' | 'md'
}

export default function PhoneMockup({ variant, className = '', size = 'md' }: PhoneMockupProps) {
  const dims = size === 'sm'
    ? 'w-[150px] h-[300px]'
    : 'w-[180px] h-[360px] md:w-[200px] md:h-[400px]'

  return (
    <div className={`relative ${className}`}>
      <div className={`${dims} bg-[#1F2937] rounded-[2.5rem] p-2 shadow-2xl shadow-[#8B3A54]/20`}>
        <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-4 bg-[#1F2937] rounded-b-xl z-10" />

          {/* Screen content */}
          <div className="w-full h-full bg-[#F9FAFB] pt-5">
            {variant === 'dashboard' && <DashboardScreen />}
            {variant === 'symptoms' && <SymptomsScreen />}
            {variant === 'pregnancy' && <PregnancyScreen />}
          </div>
        </div>
      </div>
    </div>
  )
}

function DashboardScreen() {
  const { t } = useLang()
  const ph = t.phone

  return (
    <div className="px-4 pt-2 flex flex-col gap-3">
      <div>
        <p className="text-[9px] text-[#6B7280]">{ph.goodMorning}</p>
        <p className="text-xs font-semibold text-[#1F2937]">{ph.cycleDay}</p>
      </div>

      <div className="flex justify-center my-1">
        <div className="relative w-20 h-20">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            <circle cx="40" cy="40" r="32" fill="none" stroke="#F0E0E6" strokeWidth="6" />
            <circle
              cx="40" cy="40" r="32"
              fill="none"
              stroke="#8B3A54"
              strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 32 * 0.5} ${2 * Math.PI * 32 * 0.5}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[8px] text-[#6B7280]">{ph.ovulatory}</span>
            <span className="text-sm font-bold text-[#8B3A54]">14</span>
          </div>
        </div>
      </div>

      <div className="bg-[#F0E0E6] rounded-xl px-3 py-2">
        <p className="text-[8px] font-medium text-[#8B3A54]">{ph.ovulatoryPhase}</p>
        <p className="text-[7px] text-[#6B7280] leading-tight mt-0.5">{ph.peakEnergy}</p>
      </div>

      <div className="flex flex-col gap-2">
        {[
          { label: ph.symptoms.split('')[0] === 'P' ? 'Mood' : 'Mood', key: 'mood', val: 0.8, color: '#8B3A54' },
          { label: 'Energy', key: 'energy', val: 0.75, color: '#1D9E75' },
          { label: 'Anxiety', key: 'anxiety', val: 0.3, color: '#BA7517' },
        ].map((item) => (
          <div key={item.key}>
            <span className="text-[7px] text-[#6B7280]">{item.label}</span>
            <div className="h-1 bg-gray-100 rounded-full overflow-hidden mt-0.5">
              <div
                className="h-full rounded-full"
                style={{ width: `${item.val * 100}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SymptomsScreen() {
  const { t } = useLang()
  const ph = t.phone

  return (
    <div className="px-4 pt-2 flex flex-col gap-3">
      <div>
        <p className="text-[9px] text-[#6B7280]">{ph.todayLog}</p>
        <p className="text-xs font-semibold text-[#1F2937]">{ph.symptoms}</p>
      </div>

      {[
        { label: ph.pain, items: [{ name: ph.cramps, val: 3, max: 10 }, { name: ph.headache, val: 2, max: 10 }] },
        { label: ph.bleeding, items: [{ name: ph.flow, val: 2, max: 5 }] },
      ].map((section) => (
        <div key={section.label} className="bg-white rounded-xl p-2.5 shadow-sm">
          <p className="text-[8px] font-medium text-[#8B3A54] mb-2">{section.label}</p>
          {section.items.map((item) => (
            <div key={item.name} className="mb-1.5 last:mb-0">
              <div className="flex justify-between mb-0.5">
                <span className="text-[7px] text-[#6B7280]">{item.name}</span>
                <span className="text-[7px] font-medium text-[#1F2937]">{item.val}/{item.max}</span>
              </div>
              <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-[#E24B4A]" style={{ width: `${(item.val / item.max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      ))}

      <div className="flex items-center gap-2 bg-red-50 rounded-xl px-2.5 py-2">
        <span className="text-[10px]">🚩</span>
        <p className="text-[7px] text-[#6B7280]">{ph.flagForDoctor}</p>
      </div>
    </div>
  )
}

function PregnancyScreen() {
  const { t } = useLang()
  const ph = t.phone

  return (
    <div className="px-4 pt-2 flex flex-col gap-3">
      <div>
        <p className="text-[9px] text-[#6B7280]">{ph.pregnancyMode}</p>
        <p className="text-xs font-semibold text-[#1F2937]">{ph.week}</p>
      </div>

      <div className="flex justify-center my-1">
        <div className="relative w-20 h-20">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            <circle cx="40" cy="40" r="32" fill="none" stroke="#F0E0E6" strokeWidth="6" />
            <circle
              cx="40" cy="40" r="32"
              fill="none"
              stroke="#8B3A54"
              strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 32 * (14 / 40)} ${2 * Math.PI * 32}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px]">🍋</span>
            <span className="text-[7px] text-[#6B7280]">{ph.lemon}</span>
          </div>
        </div>
      </div>

      <div className="bg-[#F0E0E6] rounded-xl px-3 py-2">
        <p className="text-[8px] font-medium text-[#8B3A54] mb-1">{ph.development}</p>
        <p className="text-[7px] text-[#6B7280] leading-tight">{ph.facialFeatures}</p>
      </div>

      <div className="bg-white rounded-xl p-2.5 shadow-sm">
        <p className="text-[8px] font-medium text-[#8B3A54] mb-1.5">{ph.thisWeek}</p>
        {ph.tips.map((tip) => (
          <div key={tip} className="flex items-center gap-1.5 mb-1 last:mb-0">
            <span className="w-1 h-1 rounded-full bg-[#1D9E75] shrink-0" />
            <span className="text-[7px] text-[#6B7280]">{tip}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
