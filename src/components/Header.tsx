'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/contexts/LanguageContext'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, setLang, t } = useLang()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: t.header.features, href: '#features' },
    { label: t.header.tracker, href: '#tracker' },
    { label: t.header.pregnancy, href: '#pregnancy' },
    { label: t.header.privacy, href: '#privacy' },
    { label: t.header.pricing, href: '#pricing' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-[#8B3A54] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="5" stroke="white" strokeWidth="1.5" />
              <circle cx="8" cy="8" r="2" fill="white" />
            </svg>
          </div>
          <span className="font-semibold text-[#1F2937] text-base tracking-tight">
            MoodRhythm
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#6B7280] hover:text-[#1F2937] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side: lang switcher + CTA */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language switcher — same h-10 as CTA */}
          <div className="flex items-center gap-1 bg-[#F9FAFB] border border-gray-200 rounded-full px-1.5 h-10">
            <button
              onClick={() => setLang('en')}
              className={`text-xs font-medium px-3 h-7 rounded-full transition-colors ${
                lang === 'en'
                  ? 'bg-[#8B3A54] text-white'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('cs')}
              className={`text-xs font-medium px-3 h-7 rounded-full transition-colors ${
                lang === 'cs'
                  ? 'bg-[#8B3A54] text-white'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              CS
            </button>
          </div>

          <a
            href="#pricing"
            className="bg-[#8B3A54] text-white text-sm font-medium px-5 h-10 flex items-center rounded-full hover:bg-[#6E2D41] transition-colors"
          >
            {t.header.getStarted}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-[#1F2937]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t.header.toggleMenu}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            {menuOpen ? (
              <>
                <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#6B7280] hover:text-[#1F2937] transition-colors py-1"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}

          {/* Mobile lang switcher */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang('en')}
              className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors border ${
                lang === 'en'
                  ? 'bg-[#8B3A54] text-white border-[#8B3A54]'
                  : 'text-[#6B7280] border-gray-200'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('cs')}
              className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors border ${
                lang === 'cs'
                  ? 'bg-[#8B3A54] text-white border-[#8B3A54]'
                  : 'text-[#6B7280] border-gray-200'
              }`}
            >
              CS
            </button>
          </div>

          <a
            href="#pricing"
            className="bg-[#8B3A54] text-white text-sm font-medium px-5 py-2.5 rounded-full text-center hover:bg-[#6E2D41] transition-colors mt-2"
            onClick={() => setMenuOpen(false)}
          >
            {t.header.getStarted}
          </a>
        </div>
      )}
    </header>
  )
}
