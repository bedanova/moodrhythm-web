import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'MoodRhythm — Understand your body. Not guess it.',
  description:
    'Track mood, cycle and symptoms in one clear rhythm. AI-powered insights reveal patterns across your cycle. Pregnancy Mode available in Premium. EU-hosted, no ads, no tracking.',
  keywords: [
    'menstrual cycle tracking',
    'mood tracking app',
    'symptom logging',
    'pregnancy tracker',
    'period tracker',
    'cycle awareness',
    'gynaecologist report',
    'privacy health app',
  ],
  openGraph: {
    title: 'MoodRhythm — Understand your body. Not guess it.',
    description:
      'Track mood, cycle and symptoms in one clear rhythm. Unlock pregnancy support in Premium. EU-hosted, no ads, no tracking.',
    type: 'website',
    siteName: 'MoodRhythm',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MoodRhythm',
    description: 'Cycle · Mood · Symptoms · Pregnancy. Private by design.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
