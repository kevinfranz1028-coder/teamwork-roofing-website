import type { ReactNode } from 'react'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/projects/')

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return children
}
