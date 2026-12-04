import CityHub from '@/components/CityHub'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/lenexa-ks/', {
  title: 'Lenexa Roofing Company | Teamwork Roofing Services',
  description: 'Teamwork Roofing Services provides roofing, gutters, siding, and windows in Lenexa, KS. Same-week inspections, photo-proof documentation, clean job sites, financing, and a Teamwork Warranty.',
})

export default function LenexaPage() {
  return <CityHub slug="lenexa-ks" />
}
