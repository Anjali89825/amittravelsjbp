import PageHero from '../components/PageHero'
import PackagesSection from '../components/Packages'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema } from '../lib/schema.jsx'

export default function Packages() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/'], ['Packages', '/packages']])} />
      <PageHero
        eyebrow="Tour Packages"
        title="Popular Tour Packages"
        subtitle="Curated travel experiences from Jabalpur"
      />
      <PackagesSection />
      <FinalCTA />
    </>
  )
}
