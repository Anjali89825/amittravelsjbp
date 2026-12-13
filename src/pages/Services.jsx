import PageHero from '../components/PageHero'
import ServicesSection from '../components/Services'
import TrustFeatures from '../components/TrustFeatures'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema, serviceSchema } from '../lib/schema.jsx'

const services = [
  ['Airport Pickup & Drop', 'Timely airport transfers to and from Jabalpur airport.', '/services'],
  ['Railway Station Transfer', 'Comfortable pickup and drop service at Jabalpur railway station.', '/services'],
  ['Local Taxi', 'Reliable taxi service within Jabalpur city for any occasion.', '/services'],
  ['Outstation Taxi', 'One-way and round-trip travel to destinations across India.', '/services'],
  ['Wedding Travel', 'Comfortable transportation for weddings and special events.', '/services'],
  ['Corporate Travel', 'Professional transportation solutions for companies and teams.', '/services'],
  ['Tempo Traveller', 'Group transportation for family trips and large parties.', '/services'],
  ['Urbania Rental', 'Premium group travel in the Force Urbania van.', '/urbania'],
]

export default function Services() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/'], ['Services', '/services']])} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: services.map(([name, description, path], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: serviceSchema({ name, description, path }),
        })),
      }} />
      <PageHero
        eyebrow="What We Offer"
        title="Our Services"
        subtitle="Comprehensive travel solutions for every need"
      />
      <ServicesSection />
      <TrustFeatures />
      <FinalCTA />
    </>
  )
}
