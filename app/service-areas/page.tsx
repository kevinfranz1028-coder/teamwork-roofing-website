import Link from 'next/link'
import CTABand from '@/components/CTABand'
import { PhoneLink, RouteSchema } from '@/components/SeoBlocks'
import { SERVED_CITIES } from '@/lib/service-area'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/service-areas/', {
  title: 'Service Areas — Kansas City Metro | Teamwork Roofing',
  description: 'Teamwork serves the Kansas City Metro with roofing and exterior services. Roof repair, roof replacement, gutters, siding, windows, and storm inspections across KS and MO.',
})

const sentences: Record<string, string> = {
  'Overland Park': 'Our office is on College Boulevard in Overland Park, and this is home base for roof replacement, repair, and storm inspections.',
  Olathe: 'We serve Olathe from the Overland Park office, including hail inspections and full roof replacements.',
  Lenexa: 'Lenexa homeowners can book the same roof, gutter, and siding work we do across Johnson County.',
  Leawood: 'We work in Leawood from our Overland Park office, including neighborhoods with HOA rules on shingle color.',
  Shawnee: 'Shawnee is part of the area we serve from Overland Park. A Shawnee city page is not published in this phase.',
  'Kansas City, KS': 'We have done storm-damage roof work in Kansas City, KS. A city page for it is not published in this phase.',
  'Kansas City, MO': 'Missouri city pages are on hold until licensing there is confirmed. Call and ask if we can schedule your street.',
  "Lee's Summit": 'Lee\'s Summit is on hold with the other Missouri pages until licensing is confirmed.',
}

export default function ServiceAreasPage() {
  return (
    <>
      <RouteSchema
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Service Areas', path: '/service-areas/' },
        ]}
      />
      <section className="section-padding bg-graphite">
        <div className="container-custom max-w-3xl">
          <h1 className="heading-1 mb-6">Service Areas — Kansas City Metro</h1>
          <p className="text-xl text-text-secondary mb-6">
            Teamwork Roofing Services works from one office at 8595 College Blvd, Suite 150-J, Overland Park, KS 66210. We do not have a second office in these cities.
          </p>
          <p className="text-text-secondary">
            If you do not see your city, call or text <PhoneLink />.
          </p>
        </div>
      </section>

      <section className="section-padding bg-raised">
        <div className="container-custom max-w-3xl space-y-8">
          {SERVED_CITIES.map((city) => (
            <article key={city.name}>
              <h2 className="heading-3 mb-2">
                {city.href ? (
                  <Link href={city.href} className="hover:text-teamwork-green">{city.name}</Link>
                ) : (
                  city.name
                )}
              </h2>
              <p className="text-text-secondary">{sentences[city.name]}</p>
            </article>
          ))}
        </div>
      </section>

      <CTABand title="Not sure if we serve your street?" subtitle="Call or text (913) 277-9925 and ask." />
    </>
  )
}
