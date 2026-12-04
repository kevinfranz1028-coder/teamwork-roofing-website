export default function SchemaMarkup() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'RoofingContractor'],
    '@id': 'https://teamworkroofingkc.com/#business',
    name: 'Teamwork Roofing Services LLC',
    url: 'https://teamworkroofingkc.com/',
    logo: 'https://teamworkroofingkc.com/teamwork-roofing-logo.png',
    image: 'https://teamworkroofingkc.com/teamwork-roofing-logo.png',
    telephone: '+1-913-277-9925',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '8595 College Blvd, Suite 150-J',
      addressLocality: 'Overland Park',
      addressRegion: 'KS',
      postalCode: '66210',
      addressCountry: 'US'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 38.9822,
      longitude: -94.6708
    },
    hasMap: 'https://www.google.com/maps/place/?q=place_id:ChIJR88Y8fLrwIcRVU9LzlHu7Qk',
    sameAs: [
      'https://www.facebook.com/TeamworkRoofingKC',
      'https://www.google.com/maps/place/?q=place_id:ChIJR88Y8fLrwIcRVU9LzlHu7Qk'
    ],
    areaServed: [
      { '@type': 'City', name: 'Overland Park' },
      { '@type': 'City', name: 'Olathe' },
      { '@type': 'City', name: 'Lenexa' },
      { '@type': 'City', name: 'Leawood' },
      { '@type': 'City', name: 'Shawnee' },
      { '@type': 'City', name: 'Kansas City, KS' },
      { '@type': 'City', name: 'Kansas City, MO' },
      { '@type': 'City', name: "Lee's Summit" }
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '18:00'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Roofing & Exterior Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Roof Replacement',
            description: 'Complete roof replacement with premium materials and expert installation'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Roof Repair',
            description: 'Fast professional roof repair services'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Gutter Installation',
            description: 'Seamless gutter installation and gutter guard services'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Siding Installation',
            description: 'Professional siding installation and repair'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Window Replacement',
            description: 'Energy-efficient window replacement'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Storm Damage Assessment',
            description: 'Full exterior storm damage inspection and insurance support'
          }
        }
      ]
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
