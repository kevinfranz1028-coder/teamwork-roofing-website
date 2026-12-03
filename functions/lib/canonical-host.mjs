export const APEX_HOST = 'teamworkroofingkc.com'
export const APEX_ORIGIN = 'https://teamworkroofingkc.com'

function headerValue(request, name) {
  const value = request.headers.get(name)
  if (!value) return ''
  return value.split(',')[0].trim()
}

export function requestHost(request) {
  const url = new URL(request.url)
  const raw = headerValue(request, 'host') || headerValue(request, 'x-forwarded-host') || url.hostname
  return raw.split(':')[0].toLowerCase()
}

export function requestScheme(request) {
  const url = new URL(request.url)
  let scheme = url.protocol.replace(':', '').toLowerCase()
  const forwarded = headerValue(request, 'x-forwarded-proto')
  if (forwarded) scheme = forwarded.toLowerCase()

  const cfVisitor = request.headers.get('cf-visitor')
  if (cfVisitor) {
    try {
      const parsed = JSON.parse(cfVisitor)
      if (parsed && typeof parsed.scheme === 'string' && parsed.scheme) {
        scheme = parsed.scheme.toLowerCase()
      }
    } catch {
      // A malformed cf-visitor header should not block the response.
    }
  }

  return scheme
}

const EXACT_REDIRECTS = {
  '/book': '/inspect/',
  '/book/': '/inspect/',
  '/estimate': '/inspect/',
  '/estimate/': '/inspect/',
  '/projects': '/gallery/',
  '/projects/': '/gallery/',
}

const LEGACY_CITY_PAGE = /^\/(overland-park-ks|leawood-ks|lenexa-ks)\/(roof-repair|emergency-roof-repair|roofing-contractor|roofing-companies|roof-replacement)\/?$/

/** Path-only 301, or null when the path should stay. */
export function canonicalPath(pathname) {
  if (EXACT_REDIRECTS[pathname]) return EXACT_REDIRECTS[pathname]
  const legacy = pathname.match(LEGACY_CITY_PAGE)
  if (legacy) return `/${legacy[1]}/`
  return null
}

/**
 * 301 www and http requests for the production host to
 * https://teamworkroofingkc.com, keeping the path and query.
 * Legacy city sub-pages and the old /book, /estimate, and /projects
 * paths 301 to their replacements on every host.
 * Other hosts (pages.dev previews, localhost) are left alone
 * except for those path redirects.
 * Returns null when the request is already canonical.
 */
export function canonicalHostRedirect(request) {
  const url = new URL(request.url)
  const hostname = requestHost(request)
  const scheme = requestScheme(request)
  const isApex = hostname === APEX_HOST
  const isWww = hostname === `www.${APEX_HOST}`
  const onProduction = isApex || isWww
  const nextPath = canonicalPath(url.pathname)

  if (!onProduction) {
    if (!nextPath) return null
    const destination = new URL(`${nextPath}${url.search}`, url.origin)
    return Response.redirect(destination.toString(), 301)
  }

  const path = nextPath || url.pathname
  if (!isWww && scheme !== 'http' && !nextPath) return null

  const destination = new URL(`${path}${url.search}`, APEX_ORIGIN)
  return Response.redirect(destination.toString(), 301)
}
