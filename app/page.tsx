import Link from 'next/link'
import BeforeAfter from '@/components/BeforeAfter'
import BrandsWeInstall from '@/components/BrandsWeInstall'
import CTABand from '@/components/CTABand'
import ServiceIndex from '@/components/ServiceIndex'
import WorkImage from '@/components/WorkImage'
import { COMPARE_PAIRS, CREW_PHOTO, HERO } from '@/content/work'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/schema'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/', {
  title: 'Teamwork Roofing | Kansas City Roofing, Gutters & Siding',
  description: 'Overland Park roofing company serving the Kansas City metro. Roof replacement, repair, hail inspections, gutters, and siding. Lifetime workmanship warranty.',
})

const steps = [
  { n: '01', title: 'Contact', text: `Call ${PHONE_DISPLAY} or book online.` },
  { n: '02', title: 'Same-week inspection', text: 'On your roof within the same week whenever we can.' },
  { n: '03', title: 'Photo documentation', text: 'Every finding photographed, so you see what we see.' },
  { n: '04', title: 'Clear options', text: 'A written scope: repair or replace, priced before work begins.' },
  { n: '05', title: 'Expert installation', text: 'Installed, cleaned up, walked through with you.' },
]

const standards = [
  { mark: 'A', title: 'Documented', text: 'Photographs and a written scope before any work begins.' },
  { mark: 'B', title: 'Licensed and insured', text: 'Kansas license #26-004886.' },
  { mark: 'C', title: 'Warrantied', text: 'Lifetime workmanship warranty on our installation.' },
  { mark: 'D', title: 'Local', text: '8595 College Blvd, Suite 150-J, Overland Park.' },
]

export default function Home() {
  return (
    <>
      <section className="border-b border-line">
        <div className="grid lg:grid-cols-12">
          <div className="rise flex flex-col justify-center border-line px-4 py-14 sm:px-6 lg:col-span-5 lg:border-r lg:px-10 lg:py-20">
            <p className="label mb-6">Kansas City Metro — Exterior Systems</p>
            <h1 className="font-display text-[clamp(3rem,5.2vw,4.75rem)] font-medium leading-[0.92] tracking-[-0.045em] text-paper">
              Precision,<br />from deck<br />to ridge.
            </h1>
            <p className="mt-8 max-w-md text-base leading-relaxed text-steel md:text-lg">
              Roofing, gutters, and siding for Overland Park and the Kansas City metro. Roof replacement, repair, gutters, siding, and windows. Inspected the same week, documented in photos, scoped in writing.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/inspect/" className="text-sm text-paper underline decoration-[#1A6B28] underline-offset-4">
                Book Free Inspection
              </Link>
              <a href={PHONE_TEL} className="text-sm text-steel hover:text-paper">
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <figure className="relative min-h-[22rem] lg:col-span-7 lg:min-h-[36rem]">
            <WorkImage
              photo={HERO.garage}
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
            />
            <figcaption className="label absolute right-4 top-4 z-10 bg-graphite/80 px-2.5 py-1.5">
              Fig. 01 — Olathe, KS · Exterior refresh
            </figcaption>
          </figure>
        </div>

        <div className="grid border-t border-line sm:grid-cols-3">
          {[
            { photo: HERO.entry, caption: 'Fig. 01b — Olathe, KS · Entry' },
            { photo: HERO.side, caption: 'Fig. 01c — Olathe, KS · Side' },
            { photo: HERO.front, caption: 'Fig. 01d — Olathe, KS · Roof' },
          ].map((frame) => (
            <figure key={frame.caption} className="border-b border-line sm:border-b-0 sm:border-r sm:last:border-r-0">
              <WorkImage photo={frame.photo} className="aspect-[4/5] w-full object-cover sm:aspect-[4/3]" sizes="(max-width: 640px) 100vw, 33vw" />
              <figcaption className="label px-4 py-3">{frame.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-b border-line">
        <ul className="container-custom flex flex-wrap gap-x-8 gap-y-2 py-4 text-sm text-steel">
          <li>Lifetime workmanship warranty</li>
          <li>Kansas licensed #26-004886</li>
          <li>Licensed and insured</li>
          <li>Same-week inspections</li>
        </ul>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-12 max-w-3xl">
            <p className="label mb-4">§ 01 — The trades</p>
            <h2 className="heading-2">Six trades. One accountable crew.</h2>
          </div>
          <ServiceIndex />
        </div>
      </section>

      <section className="section-padding border-t border-line">
        <div className="container-custom">
          <p className="label mb-4">§ 02 — How it works</p>
          <h2 className="heading-2 max-w-3xl">A five-step sequence. Documented at every stage.</h2>
          <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step) => (
              <li key={step.n} className="bg-graphite p-4 md:p-5">
                <span className="numeral block" aria-hidden="true">{step.n}</span>
                <h3 className="mt-6 font-medium text-paper">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding border-t border-line">
        <div className="container-custom grid items-start gap-12 lg:grid-cols-12">
          <figure className="lg:col-span-6">
            <WorkImage
              photo={CREW_PHOTO}
              className="aspect-[4/3] w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <figcaption className="label mt-3">Fig. 03 — Olathe, KS · Installation</figcaption>
          </figure>
          <div className="lg:col-span-6">
            <p className="label mb-4">§ 03 — Why Teamwork</p>
            <h2 className="heading-2">Built to a standard you can check.</h2>
            <ol className="mt-8 border-t border-line">
              {standards.map((item) => (
                <li key={item.mark} className="grid grid-cols-[auto_1fr] gap-4 border-b border-line py-5">
                  <span className="label">{item.mark}</span>
                  <span>
                    <span className="block text-lg text-paper">{item.title}</span>
                    <span className="mt-1 block text-sm text-steel">{item.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <BrandsWeInstall variant="rule" />
      </section>

      <section className="section-padding border-t border-line" aria-labelledby="before-after-heading">
        <div className="container-custom">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="label mb-4">§ 04 — Recent work</p>
              <h2 id="before-after-heading" className="heading-2">Before / After.</h2>
            </div>
            <p className="max-w-sm text-sm text-steel">
              Drag the handle, or use the arrow keys. Before frames stay labeled as before.
            </p>
          </div>
          <BeforeAfter pairs={COMPARE_PAIRS} labelledBy="before-after-heading" />
          <p className="mt-8">
            <Link href="/gallery/" className="text-sm text-paper underline decoration-[#1A6B28] underline-offset-4">
              View the project gallery
            </Link>
          </p>
        </div>
      </section>

      <section className="section-padding border-t border-line">
        <div className="container-custom">
          <h2 className="heading-2 mb-8">Areas we serve</h2>
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'Overland Park', href: '/overland-park-ks/' },
              { name: 'Olathe', href: '/olathe-ks/' },
              { name: 'Lenexa', href: '/lenexa-ks/' },
              { name: 'Leawood', href: '/leawood-ks/' },
              { name: 'Shawnee' },
              { name: 'Kansas City, KS' },
              { name: 'Kansas City, MO' },
              { name: "Lee's Summit" },
              { name: 'All service areas', href: '/service-areas/' },
            ].map((area) => (
              <li key={area.name} className="bg-graphite">
                {area.href ? (
                  <Link href={area.href} className="flex items-center justify-between px-4 py-4 text-paper hover:text-steel">
                    {area.name}
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span className="block px-4 py-4 text-steel">{area.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABand title="Ready to Protect Your Home?" subtitle="Same-week inspections available. Book online or call now." />
    </>
  )
}
