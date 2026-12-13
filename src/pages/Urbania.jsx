import PageHero from '../components/PageHero'
import UrbaniaSection from '../components/Urbania'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema, serviceSchema } from '../lib/schema.jsx'

export default function Urbania() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/'], ['Urbania', '/urbania']])} />
      <JsonLd data={serviceSchema({
        name: 'Force Urbania Rental in Jabalpur',
        description: 'Premium group travel in Jabalpur with the Force Urbania van. 13-17 seater with luxury pushback seats, full AC, charging points and entertainment system.',
        path: '/urbania',
      })} />
      <PageHero
        eyebrow="Premium Group Travel"
        title="Force Urbania Rental"
        subtitle="Comfort, space and style for your group journeys"
      />
      <UrbaniaSection />
      <FinalCTA />
    </>
  )
}
