export const SITE_URL = 'https://amittravelsjbp.com'

export function pageUrl(path = '/') {
  return `${SITE_URL}${path === '/' ? '' : path}`
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([label, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      item: pageUrl(path),
    })),
  }
}

export function serviceSchema({ name, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: pageUrl(path),
    provider: {
      '@type': 'LocalBusiness',
      name: 'Amit Travels - Car Rental in Jabalpur',
      telephone: '+919752477577',
      url: SITE_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Niranjan Vihar, University Road, South Civil Lines, Pachpedi',
        addressLocality: 'Jabalpur',
        addressRegion: 'Madhya Pradesh',
        postalCode: '482001',
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'Jabalpur',
    },
  }
}
