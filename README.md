# Teamwork Roofing Website

## Google reviews

The homepage and the reviews page load live Google reviews from `/api/reviews`. That route is a Cloudflare Pages Function (`functions/api/reviews.js`). It calls the Places API (New) on the server. The API key is never sent to the browser.

### Environment variables

Set both variables on the Cloudflare Pages project: **Workers & Pages → teamwork-roofing → Settings → Environment variables**. Add them for Production, and for Preview if preview deployments should show reviews. Save the API key as an encrypted secret.

| Variable | Example | Purpose |
| --- | --- | --- |
| `GOOGLE_PLACES_API_KEY` | *(secret)* | Server-side key for Places API (New). Restrict the key to Places API (New). Do not add an HTTP referrer restriction — the request is made by the Pages Function, not the browser. |
| `GOOGLE_PLACE_ID` | `ChIJR88Y8fLrwIcRVU9LzlHu7Qk` | Place id for the public listing “Teamwork Roofing Services”. The function reads this from the environment. |

A new Pages deployment is required after the variables change. Do not commit the key.

The “Leave us a review” link is built from that place id:

`https://search.google.com/local/writereview?placeid=ChIJR88Y8fLrwIcRVU9LzlHu7Qk`

### Caching, fallback, and review limits

A successful response is cached at the edge for one hour (`Cache-Control: public, max-age=3600` and the Cache API). Each edge location refreshes about once an hour.

The Places API returns at most 5 reviews. The site shows those reviews unedited, in the order Google returns them, with the author’s name, photo, and profile link, plus Google Maps attribution. Reviews are not filtered by star rating. Showing the full review history later means upgrading to the Google Business Profile API.

If either variable is missing, or Google returns an error, `/api/reviews` responds with `{ "available": false }` and `Cache-Control: no-store`. The pages keep their existing static content and do not render an empty reviews block.

Run the function checks with `npm test`.

`npm run dev` serves the static Next.js app only. It does not run Pages Functions, so `/api/reviews` 404s in local Next and the reviews block stays hidden. On Cloudflare the function answers that route, including when the variables are not set yet.
