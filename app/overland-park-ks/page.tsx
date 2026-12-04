import Link from 'next/link'
import GoogleReviews from '@/components/GoogleReviews'
import { FaqList, PageCta, PhoneLink, RouteSchema, ServicesInCity } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'
import type { Faq } from '@/lib/schema'

export const metadata = withCanonical('/overland-park-ks/', {
  title: 'Overland Park Roofing Contractor | Teamwork Roofing',
  description: 'Overland Park roofing contractor on College Blvd. Roof replacement, repair, hail damage inspections, gutters, and siding. Lifetime workmanship warranty.',
})

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Service Areas', path: '/service-areas/' },
  { name: 'Overland Park', path: '/overland-park-ks/' },
]

const faqs: Faq[] = [
  { q: 'Do you serve all of Overland Park?', a: 'Yes. We serve homeowners across Overland Park, from Old Overland Park to the newer neighborhoods in the south part of the city.' },
  { q: 'Where is your office?', a: 'We are at 8595 College Blvd, Suite 150-J, Overland Park, KS 66210.' },
  { q: 'How fast can you inspect my roof?', a: 'We schedule inspections the same week you call whenever we can. If you have an active leak, call or text (913) 277-9925 right away.' },
  { q: 'Can you inspect my roof after hail or wind?', a: 'Yes. We inspect the full exterior and give you photos and a written scope. We can be on site when your adjuster visits if you ask us to.' },
  { q: 'Are you licensed in Kansas?', a: 'Yes. Teamwork Roofing Services LLC is a Kansas licensed roofing contractor, license #26-004886.' },
  { q: 'Do you handle permits in Overland Park?', a: 'Yes. We handle the permit paperwork required for the work.' },
  { q: 'Do you offer financing?', a: 'Financing options are available. Ask us when you book your inspection.' },
]

