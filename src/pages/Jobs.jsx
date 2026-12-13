import PageHero from '../components/PageHero'
import JobsSection from '../components/Jobs'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema } from '../lib/schema.jsx'

export default function Jobs() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/'], ['Careers', '/careers']])} />
      <PageHero
        eyebrow="Join Our Team"
        title="Careers at Amit Travels"
        subtitle="Build your career with the Amit Travels team"
      />
      <JobsSection />
      <FinalCTA />
    </>
  )
}
