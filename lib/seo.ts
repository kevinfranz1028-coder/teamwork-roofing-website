import type { Metadata } from 'next'

export const SITE_ORIGIN = 'https://teamworkroofingkc.com'

/**
 * Absolute canonical URL. The site uses trailingSlash, so every URL
 * including the homepage ends with a slash.
 */
export function canonicalUrl(path: string): string {
  if (path === '/' || path === '') return `${SITE_ORIGIN}/`
  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`
  const withTrailingSlash = withLeadingSlash.endsWith('/')
    ? withLeadingSlash
    : `${withLeadingSlash}/`
  return `${SITE_ORIGIN}${withTrailingSlash}`
}

export const OG_IMAGE_PATH = '/og/teamwork-roofing-og.jpg'

const ogImage = {
  url: OG_IMAGE_PATH,
  width: 1200,
  height: 630,
  alt: 'Completed asphalt shingle roof in Kansas City, KS',
}

/** Page metadata, a self-referencing canonical, and a social preview image. */
export function withCanonical(path: string, metadata: Metadata = {}): Metadata {
  const canonical = canonicalUrl(path)
  const title = typeof metadata.title === 'string' ? metadata.title : undefined
  const description = typeof metadata.description === 'string' ? metadata.description : undefined

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical,
    },
    openGraph: {
      type: 'website',
      siteName: 'Teamwork Roofing Services LLC',
      locale: 'en_US',
      url: canonical,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [OG_IMAGE_PATH],
    },
  }
}
