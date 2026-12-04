import type { ReactNode } from 'react'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { SERVED_CITIES, SERVICE_LINKS } from '@/lib/service-area'
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  breadcrumbSchema,
  cityServiceSchema,
  faqSchema,
  serviceSchema,
  type Crumb,
  type Faq,
} from '@/lib/schema'

export function PhoneLink({
  children,
  className = 'text-teamwork-green hover:underline',
}: {
  children?: ReactNode
  className?: string
}) {
  return (
    <a href={PHONE_TEL} className={className}>
      {children ?? PHONE_DISPLAY}
    </a>
  )
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-text-secondary mb-6">
      <ol className="flex flex-wrap gap-2">
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {last ? (
                <span aria-current="page">{crumb.name}</span>
              ) : (
                <Link href={crumb.path} className="hover:text-teamwork-green">
                  {crumb.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function linkKnownPhrases(answer: string) {
  const parts = answer.split(/(storm damage page|warranty page)/)
  return parts.map((part, index) => {
    if (part === 'storm damage page') {
      return <Link key={index} href="/storm/" className="text-teamwork-green hover:underline">storm damage page</Link>
    }
    if (part === 'warranty page') {
      return <Link key={index} href="/warranty/" className="text-teamwork-green hover:underline">warranty page</Link>
    }
    return <span key={index}>{part}</span>
  })
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="section-padding border-t border-line">
      <div className="container-custom max-w-3xl">
        <h2 className="heading-2 mb-8">Questions homeowners ask</h2>
        <div className="border-t border-line">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-line py-4" open>
              <summary className="cursor-pointer font-medium text-paper">{faq.q}</summary>
              <p className="mt-3 text-steel">{linkKnownPhrases(faq.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PageCta({
  title,
  primary,
  href = '/inspect/',
  secondary = `Call or text ${PHONE_DISPLAY}`,
}: {
  title?: string
  primary: string
  href?: string
  secondary?: string
}) {
  return (
    <div className="flex flex-col items-center gap-4">
      {title ? <h2 className="heading-3 text-center">{title}</h2> : null}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href={href} className="btn-primary text-center">
          {primary}
        </Link>
        <a href={PHONE_TEL} className="btn-secondary text-center">
          {secondary}
        </a>
      </div>
    </div>
  )
}

export function AreasWeServe() {
  return (
    <section className="section-padding border-t border-line">
      <div className="container-custom">
        <h2 className="heading-2 mb-6">Areas we serve</h2>
        <ul className="grid border-t border-line sm:grid-cols-2">
          {SERVED_CITIES.map((city) => (
            <li key={city.name} className="border-b border-line">
              {city.href ? (
                <Link href={city.href} className="flex items-center justify-between py-3 text-paper hover:text-steel">
                  {city.name}
                  <span aria-hidden="true">→</span>
                </Link>
              ) : (
                <span className="block py-3 text-steel">{city.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ServicesInCity({ city }: { city: string }) {
  return (
    <section className="section-padding border-t border-line">
      <div className="container-custom">
        <h2 className="heading-2 mb-6">Services in {city}</h2>
        <ul className="border-t border-line">
          {SERVICE_LINKS.map((service) => (
            <li key={service.href} className="border-b border-line">
              <Link href={service.href} className="flex items-center justify-between py-3 text-paper hover:text-steel">
                {service.name}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          <li className="border-b border-line">
            <Link href="/storm/" className="flex items-center justify-between py-3 text-paper hover:text-steel">
              Storm damage
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  )
}

export function RouteSchema({
  crumbs,
  faqs,
  serviceType,
  pagePath,
  cityName,
}: {
  crumbs: Crumb[]
  faqs?: Faq[]
  serviceType?: string
  pagePath?: string
  cityName?: string
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {faqs && faqs.length > 0 ? <JsonLd data={faqSchema(faqs)} /> : null}
      {serviceType && pagePath ? <JsonLd data={serviceSchema(serviceType, pagePath)} /> : null}
      {cityName && pagePath ? <JsonLd data={cityServiceSchema(cityName, pagePath)} /> : null}
    </>
  )
}
