import PageHero from '../components/PageHero'
import BlogSection from '../components/Blog'
import FinalCTA from '../components/FinalCTA'
import { JsonLd, breadcrumbSchema } from '../lib/schema.jsx'

export default function Blog() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Home', '/'], ['Blog', '/blog']])} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Amit Travels Blog',
        url: 'https://amittravelsjbp.com/blog',
        description: 'Travel tips, destination guides, and updates from Amit Travels Jabalpur',
      }} />
      <PageHero
        eyebrow="Travel Tips & News"
        title="From Our Blog"
        subtitle="Travel tips, destination guides, and updates from Amit Travels"
      />
      <BlogSection limit={0} />
      <FinalCTA />
    </>
  )
}
