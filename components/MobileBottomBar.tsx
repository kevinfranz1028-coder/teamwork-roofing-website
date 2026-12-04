'use client'

import Link from 'next/link'
import { FiPhone, FiCalendar } from 'react-icons/fi'

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-graphite lg:hidden">
      <div className="grid grid-cols-2 gap-2 p-2">
        <a
          href="tel:+19132779925"
          className="flex min-h-[44px] items-center justify-center gap-1.5 border border-steel px-2 py-3 text-sm font-medium text-paper"
          aria-label="Call (913) 277-9925"
        >
          <FiPhone className="h-5 w-5 flex-shrink-0" />
          <span className="hidden sm:inline">Call (913) 277-9925</span>
          <span className="sm:hidden">Call</span>
        </a>

        <Link
          href="/inspect/"
          className="btn-primary min-h-[44px] gap-1.5 px-2 py-3 text-sm"
          aria-label="Book Free Inspection"
        >
          <FiCalendar className="h-5 w-5 flex-shrink-0" />
          <span className="hidden sm:inline">Book Inspection</span>
          <span className="sm:hidden">Book</span>
        </Link>
      </div>
    </div>
  )
}
