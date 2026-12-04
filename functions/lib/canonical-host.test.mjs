import assert from 'node:assert/strict'
import test from 'node:test'
import { canonicalHostRedirect } from './canonical-host.mjs'

function request(url, headers = {}) {
  const normalized = Object.fromEntries(
    Object.entries(headers).map(([name, value]) => [name.toLowerCase(), value])
  )
  return {
    url,
    headers: {
      get(name) {
        return normalized[name.toLowerCase()] ?? null
      },
    },
  }
}

function location(response) {
  return response.headers.get('location')
}

test('https www redirects to the apex and keeps the path and query', () => {
  const response = canonicalHostRedirect(
    request('https://www.teamworkroofingkc.com/storm/?ref=ad')
  )
  assert.equal(response.status, 301)
  assert.equal(location(response), 'https://teamworkroofingkc.com/storm/?ref=ad')
})

test('http apex redirects to https on the same path', () => {
  const response = canonicalHostRedirect(request('http://teamworkroofingkc.com/contact/'))
  assert.equal(response.status, 301)
  assert.equal(location(response), 'https://teamworkroofingkc.com/contact/')
})

test('http www redirects once to https apex', () => {
  const response = canonicalHostRedirect(
    request('http://www.teamworkroofingkc.com/services/roof-repair/')
  )
  assert.equal(response.status, 301)
  assert.equal(location(response), 'https://teamworkroofingkc.com/services/roof-repair/')
})

test('https apex is already canonical', () => {
  assert.equal(
    canonicalHostRedirect(request('https://teamworkroofingkc.com/overland-park-ks/')),
    null
  )
})

test('preview and local hosts are not redirected', () => {
  assert.equal(
    canonicalHostRedirect(request('https://teamwork-roofing.pages.dev/storm/')),
    null
  )
  assert.equal(canonicalHostRedirect(request('http://localhost:3000/')), null)
})

test('cf-visitor scheme http redirects even when the worker URL is https', () => {
  const response = canonicalHostRedirect(
    request('https://teamworkroofingkc.com/gallery/', {
      'cf-visitor': '{"scheme":"http"}',
    })
  )
  assert.equal(response.status, 301)
  assert.equal(location(response), 'https://teamworkroofingkc.com/gallery/')
})

test('x-forwarded-proto http redirects the apex host', () => {
  const response = canonicalHostRedirect(
    request('https://teamworkroofingkc.com/', { 'x-forwarded-proto': 'http' })
  )
  assert.equal(response.status, 301)
  assert.equal(location(response), 'https://teamworkroofingkc.com/')
})

test('legacy city sub-pages redirect to the city hub', () => {
  const response = canonicalHostRedirect(
    request('https://teamworkroofingkc.com/leawood-ks/roofing-contractor/?utm=ad')
  )
  assert.equal(response.status, 301)
  assert.equal(location(response), 'https://teamworkroofingkc.com/leawood-ks/?utm=ad')
})

test('www plus a legacy path resolves in one hop', () => {
  const response = canonicalHostRedirect(
    request('https://www.teamworkroofingkc.com/lenexa-ks/roof-replacement/')
  )
  assert.equal(response.status, 301)
  assert.equal(location(response), 'https://teamworkroofingkc.com/lenexa-ks/')
})

test('old booking paths redirect to inspect and gallery', () => {
  assert.equal(
    location(canonicalHostRedirect(request('https://teamworkroofingkc.com/projects/'))),
    'https://teamworkroofingkc.com/gallery/'
  )
  assert.equal(
    location(canonicalHostRedirect(request('http://teamworkroofingkc.com/book'))),
    'https://teamworkroofingkc.com/inspect/'
  )
})

test('host header wins when it names www', () => {
  const response = canonicalHostRedirect(
    request('https://teamworkroofingkc.com/faq/', { host: 'www.teamworkroofingkc.com' })
  )
  assert.equal(response.status, 301)
  assert.equal(location(response), 'https://teamworkroofingkc.com/faq/')
})
