import type { ReactNode } from 'react'
import { RouteSchema } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/gallery/', {
  title: 'Roofing Project Gallery | Teamwork Roofing Kansas City',
  description: 'Photos from Teamwork Roofing jobs in Kansas City, KS, Olathe, and Overland Park, including storm damage inspections and roof replacements.',
})

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <RouteSchema crumbs={[{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery/' }]} />
      {children}
    </>
  )
}
