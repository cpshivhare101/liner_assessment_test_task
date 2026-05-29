import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import Solutions from '../components/Solutions/Solutions'
import CloudBanking from '../components/CloudBanking/CloudBanking'
import KycDashboard from '../components/KycDashboard/KycDashboard'
import Paperless from '../components/Paperless/Paperless'
import DigitalShowcase from '../components/DigitalShowcase/DigitalShowcase'
import Insights from '../components/Insights/Insights'
import CaseStudies from '../components/CaseStudies/CaseStudies'
import Cb7Hero from '../components/Cb7Hero/Cb7Hero'
import Footer from '../components/Footer/Footer'

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <CloudBanking />
        <KycDashboard />
        <Paperless brand="N7" />
        <DigitalShowcase />
        <Insights />
        <CaseStudies />
        <Cb7Hero />
        <Footer />
      </main>
    </>
  )
}
