import PageHero from '../components/PageHero'
import FleetSection from '../components/Fleet'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema } from '../lib/schema.jsx'

export default function Fleet() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/'], ['Our Fleet', '/fleet']])} />
      <PageHero
        eyebrow="Our Vehicles"
        title="Our Fleet"
        subtitle="Comfortable vehicles for every journey"
      />
      <FleetSection />
      <FinalCTA />
    </>
  )
}
