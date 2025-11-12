import Header from '@/components/Header'
import Hero from '@/components/Hero'
import TrustedCompanies from '@/components/TrustedCompanies'
import VideoSection from '@/components/VideoSection'
import FeaturedCards from '@/components/FeaturedCards'
import WhyAcumatica from '@/components/WhyAcumatica'
import Customers from '@/components/Customers'
import AllInOneSoftware from '@/components/AllInOneSoftware'
import IntegrationTools from '@/components/IntegrationTools'
import IndustryInsights from '@/components/IndustryInsights'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <TrustedCompanies />
      <VideoSection />
      <FeaturedCards />
      <WhyAcumatica />
      <Customers />
      <AllInOneSoftware />
      <IntegrationTools />
      <IndustryInsights />
      <Footer />
    </main>
  )
}