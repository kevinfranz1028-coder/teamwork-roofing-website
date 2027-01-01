import Link from 'next/link'
import Image from 'next/image'
import { FiInstagram, FiLinkedin } from 'react-icons/fi'
import { SERVED_CITIES } from '@/lib/service-area'
import { PHONE_DISPLAY, PHONE_TEL, REVIEW_URL } from '@/lib/schema'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-graphite">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div>
            <Link href="/" className="mb-4 inline-flex items-center gap-3">
              <Image
                src="/brand/teamwork-logo-metallic.png"
                alt="Teamwork Roofing Services"
                width={320}
                height={320}
                className="h-12 w-12 object-contain"
              />
            </Link>
            <p className="mb-4 text-steel">
              Built on Teamwork. Backed by Trust.
            </p>
            <div className="space-y-2 text-steel">
              <p>8595 College Blvd</p>
              <p>Suite 150-J</p>
              <p>Overland Park, KS 66210</p>
              <p>
                <a href={PHONE_TEL} className="text-paper hover:text-steel">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p className="text-sm">Kansas licensed roofing contractor, license #26-004886</p>
              <p className="text-sm">Licensed and insured</p>
              <p>
                <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                  Leave us a Google review
                </a>
              </p>
            </div>
            <div className="mt-4 flex space-x-4">
              <a href="https://www.facebook.com/TeamworkRoofingKC" target="_blank" rel="noopener" className="text-steel hover:text-paper" aria-label="Teamwork Roofing on Facebook">
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span className="sr-only">Teamwork Roofing on Facebook</span>
              </a>
              <a href="#" className="text-steel hover:text-paper" aria-label="Instagram">
                <FiInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-steel hover:text-paper" aria-label="LinkedIn">
                <FiLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="label mb-4">Services</h2>
            <ul className="space-y-2">
              <li><Link href="/services/roof-replacement/" className="text-steel hover:text-paper">Roof Replacement</Link></li>
              <li><Link href="/services/roof-repair/" className="text-steel hover:text-paper">Roof Repair</Link></li>
              <li><Link href="/services/gutters/" className="text-steel hover:text-paper">Gutters</Link></li>
              <li><Link href="/services/siding/" className="text-steel hover:text-paper">Siding</Link></li>
              <li><Link href="/services/windows/" className="text-steel hover:text-paper">Windows</Link></li>
              <li><Link href="/storm/" className="text-steel hover:text-paper">Storm Damage Inspection</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="label mb-4">Company</h2>
            <ul className="space-y-2">
              <li><Link href="/about/" className="text-steel hover:text-paper">About Us</Link></li>
              <li><Link href="/gallery/" className="text-steel hover:text-paper">Projects</Link></li>
              <li><Link href="/reviews/" className="text-steel hover:text-paper">Reviews</Link></li>
              <li><Link href="/materials/" className="text-steel hover:text-paper">Materials & Brands</Link></li>
              <li><Link href="/financing/" className="text-steel hover:text-paper">Financing</Link></li>
              <li><Link href="/warranty/" className="text-steel hover:text-paper">Warranty</Link></li>
              <li><Link href="/faq/" className="text-steel hover:text-paper">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="label mb-4">Get Started</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/inspect/" className="text-steel hover:text-paper">
                  Book Free Inspection
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-steel hover:text-paper">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="label mb-4">Areas we serve</h2>
            <ul className="space-y-2">
              {SERVED_CITIES.map((city) => (
                <li key={city.name}>
                  {city.href ? (
                    <Link href={city.href} className="text-steel hover:text-paper">
                      {city.name}
                    </Link>
                  ) : (
                    <span className="text-steel">{city.name}</span>
                  )}
                </li>
              ))}
              <li className="mt-3">
                <Link href="/service-areas/" className="text-paper hover:text-steel">
                  View All Areas →
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-xs text-steel-dim">
              Serving the full Kansas City Metro — KCK, KCMO, Johnson County, and nearby areas
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <p className="text-sm text-steel-dim">
              &copy; {new Date().getFullYear()} Teamwork Roofing Services LLC. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy/" className="text-steel-dim hover:text-paper">Privacy Policy</Link>
              <Link href="/terms/" className="text-steel-dim hover:text-paper">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
