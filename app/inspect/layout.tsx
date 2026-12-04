import type { ReactNode } from 'react'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/inspect/')

export default function InspectLayout({ children }: { children: ReactNode }) {
  return children
}
