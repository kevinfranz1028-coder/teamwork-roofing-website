export interface ServedCity {
  name: string
  /** Null when the city page is not published in this phase. */
  href: string | null
}

/**
 * Shawnee and Kansas City, KS are later-phase pages.
 * Kansas City, MO and Lee's Summit stay unpublished until Missouri licensing is confirmed.
 */
export const SERVED_CITIES: ServedCity[] = [
  { name: 'Overland Park', href: '/overland-park-ks/' },
  { name: 'Olathe', href: '/olathe-ks/' },
  { name: 'Lenexa', href: '/lenexa-ks/' },
  { name: 'Leawood', href: '/leawood-ks/' },
  { name: 'Shawnee', href: null },
  { name: 'Kansas City, KS', href: null },
  { name: 'Kansas City, MO', href: null },
  { name: "Lee's Summit", href: null },
]

export const SERVICE_LINKS = [
  { name: 'Roof replacement', href: '/services/roof-replacement/' },
  { name: 'Roof repair', href: '/services/roof-repair/' },
  { name: 'Gutters', href: '/services/gutters/' },
  { name: 'Siding', href: '/services/siding/' },
  { name: 'Windows', href: '/services/windows/' },
]
