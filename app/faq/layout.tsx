import type { ReactNode } from 'react'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/faq/')

export default function FaqLayout({ children }: { children: ReactNode }) {
  return children
}
