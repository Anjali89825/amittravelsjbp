import Hero from '../components/Hero'
import PageHero from '../components/PageHero'
import TrustFeatures from '../components/TrustFeatures'
import Introduction from '../components/Introduction'
import Fleet from '../components/Fleet'
import Services from '../components/Services'
import Reviews from '../components/Reviews'
import WhyChoose from '../components/WhyChoose'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema } from '../lib/schema.jsx'

export default function Home() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/']])} />
      <Hero />
      <TrustFeatures />
      <Introduction />
      <Fleet />
      <Services />
      <Reviews />
      <WhyChoose />
      <FinalCTA />
    </>
  )
}
