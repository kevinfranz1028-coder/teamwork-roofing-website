import type { ReactNode } from 'react'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/gallery/')

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return children
}
