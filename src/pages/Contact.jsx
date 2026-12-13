import PageHero from '../components/PageHero'
import ContactSection from '../components/Contact'
import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema } from '../lib/schema.jsx'

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/'], ['Contact', '/contact']])} />
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        subtitle="We're available 24/7 for your travel needs"
      />
      <ContactSection />
      <FAQ />
      <FinalCTA />
    </>
  )
}
