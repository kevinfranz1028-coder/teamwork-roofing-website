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

/**
 * 301 www and http requests for the production host to
 * https://teamworkroofingkc.com, keeping the path and query.
 * Other hosts (pages.dev previews, localhost) are left alone.
 * Returns null when the request is already canonical.
 */
export function canonicalHostRedirect(request) {
  const url = new URL(request.url)
  const hostname = requestHost(request)
  const scheme = requestScheme(request)
  const isApex = hostname === APEX_HOST
  const isWww = hostname === `www.${APEX_HOST}`

  if (!isApex && !isWww) return null
  if (!isWww && scheme !== 'http') return null

  const destination = new URL(`${url.pathname}${url.search}`, APEX_ORIGIN)
  return Response.redirect(destination.toString(), 301)
}
