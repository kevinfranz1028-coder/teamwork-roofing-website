import Link from 'next/link'
import { FiCheckCircle } from 'react-icons/fi'
import PromiseStrip from '@/components/PromiseStrip'
import CTABand from '@/components/CTABand'
import NeighborhoodsSection from '@/components/NeighborhoodsSection'
import TrustBlock from '@/components/TrustBlock'
import { cities } from '@/content/cities'
import { RouteSchema } from '@/components/SeoBlocks'

const services = [
  { title: 'Roof Repair', href: '/services/roof-repair/' },
  { title: 'Roof Replacement', href: '/services/roof-replacement/' },
  { title: 'Storm Damage', href: '/storm/' },
  { title: 'Gutters', href: '/services/gutters/' },
  { title: 'Siding', href: '/services/siding/' },
  { title: 'Windows', href: '/services/windows/' },
]

export default function CityHub({ slug }: { slug: 'leawood-ks' | 'lenexa-ks' }) {
  const cityData = cities[slug]
  const processSteps = [
    { number: '01', title: 'Same-Week Inspection', description: `We schedule and arrive fast in ${cityData.cityName}` },
    { number: '02', title: 'Photo Documentation', description: 'Every detail captured and shared with you' },
    { number: '03', title: 'Clear Options', description: 'Honest choices and pricing — no pressure' },
    { number: '04', title: 'Expert Installation', description: 'Professional work with clean site practices' },
    { number: '05', title: 'Teamwork Warranty', description: 'Backed by our partnership commitment' },
  ]

  return (
    <>
      <RouteSchema
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Service Areas', path: '/service-areas/' },
          { name: cityData.cityName, path: `/${slug}/` },
        ]}
        faqs={cityData.faqs.map(({ q, a }) => ({ q, a }))}
        cityName={cityData.cityName}
        pagePath={`/${slug}/`}
      />

      <section className="section-padding border-b border-line">
        <div className="container-custom max-w-4xl">
          <p className="label mb-4">{cityData.cityName}, {cityData.state}</p>
          <h1 className="heading-1 mb-6">
            Roofing & Exteriors in {cityData.cityName}, {cityData.state} — Built on Teamwork. Backed by Trust.
          </h1>
          <p className="mb-8 text-xl text-steel">{cityData.hub.intro}</p>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/inspect/" className="btn-primary">Book Free Inspection</Link>
            <Link href="/contact/" className="btn-secondary">Contact Us</Link>
          </div>
          <p className="mb-6 text-sm text-steel">
            Looking for a roofer in {cityData.cityName}? Start with a same-week inspection.
          </p>
          <ul className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-xs uppercase tracking-[0.14em] text-steel">
            <li>Licensed and insured</li>
            <li>Photo-Proof Inspection</li>
            <li>Clean Site Guarantee</li>
            <li>Same-Week Inspections</li>
            <li>Financing Options</li>
          </ul>
          <div className="flex flex-wrap gap-6 text-steel">
            <a href={`tel:${cityData.phone}`} className="hover:text-paper">Call: {cityData.phone}</a>
            <a href={`sms:${cityData.phone}`} className="hover:text-paper">Text: {cityData.phone}</a>
          </div>
        </div>
      </section>

      <section className="section-padding border-b border-line">
        <div className="container-custom">
          <h2 className="heading-2 mb-4">Our Services in {cityData.cityName}</h2>
          <p className="mb-8 max-w-3xl text-steel">
            Roof repair, roof replacement, and exterior upgrades—done with clear communication, clean job sites, and photo documentation.
          </p>
          <ol className="border-t border-line">
            {services.map((service, index) => (
              <li key={service.href} className="border-b border-line">
                <Link href={service.href} className="flex items-baseline justify-between gap-4 py-5 text-paper hover:text-steel">
                  <span className="label">{String(index + 1).padStart(2, '0')}</span>
                  <span className="flex-1 font-display text-2xl">{service.title}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PromiseStrip />

      <section className="section-padding border-b border-line">
        <div className="container-custom">
          <h2 className="heading-2 mb-4">The Teamwork Process</h2>
          <p className="mb-10 text-xl text-steel">Five steps, five promises</p>
          <ol className="grid gap-px border border-line bg-line md:grid-cols-5">
            {processSteps.map((step) => (
              <li key={step.number} className="bg-graphite p-4">
                <span className="numeral block text-[clamp(3rem,6vw,4.5rem)]">{step.number}</span>
                <h3 className="mt-4 font-medium text-paper">{step.title}</h3>
                <p className="mt-2 text-sm text-steel">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <NeighborhoodsSection city={cityData.cityName} neighborhoods={cityData.neighborhoods} />

      <section className="section-padding border-b border-line">
        <div className="container-custom max-w-3xl">
          <h3 className="heading-3 mb-6">{cityData.localProof.title}</h3>
          <ul className="mb-4 space-y-3">
            {cityData.localProof.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start">
                <FiCheckCircle className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-steel" />
                <span className="text-steel">{bullet}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-steel-dim">{cityData.localProof.disclaimer}</p>
        </div>
      </section>

      <section className="border-b border-line py-6">
        <div className="container-custom">
          <p className="text-sm text-steel">
            <Link href="/service-areas/" className="hover:text-paper">
              Serving more than {cityData.cityName}? View Kansas City Metro coverage →
            </Link>
          </p>
        </div>
      </section>

      <section className="section-padding border-b border-line">
        <div className="container-custom">
          <h2 className="heading-2 mb-10">Why Choose Teamwork Roofing in {cityData.cityName}</h2>
          <TrustBlock />
        </div>
      </section>

      <section className="section-padding border-b border-line">
        <div className="container-custom">
          <h2 className="heading-2 mb-10">{cityData.cityName} Roofing FAQ</h2>
          <div className="max-w-3xl space-y-4">
            {cityData.faqs.map((faq) => (
              <div key={faq.q} className="border-b border-line pb-4">
                <h3 className="mb-2 font-medium text-paper">{faq.q}</h3>
                <p className="text-sm text-steel">
                  {faq.link ? (
                    <>
                      {faq.a.split(faq.link.text)[0]}
                      <Link href={faq.link.href} className="text-paper underline decoration-[#1A6B28] underline-offset-4">
                        {faq.link.text}
                      </Link>
                      {faq.a.split(faq.link.text)[1]}
                    </>
                  ) : (
                    faq.a
                  )}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8">
            <Link href="/faq/" className="text-paper underline decoration-[#1A6B28] underline-offset-4">
              View All FAQs →
            </Link>
          </p>
        </div>
      </section>

      <CTABand title={`Ready to Get Started in ${cityData.cityName}?`} subtitle="Book your same-week inspection or get a quick estimate today" />
    </>
  )
}