export default function OverlandParkPage() {
  return (
    <>
      <RouteSchema crumbs={crumbs} faqs={faqs} cityName="Overland Park" pagePath="/overland-park-ks/" />

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h1 className="heading-1 mb-6">Roofing Contractor in Overland Park, KS</h1>
          <p className="text-lg text-text-secondary mb-8">
            Teamwork Roofing Services is an Overland Park roofing company with an office on College Boulevard at 8595 College Blvd, Suite 150-J. We replace and repair roofs, inspect after hail and wind, and install gutters and siding for homeowners across Overland Park and the rest of Johnson County. When you call, you are talking to a local team, not a call center, and we schedule inspections the same week whenever we can.
          </p>
          <PageCta primary="Book an Overland Park Roof Inspection" />
        </div>
      </section>

      <GoogleReviews max={5} heading="What homeowners say on Google" />

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Roofing for Overland Park homes</h2>
          <p className="text-text-secondary">
            Overland Park is large and varied, and the roofing needs vary with it. Older neighborhoods in the northern part of the city, such as Old Overland Park, often have homes that have been re-roofed once or twice already. Those roofs need a careful tear-off and a good look at the decking underneath. Newer subdivisions farther south, such as Nottingham by the Green, Deer Creek, Wilshire by the Lake, and the neighborhoods around Stanley, tend to have architectural shingles, larger rooflines, and more valleys and penetrations, which means more places for flashing to fail. We have worked across these kinds of homes, and we bring the same process to each one.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">What we do in Overland Park</h2>
          <ul className="space-y-3 text-text-secondary">
            <li><Link href="/services/roof-replacement/" className="text-teamwork-green hover:underline">Roof replacement</Link>. Full tear-off, deck check, new underlayment, flashing, ventilation, and shingles from GAF, CertainTeed, Owens Corning, Malarkey, TAMKO, or IKO.</li>
            <li><Link href="/services/roof-repair/" className="text-teamwork-green hover:underline">Roof repair</Link>. Leaks, flashing, vent boots, missing shingles, and storm damage that can be repaired.</li>
            <li><Link href="/storm/" className="text-teamwork-green hover:underline">Hail and storm damage</Link>. A full exterior inspection with photos and a written scope you can share with your insurer.</li>
            <li><Link href="/services/gutters/" className="text-teamwork-green hover:underline">Gutters</Link>. Seamless gutters, guards, and repairs.</li>
            <li><Link href="/services/siding/" className="text-teamwork-green hover:underline">Siding</Link>. Vinyl, fiber cement, and composite siding installation and repair.</li>
          </ul>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Hail, wind, and what to do about it</h2>
          <p className="text-text-secondary">
            Overland Park gets its share of severe spring weather. After a storm, damage to shingles, gutters, and siding is often hard to spot from the ground, so we inspect the whole exterior and photograph what we find. If you decide to file an insurance claim, we can provide a written scope and estimate for your insurer, and we can be there when the adjuster visits if you want us there. We are not public adjusters and we do not negotiate claims, interpret policies, or waive deductibles. Read more on our <Link href="/storm/" className="text-teamwork-green hover:underline">storm damage page</Link>.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">How an inspection works</h2>
          <p className="text-text-secondary">
            We arrive with the equipment to inspect the roof, take photos of every slope, and write up what we see. You get a clear explanation of whether your roof needs repair, replacement, or nothing at all right now. If you want a price, we send an itemized written estimate. There is no pressure to decide on the spot. Inspections are free.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">What clean-site practices means at your house</h2>
          <p className="text-text-secondary">
            Your yard, flower beds, and driveway matter to us. We tarp landscaping, protect what we can around the house, clean up every day, and use magnetic sweeps to pick up nails. At the end of the job we walk through the work with you.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Permits, warranty, and financing</h2>
          <p className="text-text-secondary">
            We handle the permit paperwork the city requires. Our installation work is covered by our lifetime workmanship warranty, and manufacturer warranties apply to the shingles and other products. See our <Link href="/warranty/" className="text-teamwork-green hover:underline">warranty page</Link>. If you would like to spread out the cost of a larger project, ask about <Link href="/financing/" className="text-teamwork-green hover:underline">financing</Link>.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">See our work</h2>
          <p className="text-text-secondary">
            Our <Link href="/gallery/" className="text-teamwork-green hover:underline">project gallery</Link> includes a roof project in Overland Park along with jobs from around the metro. The photos are from our own work.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Serving the neighborhoods around us</h2>
          <p className="text-text-secondary">
            We work throughout Overland Park, including Downtown and Old Overland Park, Nottingham by the Green, Nall Hills, Stanley, Cherokee Hills, Maple Crest, Wilshire by the Lake, Deer Creek, LionsGate, Red Fox, and Indian Creek. Next door, we also serve <Link href="/lenexa-ks/" className="text-teamwork-green hover:underline">Lenexa</Link>, <Link href="/leawood-ks/" className="text-teamwork-green hover:underline">Leawood</Link>, and <Link href="/olathe-ks/" className="text-teamwork-green hover:underline">Olathe</Link>. If we did not list your neighborhood, call us. We probably serve it.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Licensed and local</h2>
          <p className="text-text-secondary">
            Teamwork Roofing Services LLC is a Kansas licensed roofing contractor, license #26-004886. Our office is at 8595 College Blvd, Suite 150-J, Overland Park, KS 66210, open Monday through Saturday, 8 a.m. to 6 p.m. Call or text <PhoneLink />.
          </p>
        </div>
      </section>

      <ServicesInCity city="Overland Park" />
      <FaqList faqs={faqs} />
      <GoogleReviews max={5} heading="What homeowners say on Google" />
      <section className="section-padding bg-light-bg">
        <div className="container-custom">
          <PageCta title="Book an Overland Park inspection" primary="Book an Overland Park Roof Inspection" />
        </div>
      </section>
    </>
  )
}
