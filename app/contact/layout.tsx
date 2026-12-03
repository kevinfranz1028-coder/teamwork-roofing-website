import type { ReactNode } from 'react'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/contact/')

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children
}
