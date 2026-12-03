import Link from 'next/link'
import Image from 'next/image'
import { FiFacebook, FiInstagram, FiLinkedin } from 'react-icons/fi'
import { SERVED_CITIES } from '@/lib/service-area'
import { PHONE_DISPLAY, PHONE_TEL, REVIEW_URL } from '@/lib/schema'

export default function Footer() {
  return (
    <footer className="bg-light-surface border-t border-light-border">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/teamwork-roofing-logo.png"
                alt="Teamwork Roofing Services"
                width={250}
                height={194}
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-text-secondary mb-4">
              Built on Teamwork. Backed by Trust.
            </p>
            <div className="space-y-2 text-text-secondary">
              <p>8595 College Blvd</p>
              <p>Suite 150-J</p>
              <p>Overland Park, KS 66210</p>
              <p>
                <a href={PHONE_TEL} className="hover:text-teamwork-green transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p className="text-sm">Kansas licensed roofing contractor, license #26-004886</p>
              <p>
                <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="hover:text-teamwork-green transition-colors">
                  Leave us a Google review
                </a>
              </p>
            </div>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-text-secondary hover:text-teamwork-green transition-colors">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-secondary hover:text-teamwork-green transition-colors">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-secondary hover:text-teamwork-green transition-colors">
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services/roof-replacement/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Roof Replacement
                </Link>
              </li>
              <li>
                <Link href="/services/roof-repair/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Roof Repair
                </Link>
              </li>
              <li>
                <Link href="/services/gutters/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Gutters
                </Link>
              </li>
              <li>
                <Link href="/services/siding/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Siding
                </Link>
              </li>
              <li>
                <Link href="/services/windows/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Windows
                </Link>
              </li>
              <li>
                <Link href="/storm/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Storm Damage Inspection
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/reviews/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/materials/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Materials & Brands
                </Link>
              </li>
              <li>
                <Link href="/financing/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Financing
                </Link>
              </li>
              <li>
                <Link href="/warranty/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Warranty
                </Link>
              </li>
              <li>
                <Link href="/faq/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Started */}
          <div>
            <h4 className="font-semibold mb-4">Get Started</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/inspect/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Book Free Inspection
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-text-secondary hover:text-teamwork-green transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-semibold mb-4">Areas we serve</h4>
            <ul className="space-y-2">
              {SERVED_CITIES.map((city) => (
                <li key={city.name}>
                  {city.href ? (
                    <Link href={city.href} className="text-text-secondary hover:text-teamwork-green transition-colors">
                      {city.name}
                    </Link>
                  ) : (
                    <span className="text-text-secondary">{city.name}</span>
                  )}
                </li>
              ))}
              <li className="mt-3">
                <Link href="/service-areas/" className="text-teamwork-green hover:text-teamwork-green-dark transition-colors font-medium">
                  View All Areas →
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-xs text-text-muted">
                Serving the full Kansas City Metro — KCK, KCMO, Johnson County, and nearby areas
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-light-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-text-muted">
              &copy; {new Date().getFullYear()} Teamwork Roofing Services LLC. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy/" className="text-text-muted hover:text-teamwork-green transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms/" className="text-text-muted hover:text-teamwork-green transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
