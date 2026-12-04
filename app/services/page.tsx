import Link from 'next/link'
import PromiseStrip from '@/components/PromiseStrip'
import CTABand from '@/components/CTABand'
import { RouteSchema } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/services/', {
  title: 'Roofing & Exterior Services | Teamwork Roofing Kansas City',
  description: 'Complete roofing and exterior services: roof replacement, repair, gutters, siding, and windows for Kansas City Metro homes.',
})

const services = [
  {
    title: 'Roof Replacement',
    description: 'Complete roof replacement with premium materials and expert installation',
    features: ['Material options', 'Photo documentation', 'Clean site guarantee'],
    href: '/services/roof-replacement/',
  },
  {
    title: 'Roof Repair',
    description: 'Fast, professional repairs with honest repair vs replace guidance',
    features: ['Same-week service', 'Emergency response', 'Warranty backed'],
    href: '/services/roof-repair/',
  },
  {
    title: 'Gutters',
    description: 'Seamless gutters, gutter guards, and professional repair',
    features: ['Seamless installation', 'Guard options', 'Color matching'],
    href: '/services/gutters/',
  },
  {
    title: 'Siding',
    description: 'Siding installation and repair to protect and beautify your home',
    features: ['Multiple materials', 'Insulation options', 'Color selection'],
    href: '/services/siding/',
  },
  {
    title: 'Windows',
    description: 'Energy-efficient window replacement for comfort and savings',
    features: ['Energy efficiency', 'Professional install', 'Multiple styles'],
    href: '/services/windows/',
  },
]

const paths = [
  {
    title: 'Repair',
    text: 'Minor damage, isolated issues, or quick fixes',
    href: '/services/roof-repair/',
    label: 'Roof Repair',
  },
  {
    title: 'Replace',
    text: 'Age, widespread damage, or full upgrade',
    href: '/services/roof-replacement/',
    label: 'Roof Replacement',
  },
  {
    title: 'Storm Damage',
    text: 'Recent storm? We inspect roof, gutters, siding, and windows',
    href: '/storm/',
    label: 'Storm Help',
  },
]

export default function ServicesPage() {
  return (
    <>
      <RouteSchema crumbs={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }]} />
      <section className="section-padding border-b border-line">
        <div className="container-custom">
          <h1 className="heading-1 mb-6 max-w-3xl">Exterior Services Built on Teamwork</h1>
          <p className="mb-12 max-w-3xl text-xl text-steel">
            From roofing to windows, every service backed by our five promises: warranty, same-week inspection, clean sites, photo documentation, and flexible financing
          </p>
          <ol className="border-t border-line">
            {services.map((service, index) => (
              <li key={service.href} className="border-b border-line py-6">
                <div className="grid gap-4 md:grid-cols-[5rem_1fr_auto] md:items-start">
                  <span className="label">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h2 className="heading-4 mb-2">{service.title}</h2>
                    <p className="mb-3 text-steel">{service.description}</p>
                    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-steel-dim">
                      {service.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  <Link href={service.href} className="text-sm text-paper underline decoration-[#1A6B28] underline-offset-4">
                    Learn More →
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PromiseStrip />

      <section className="section-padding">
        <div className="container-custom">
          <h2 className="heading-2 mb-4">Which Service Fits You?</h2>
          <p className="mb-10 text-xl text-steel">Let us help you figure out what you need</p>
          <div className="grid gap-px border border-line bg-line md:grid-cols-3">
            {paths.map((path) => (
              <div key={path.title} className="bg-graphite p-6">
                <h3 className="heading-4 mb-3">{path.title}</h3>
                <p className="mb-4 text-steel">{path.text}</p>
                <Link href={path.href} className="text-paper underline decoration-[#1A6B28] underline-offset-4">
                  {path.label} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}
