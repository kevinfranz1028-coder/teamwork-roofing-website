import type { ReactNode } from 'react'
import { RouteSchema } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/contact/', {
  title: 'Contact Teamwork Roofing | Call or Text (913) 277-9925',
  description: 'Call or text Teamwork Roofing Services at (913) 277-9925 or book an inspection. Office at 8595 College Blvd, Suite 150-J, Overland Park, KS.',
})

export default function ContactLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <RouteSchema crumbs={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact/' }]} />
      {children}
    </>
  )
}
