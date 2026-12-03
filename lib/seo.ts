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

/** Page metadata plus a self-referencing canonical on the bare https host. */
export function withCanonical(path: string, metadata: Metadata = {}): Metadata {
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical: canonicalUrl(path),
    },
  }
}
