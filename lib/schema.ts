import { canonicalUrl } from '@/lib/seo'

export const BUSINESS_ID = 'https://teamworkroofingkc.com/#business'
export const REVIEW_URL = 'https://g.page/r/CVVPS85R7u0JEBM/review'
export const PLACE_ID = 'ChIJR88Y8fLrwIcRVU9LzlHu7Qk'
export const MAPS_URL = `https://www.google.com/maps/place/?q=place_id:${PLACE_ID}`
export const PHONE_TEL = 'tel:+19132779925'
export const PHONE_DISPLAY = '(913) 277-9925'

export const AREA_SERVED = [
  { '@type': 'City', name: 'Overland Park' },
  { '@type': 'City', name: 'Olathe' },
  { '@type': 'City', name: 'Lenexa' },
  { '@type': 'City', name: 'Leawood' },
  { '@type': 'City', name: 'Shawnee' },
  { '@type': 'City', name: 'Kansas City, KS' },
  { '@type': 'City', name: 'Kansas City, MO' },
  { '@type': 'City', name: "Lee's Summit" },
]

export interface Crumb {
  name: string
  path: string
}

export interface Faq {
  q: string
  a: string
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }
}

export function serviceSchema(serviceType: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType,
    url: canonicalUrl(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: AREA_SERVED,
  }
}

export function cityServiceSchema(cityName: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Roofing in ${cityName}`,
    serviceType: 'Roofing',
    url: canonicalUrl(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: cityName },
  }
}
