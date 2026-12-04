import { handleReviewsRequest } from '../lib/google-reviews.mjs'

// Cloudflare Pages Function. The API key is read from the runtime env and is
// never included in the JSON returned to the browser.
export const onRequestGet = (context) => handleReviewsRequest(context)
