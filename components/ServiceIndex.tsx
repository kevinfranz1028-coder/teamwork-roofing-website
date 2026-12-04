'use client'

import { useState } from 'react'
import Link from 'next/link'
import WorkImage from '@/components/WorkImage'
import { SERVICE_FIGURES, type WorkPhoto } from '@/content/work'

const services: {
  number: string
  title: string
  description: string
  href: string
  photo: WorkPhoto
  figure: string
}[] = [
  {
    number: '01',
    title: 'Roof Replacement',
    description: 'Full tear-off and a new roof system, installed to manufacturer specification.',
    href: '/services/roof-replacement/',
    photo: SERVICE_FIGURES.replacement,
    figure: 'Olathe, KS · Roof',
  },
  {
    number: '02',
    title: 'Roof Repair',
    description: 'Leaks, missing shingles, and aging details, repaired and photographed.',
    href: '/services/roof-repair/',
    photo: SERVICE_FIGURES.repair,
    figure: 'Kansas City, KS · Repair',
  },
  {
    number: '03',
    title: 'Gutters',
    description: 'Seamless gutters, guards, and downspouts, fitted to the house.',
    href: '/services/gutters/',
    photo: SERVICE_FIGURES.gutters,
    figure: 'Overland Park, KS · Gutters',
  },
  {
    number: '04',
    title: 'Siding',
    description: 'Vinyl, fiber cement, and composite siding.',
    href: '/services/siding/',
    photo: SERVICE_FIGURES.siding,
    figure: 'Olathe, KS · Exterior',
  },
  {
    number: '05',
    title: 'Windows',
    description: 'Replacement windows, installed and weather-sealed.',
    href: '/services/windows/',
    photo: SERVICE_FIGURES.windows,
    figure: 'Kansas City, KS · Windows',
  },
  {
    number: '06',
    title: 'Storm Damage',
    description: 'A written scope and photos of what the storm did. We can meet your adjuster on site.',
    href: '/storm/',
    photo: SERVICE_FIGURES.storm,
    figure: 'Basehor, KS · Hail',
  },
]

export default function ServiceIndex() {
  const [active, setActive] = useState(0)
  const current = services[active]

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12">
      <figure className="lg:col-span-5">
        <div className="overflow-hidden border border-line bg-raised">
          <WorkImage
            photo={current.photo}
            className="aspect-[4/5] w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
        <figcaption className="label mt-3">Fig. 02 — {current.figure}</figcaption>
      </figure>

      <div className="lg:col-span-7">
        <ol className="border-t border-line">
          {services.map((service, index) => {
            const selected = index === active
            return (
              <li key={service.href} className="border-b border-line">
                <Link
                  href={service.href}
                  className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-4 py-5"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  aria-current={selected ? 'true' : undefined}
                >
                  <span className="label pt-1">{service.number}</span>
                  <span>
                    <span className={`block font-display text-2xl tracking-tight md:text-3xl ${selected ? 'text-paper' : 'text-steel group-hover:text-paper'}`}>
                      {service.title}
                    </span>
                    <span className={`mt-1 block max-w-xl text-sm leading-relaxed text-steel ${selected ? '' : 'max-h-0 overflow-hidden md:max-h-none md:overflow-visible'}`}>
                      {service.description}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-steel group-hover:text-paper">→</span>
                </Link>
              </li>
            )
          })}
        </ol>
        <p className="label mt-4">Hover a row — figure 02 swaps to that service&apos;s job photo.</p>
      </div>
    </div>
  )
}
