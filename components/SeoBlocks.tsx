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
    <section className="section-padding bg-light-bg">
      <div className="container-custom max-w-3xl">
        <h2 className="heading-2 mb-8">Questions homeowners ask</h2>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="card group" open>
              <summary className="font-semibold cursor-pointer">{faq.q}</summary>
              <p className="text-text-secondary mt-3">{linkKnownPhrases(faq.a)}</p>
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
    <section className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="heading-2 mb-6 text-center">Areas we serve</h2>
        <ul className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {SERVED_CITIES.map((city) => (
            <li key={city.name}>
              {city.href ? (
                <Link href={city.href} className="px-4 py-2 rounded-full border border-light-border hover:border-teamwork-green hover:text-teamwork-green">
                  {city.name}
                </Link>
              ) : (
                <span className="px-4 py-2 rounded-full border border-light-border text-text-secondary">{city.name}</span>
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
    <section className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="heading-2 mb-6 text-center">Services in {city}</h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {SERVICE_LINKS.map((service) => (
            <li key={service.href}>
              <Link href={service.href} className="px-4 py-2 rounded-full border border-light-border hover:border-teamwork-green hover:text-teamwork-green">
                {service.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/storm/" className="px-4 py-2 rounded-full border border-light-border hover:border-teamwork-green hover:text-teamwork-green">
              Storm damage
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
