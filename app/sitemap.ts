import { execSync } from 'child_process'
import fs from 'fs'
import { MetadataRoute } from 'next'

const baseUrl = 'https://teamworkroofingkc.com'

const pages: { path: string; file: string }[] = [
  { path: '/', file: 'app/page.tsx' },
  { path: '/services/', file: 'app/services/page.tsx' },
  { path: '/services/roof-replacement/', file: 'app/services/roof-replacement/page.tsx' },
  { path: '/services/roof-repair/', file: 'app/services/roof-repair/page.tsx' },
  { path: '/services/gutters/', file: 'app/services/gutters/page.tsx' },
  { path: '/services/siding/', file: 'app/services/siding/page.tsx' },
  { path: '/services/windows/', file: 'app/services/windows/page.tsx' },
  { path: '/storm/', file: 'app/storm/page.tsx' },
  { path: '/overland-park-ks/', file: 'app/overland-park-ks/page.tsx' },
  { path: '/olathe-ks/', file: 'app/olathe-ks/page.tsx' },
  { path: '/lenexa-ks/', file: 'app/lenexa-ks/page.tsx' },
  { path: '/leawood-ks/', file: 'app/leawood-ks/page.tsx' },
  { path: '/service-areas/', file: 'app/service-areas/page.tsx' },
  { path: '/about/', file: 'app/about/page.tsx' },
  { path: '/gallery/', file: 'app/gallery/page.tsx' },
  { path: '/reviews/', file: 'app/reviews/page.tsx' },
  { path: '/financing/', file: 'app/financing/page.tsx' },
  { path: '/warranty/', file: 'app/warranty/page.tsx' },
  { path: '/materials/', file: 'app/materials/page.tsx' },
  { path: '/faq/', file: 'app/faq/page.tsx' },
  { path: '/contact/', file: 'app/contact/page.tsx' },
]

function lastModified(file: string): Date {
  try {
    const iso = execSync(`git log -1 --format=%cI -- ${file}`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    if (iso) return new Date(iso)
  } catch {
    // git is unavailable in some builds. Use this file's own timestamp.
  }
  return fs.statSync(file).mtime
}

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${baseUrl}${page.path === '/' ? '/' : page.path}`,
    lastModified: lastModified(page.file),
  }))
}
