import Header from '@/components/Header'
import Hero from '@/components/Hero'
import FeaturesOverviewSection from '@/components/FeaturesOverviewSection'
import TrackerAISection from '@/components/TrackerAISection'
import PregnancySection from '@/components/PregnancySection'
import PrivacySection from '@/components/PrivacySection'
import PricingSection from '@/components/PricingSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col flex-1">
        <Hero />
        <FeaturesOverviewSection />
        <TrackerAISection />
        <PregnancySection />
        <PrivacySection />
        <PricingSection />
      </main>
      <Footer />
    </>
  )
}
