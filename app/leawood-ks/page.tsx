import CityHub from '@/components/CityHub'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/leawood-ks/', {
  title: 'Leawood Roofing Company | Teamwork Roofing Services',
  description: 'Teamwork Roofing Services provides roofing, gutters, siding, and windows in Leawood, KS. Same-week inspections, photo-proof documentation, clean job sites, financing, and a Teamwork Warranty.',
})

export default function LeawoodPage() {
  return <CityHub slug="leawood-ks" />
}
