import PageHero from '../components/PageHero'
import DestinationsSection from '../components/Destinations'
import Sightseeing from '../components/Sightseeing'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema } from '../lib/schema.jsx'

export default function Destinations() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/'], ['Destinations', '/destinations']])} />
      <PageHero
        eyebrow="Where We Go"
        title="Destinations from Jabalpur"
        subtitle="Spiritual routes, outstation travel and local sightseeing"
      />
      <DestinationsSection />
      <Sightseeing />
      <FinalCTA />
    </>
  )
}
