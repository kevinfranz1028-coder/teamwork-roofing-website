'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/schema'

const serviceLinks = [
  { href: '/services/', label: 'All Services' },
  { href: '/services/roof-replacement/', label: 'Roof Replacement' },
  { href: '/services/roof-repair/', label: 'Roof Repair' },
  { href: '/services/gutters/', label: 'Gutters' },
  { href: '/services/siding/', label: 'Siding' },
  { href: '/services/windows/', label: 'Windows' },
  { href: '/storm/', label: 'Storm Damage' },
]

const areaLinks = [
  { href: '/overland-park-ks/', label: 'Overland Park' },
  { href: '/olathe-ks/', label: 'Olathe' },
  { href: '/lenexa-ks/', label: 'Lenexa' },
  { href: '/leawood-ks/', label: 'Leawood' },
  { href: '/service-areas/', label: 'All service areas' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [areasOpen, setAreasOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const close = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-graphite/95 backdrop-blur-md">
      <div className="container-custom">
        <div className="flex h-[4.5rem] items-center gap-3 lg:h-20">
          <Link href="/" className="mr-auto flex items-center gap-2.5 shrink-0" onClick={close}>
            <Image
              src="/brand/teamwork-logo-metallic.png"
              alt="Teamwork Roofing Services"
              width={320}
              height={320}
              priority
              className="h-10 w-10 object-contain md:h-11 md:w-11"
            />
            <span className="hidden font-mono text-[0.62rem] uppercase leading-tight tracking-[0.16em] text-steel sm:block">
              Teamwork
              <span className="block">Roofing Services</span>
            </span>
          </Link>

          <nav className="hidden shrink-0 items-center xl:flex" aria-label="Primary">
            <DesktopMenu
              label="Services"
              open={servicesOpen}
              setOpen={setServicesOpen}
              links={serviceLinks}
            />
            <Link href="/storm/" className="nav-link">Storm Damage</Link>
            <DesktopMenu
              label="Service Areas"
              open={areasOpen}
              setOpen={setAreasOpen}
              links={areaLinks}
              href="/service-areas/"
            />
            <Link href="/financing/" className="nav-link">Financing</Link>
            <Link href="/warranty/" className="nav-link">Warranty</Link>
            <Link href="/gallery/" className="nav-link">Gallery</Link>
            <Link href="/reviews/" className="nav-link">Reviews</Link>
            <Link href="/faq/" className="nav-link">FAQ</Link>
            <Link href="/contact/" className="nav-link">Contact</Link>
          </nav>

          <a href={PHONE_TEL} className="hidden whitespace-nowrap text-sm tracking-wide text-paper hover:text-steel lg:inline">
            {PHONE_DISPLAY}
          </a>
          <a href={PHONE_TEL} className="whitespace-nowrap text-xs tracking-wide text-paper lg:hidden" aria-label={`Call ${PHONE_DISPLAY}`}>
            {PHONE_DISPLAY}
          </a>
          <Link href="/inspect/" className="btn-primary px-3 py-2 text-sm md:px-5">
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Inspection</span>
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-paper xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav id="mobile-nav" className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-line bg-graphite xl:hidden" aria-label="Mobile">
          <div className="container-custom flex flex-col py-4">
            {serviceLinks.map((link) => (
              <Link key={link.href + link.label} href={link.href} onClick={close} className="border-b border-line py-3 text-paper">
                {link.label}
              </Link>
            ))}
            {areaLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={close} className="border-b border-line py-3 text-paper">
                {link.label}
              </Link>
            ))}
            <Link href="/financing/" onClick={close} className="border-b border-line py-3 text-paper">Financing</Link>
            <Link href="/warranty/" onClick={close} className="border-b border-line py-3 text-paper">Warranty</Link>
            <Link href="/gallery/" onClick={close} className="border-b border-line py-3 text-paper">Gallery</Link>
            <Link href="/reviews/" onClick={close} className="border-b border-line py-3 text-paper">Reviews</Link>
            <Link href="/faq/" onClick={close} className="border-b border-line py-3 text-paper">FAQ</Link>
            <Link href="/about/" onClick={close} className="border-b border-line py-3 text-paper">About</Link>
            <Link href="/contact/" onClick={close} className="border-b border-line py-3 text-paper">Contact</Link>
            <a href={PHONE_TEL} className="py-4 text-paper">{PHONE_DISPLAY}</a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}

function DesktopMenu({
  label,
  open,
  setOpen,
  links,
  href,
}: {
  label: string
  open: boolean
  setOpen: (open: boolean) => void
  links: { href: string; label: string }[]
  href?: string
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      {href ? (
        <Link href={href} className="nav-link inline-flex items-center gap-1" aria-expanded={open}>
          {label}
          <FiChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </Link>
      ) : (
        <button
          type="button"
          className="nav-link inline-flex items-center gap-1"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {label}
          <FiChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      )}
      {open ? (
        <div className="absolute left-0 top-full z-20 min-w-[15rem] border border-line bg-raised py-2 shadow-none">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-4 py-2.5 text-sm text-paper hover:bg-graphite hover:text-steel"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  )
}
