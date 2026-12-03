import { canonicalHostRedirect } from './lib/canonical-host.mjs'

/**
 * Canonical host for the production domain.
 *
 * Cloudflare Pages `_redirects` cannot match a hostname (domain-level
 * redirects are unsupported), so www → apex and http → https live here.
 * The function only runs when the request reaches Pages. A bare http
 * request that Cloudflare's edge rejects with 500 (Server: Pingora)
 * never gets here; that hop is the "Always Use HTTPS" zone setting.
 */
export async function onRequest(context) {
  const redirect = canonicalHostRedirect(context.request)
  if (redirect) return redirect
  return context.next()
}
