import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { handleReviewsRequest } from './google-reviews.mjs'

const PLACE_ID = 'ChIJR88Y8fLrwIcRVU9LzlHu7Qk'
const API_KEY = 'test-places-api-key-not-real'

function googlePlace() {
  return {
    displayName: { text: 'Teamwork Roofing Services', languageCode: 'en' },
    rating: 4.8,
    userRatingCount: 37,
    googleMapsUri: 'https://maps.google.com/?cid=123',
    reviews: [
      {
        rating: 1,
        relativePublishTimeDescription: 'a week ago',
        text: { text: '  Could be better  ', languageCode: 'en' },
        originalText: { text: 'SHOULD NOT REPLACE TEXT', languageCode: 'en' },
        authorAttribution: {
          displayName: 'Sam Lee',
          uri: 'https://www.google.com/maps/contrib/1',
          photoUri: 'https://lh3.googleusercontent.com/a/photo',
        },
        googleMapsUri: 'https://www.google.com/maps/reviews/1',
      },
      {
        rating: 5,
        relativePublishTimeDescription: '2 months ago',
        text: { text: 'Excellent crew.', languageCode: 'en' },
        authorAttribution: {
          displayName: 'Jordan P.',
          uri: 'https://www.google.com/maps/contrib/2',
          photoUri: 'javascript:alert(1)',
        },
        googleMapsUri: 'https://www.google.com/maps/reviews/2',
      },
      {
        rating: 4,
        relativePublishTimeDescription: '3 months ago',
        originalText: { text: 'Original only', languageCode: 'es' },
        authorAttribution: { displayName: 'Pat' },
      },
    ],
  }
}

function memoryCache() {
  const store = new Map()
  return {
    store,
    caches: {
      default: {
        async match(request) {
          const hit = store.get(request.url)
          return hit ? hit.clone() : undefined
        },
        async put(request, response) {
          store.set(request.url, response.clone())
        },
      },
    },
  }
}

function createContext({ env, url = 'https://teamworkroofingkc.com/api/reviews', waitUntil } = {}) {
  const pending = []
  return {
    pending,
    context: {
      request: new Request(url),
      env: env ?? { GOOGLE_PLACES_API_KEY: API_KEY, GOOGLE_PLACE_ID: PLACE_ID },
      waitUntil(promise) {
        pending.push(promise)
        if (waitUntil) waitUntil(promise)
      },
    },
  }
}

async function settle(pending) {
  await Promise.all(pending)
}

