import PageHero from '../components/PageHero'
import Introduction from '../components/Introduction'
import TrustFeatures from '../components/TrustFeatures'
import WhyChoose from '../components/WhyChoose'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema } from '../lib/schema.jsx'

export default function About() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/'], ['About', '/about']])} />
      <PageHero
        eyebrow="About Us"
        title="About Amit Travels"
        subtitle="Trusted taxi and car rental service in Jabalpur"
      />
      <Introduction />
      <TrustFeatures />
      <WhyChoose />
      <FinalCTA />
    </>
  )
}
