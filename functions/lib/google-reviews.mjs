const FIELD_MASK = 'displayName,rating,userRatingCount,reviews,googleMapsUri'
const CACHE_SECONDS = 3600
const PLACE_ID_PATTERN = /^[A-Za-z0-9_-]{8,255}$/

function unavailable() {
  return new Response(JSON.stringify({ available: false }), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  })
}

function json(body, extraHeaders) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'x-content-type-options': 'nosniff',
      ...extraHeaders,
    },
  })
}

function readConfig(env) {
  const apiKey = typeof env?.GOOGLE_PLACES_API_KEY === 'string' ? env.GOOGLE_PLACES_API_KEY.trim() : ''
  const placeId = typeof env?.GOOGLE_PLACE_ID === 'string' ? env.GOOGLE_PLACE_ID.trim() : ''
  if (!apiKey || apiKey.length < 10 || /[\r\n]/.test(apiKey)) return null
  if (!PLACE_ID_PATTERN.test(placeId)) return null
  return { apiKey, placeId }
}

function httpsUrl(value) {
  if (typeof value !== 'string' || !value) return null
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:') return null
    return url.toString()
  } catch {
    return null
  }
}

function reviewText(review) {
  if (typeof review?.text?.text === 'string') return review.text.text
  if (typeof review?.originalText?.text === 'string') return review.originalText.text
  return ''
}

function mapsSearchUrl(placeId) {
  const url = new URL('https://www.google.com/maps/search/')
  url.searchParams.set('api', '1')
  url.searchParams.set('query', 'Teamwork Roofing Services')
  url.searchParams.set('query_place_id', placeId)
  return url.toString()
}

export function trimPlacesPayload(place, placeId) {
  const reviews = Array.isArray(place?.reviews) ? place.reviews : []
  const rating = typeof place?.rating === 'number' && Number.isFinite(place.rating) ? place.rating : null
  const totalCount = typeof place?.userRatingCount === 'number' && Number.isFinite(place.userRatingCount)
    ? place.userRatingCount
    : null

  if (rating == null && totalCount == null && reviews.length === 0) return null

  return {
    available: true,
    rating,
    totalCount,
    mapsUrl: httpsUrl(place?.googleMapsUri) ?? mapsSearchUrl(placeId),
    writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
    reviews: reviews.map((review) => {
      const author = review?.authorAttribution ?? {}
      const displayName = typeof author.displayName === 'string' ? author.displayName : ''
      return {
        authorName: displayName.trim() ? displayName : 'Google user',
        authorPhoto: httpsUrl(author.photoUri),
        authorUrl: httpsUrl(author.uri),
        rating: typeof review?.rating === 'number' && Number.isFinite(review.rating) ? review.rating : null,
        relativeTime: typeof review?.relativePublishTimeDescription === 'string'
          ? review.relativePublishTimeDescription
          : '',
        text: reviewText(review),
        reviewUrl: httpsUrl(review?.googleMapsUri),
      }
    }),
  }
}

function cacheRequestFor(request) {
  const url = new URL(request.url)
  url.search = ''
  url.hash = ''
  return new Request(url.toString(), { method: 'GET' })
}

async function readCache(cachesImpl, cacheKey) {
  if (!cachesImpl?.default?.match) return null
  try {
    return (await cachesImpl.default.match(cacheKey)) ?? null
  } catch {
    return null
  }
}

function writeCache(context, cachesImpl, cacheKey, response) {
  if (!cachesImpl?.default?.put || !context?.waitUntil) return
  try {
    const stored = Promise.resolve(cachesImpl.default.put(cacheKey, response.clone())).catch(() => {})
    context.waitUntil(stored)
  } catch {
    // The visitor still receives the fresh response when the edge cache is unavailable.
  }
}

async function loadFromGoogle(fetchImpl, config) {
  const response = await fetchImpl(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(config.placeId)}`,
    {
      method: 'GET',
      headers: {
        'X-Goog-Api-Key': config.apiKey,
        'X-Goog-FieldMask': FIELD_MASK,
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(8000),
    }
  )
  if (!response.ok) return null
  const place = await response.json()
  return trimPlacesPayload(place, config.placeId)
}

export async function handleReviewsRequest(context, deps = {}) {
  const fetchImpl = deps.fetch || globalThis.fetch
  const cachesImpl = deps.caches || globalThis.caches
  const log = deps.log || (() => console.error('Google Places reviews request failed'))

  const config = readConfig(context?.env)
  if (!config) return unavailable()

  let cacheKey = null
  try {
    cacheKey = cacheRequestFor(context.request)
  } catch {
    cacheKey = null
  }

  if (cacheKey) {
    const cached = await readCache(cachesImpl, cacheKey)
    if (cached) {
      const headers = new Headers(cached.headers)
      headers.set('x-reviews-cache', 'hit')
      return new Response(cached.body, { status: cached.status, headers })
    }
  }

  let payload = null
  try {
    payload = await loadFromGoogle(fetchImpl, config)
  } catch {
    log('Google Places reviews request failed')
    return unavailable()
  }

  if (!payload) {
    log('Google Places reviews request failed')
    return unavailable()
  }

  const response = json(payload, {
    'cache-control': `public, max-age=${CACHE_SECONDS}, s-maxage=${CACHE_SECONDS}`,
    'x-reviews-cache': 'miss',
  })

  if (cacheKey) writeCache(context, cachesImpl, cacheKey, response)
  return response
}