describe('Google reviews endpoint', () => {
  it('does not call Google when the API key or place id is missing', async () => {
    let calls = 0
    const { context, pending } = createContext({ env: {} })
    const response = await handleReviewsRequest(context, {
      fetch: async () => {
        calls += 1
        throw new Error('should not fetch')
      },
    })
    await settle(pending)
    assert.equal(calls, 0)
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('cache-control'), 'no-store')
    assert.deepEqual(await response.json(), { available: false })
  })

  it('does not call Google when the place id is not a safe id', async () => {
    let calls = 0
    const { context, pending } = createContext({
      env: { GOOGLE_PLACES_API_KEY: API_KEY, GOOGLE_PLACE_ID: 'bad id/../' },
    })
    const response = await handleReviewsRequest(context, {
      fetch: async () => {
        calls += 1
        return new Response('{}')
      },
    })
    await settle(pending)
    assert.equal(calls, 0)
    assert.deepEqual(await response.json(), { available: false })
  })

  it('returns trimmed reviews in Google order, including low ratings and unedited text', async () => {
    const seen = []
    const { caches } = memoryCache()
    const { context, pending } = createContext()
    const response = await handleReviewsRequest(context, {
      caches,
      fetch: async (url, init) => {
        seen.push({ url: String(url), init })
        return new Response(JSON.stringify(googlePlace()), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      },
    })
    await settle(pending)

    assert.equal(seen.length, 1)
    assert.equal(seen[0].init.method, 'GET')
    assert.equal(
      seen[0].url,
      `https://places.googleapis.com/v1/places/${PLACE_ID}`
    )
    assert.equal(seen[0].init.headers['X-Goog-Api-Key'], API_KEY)
    assert.equal(
      seen[0].init.headers['X-Goog-FieldMask'],
      'displayName,rating,userRatingCount,reviews,googleMapsUri'
    )
    assert.equal(seen[0].url.includes(API_KEY), false)

    const body = await response.json()
    assert.equal(body.available, true)
    assert.equal(body.rating, 4.8)
    assert.equal(body.totalCount, 37)
    assert.equal(body.mapsUrl, 'https://maps.google.com/?cid=123')
    assert.equal(
      body.writeReviewUrl,
      `https://search.google.com/local/writereview?placeid=${PLACE_ID}`
    )
    assert.equal(body.reviews.length, 3)
    assert.deepEqual(
      body.reviews.map((review) => review.rating),
      [1, 5, 4]
    )
    assert.equal(body.reviews[0].text, '  Could be better  ')
    assert.equal(body.reviews[0].authorName, 'Sam Lee')
    assert.equal(body.reviews[0].authorPhoto, 'https://lh3.googleusercontent.com/a/photo')
    assert.equal(body.reviews[0].authorUrl, 'https://www.google.com/maps/contrib/1')
    assert.equal(body.reviews[0].relativeTime, 'a week ago')
    assert.equal(body.reviews[0].reviewUrl, 'https://www.google.com/maps/reviews/1')
    assert.equal(body.reviews[1].authorPhoto, null)
    assert.equal(body.reviews[2].text, 'Original only')
    assert.equal(JSON.stringify(body).includes(API_KEY), false)
    assert.match(response.headers.get('cache-control'), /max-age=3600/)
  })

  it('caches a successful response for about an hour and does not call Google again', async () => {
    let calls = 0
    const { caches, store } = memoryCache()
    const fetch = async () => {
      calls += 1
      return new Response(JSON.stringify(googlePlace()), { status: 200 })
    }

    const first = createContext({ url: 'https://teamworkroofingkc.com/api/reviews?fresh=1' })
    const firstResponse = await handleReviewsRequest(first.context, { caches, fetch })
    await settle(first.pending)
    assert.equal(firstResponse.headers.get('x-reviews-cache'), 'miss')

    const second = createContext({ url: 'https://teamworkroofingkc.com/api/reviews?fresh=2' })
    const secondResponse = await handleReviewsRequest(second.context, { caches, fetch })
    await settle(second.pending)

    assert.equal(calls, 1)
    assert.equal(store.size, 1)
    assert.equal(secondResponse.headers.get('x-reviews-cache'), 'hit')
    const body = await secondResponse.json()
    assert.equal(body.totalCount, 37)
    assert.equal(body.reviews.length, 3)
  })

  it('returns a quiet fallback and does not cache when Google fails', async () => {
    let calls = 0
    const { caches, store } = memoryCache()
    const { context, pending } = createContext()
    const response = await handleReviewsRequest(context, {
      caches,
      fetch: async () => {
        calls += 1
        return new Response('{"error":"nope"}', { status: 403 })
      },
      log() {},
    })
    await settle(pending)
    assert.equal(calls, 1)
    assert.equal(store.size, 0)
    assert.equal(response.headers.get('cache-control'), 'no-store')
    assert.deepEqual(await response.json(), { available: false })
  })

  it('returns a quiet fallback when the request throws', async () => {
    const { context, pending } = createContext()
    const response = await handleReviewsRequest(context, {
      fetch: async () => {
        throw new Error(`network down ${API_KEY}`)
      },
      log(message) {
        assert.equal(String(message).includes(API_KEY), false)
      },
    })
    await settle(pending)
    assert.deepEqual(await response.json(), { available: false })
  })
})
