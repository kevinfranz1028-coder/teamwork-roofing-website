import { MetadataRoute } from 'next'

/**
 * robots.txt is baked at build time by the static export.
 *
 * Cloudflare Pages sets CF_PAGES_URL to a *.pages.dev hostname for every
 * build, including the production deploy that serves teamworkroofingkc.com.
 * Checking that variable closed the live site (User-agent: * / Disallow: /).
 * Preview branches stay closed. Production (main), local, and CI builds allow
 * crawling and advertise the sitemap. Kevin approved opening the production
 * site to Google.
 */
export default function robots(): MetadataRoute.Robots {
  const branch = process.env.CF_PAGES_BRANCH
  const isPreviewBranch = Boolean(branch && branch !== 'main')

  if (isPreviewBranch) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    }
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://teamworkroofingkc.com/sitemap.xml',
  }
}
