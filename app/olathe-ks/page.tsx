import Link from 'next/link'
import GoogleReviews from '@/components/GoogleReviews'
import ResponsiveImage from '@/components/ResponsiveImage'
import { FaqList, PageCta, PhoneLink, RouteSchema, ServicesInCity } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'
import type { Faq } from '@/lib/schema'

export const metadata = withCanonical('/olathe-ks/', {
  title: 'Roofing Contractor in Olathe, KS | Teamwork Roofing',
  description: 'Olathe roofing contractor for roof replacement, repair, and hail damage inspections. Photo-documented estimates and a lifetime workmanship warranty.',
})

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Service Areas', path: '/service-areas/' },
  { name: 'Olathe', path: '/olathe-ks/' },
]

const faqs: Faq[] = [
  { q: 'Do you work in Olathe even though your office is in Overland Park?', a: 'Yes. We serve Olathe homeowners from our Overland Park office.' },
  { q: 'Can you inspect my Olathe roof after hail?', a: 'Yes. We document the roof, gutters, siding, and windows with photos and a written scope, and we can be on site for the adjuster visit if you ask.' },
  { q: 'Do I need HOA approval for a new roof?', a: 'Many Olathe neighborhoods have HOAs with rules on shingle style and color. Check with your association before you choose. We can provide product information and samples to support an approval request.' },
  { q: 'Do you replace roofs that are still under warranty?', a: 'We will tell you honestly if your roof is still in good shape. If a storm damaged it, we document the damage so you have the information to work with your insurer or manufacturer.' },
  { q: 'Do you handle permits?', a: 'Yes. We handle the permit paperwork the city requires for the work.' },
  { q: 'What warranty do you offer?', a: 'Our installation work is covered by our lifetime workmanship warranty, and manufacturer warranties apply to the products.' },
]

export default function OlathePage() {
  return (
    <>
      <RouteSchema crumbs={crumbs} faqs={faqs} cityName="Olathe" pagePath="/olathe-ks/" />

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h1 className="heading-1 mb-6">Roofing Contractor in Olathe, KS</h1>
          <p className="text-lg text-text-secondary mb-8">
            Olathe is the Johnson County seat, one of the fastest-growing cities in Kansas, and home to a very wide mix of roofs. Teamwork Roofing Services serves Olathe homeowners from our office in Overland Park, a short drive away, with roof replacement, roof repair, storm damage inspections, gutters, and siding. We schedule inspections the same week whenever we can and put everything in writing.
          </p>
          <PageCta primary="Book an Olathe Roof Inspection" />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">A city with roofs of every age</h2>
          <p className="text-text-secondary">
            Olathe has older homes near the original downtown and a great deal of newer construction in subdivisions built over the last few decades. That mix matters for roofing. A home near the old part of town may be on its second or third roof and need a careful look at the decking after the old shingles come off. A home in a newer subdivision may have a roof that is still within its manufacturer warranty, where the right move after a storm is a good inspection and documentation rather than a rush to replace. We tell you which situation you are in, and we show you the photos so you do not have to take our word for it.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Hail and storm damage in Olathe</h2>
          <p className="text-text-secondary mb-6">
            Olathe sits in the same severe-weather region as the rest of the Kansas City area, and hail and wind damage are common reasons for a roof inspection. Our gallery includes a <Link href="/gallery/" className="text-teamwork-green hover:underline">hail damage inspection in Olathe</Link>, with photos of impact marks and granule loss on asphalt shingles. After a storm we look at the roof, gutters, siding, and windows, and we give you photos and a written scope. If you file an insurance claim, you can share our documentation with your insurer, and we can be on site when your adjuster visits if you ask. We are not public adjusters, so we do not negotiate claims or interpret your policy. Details are on our <Link href="/storm/" className="text-teamwork-green hover:underline">storm damage page</Link>.
          </p>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
            <ResponsiveImage
              src="/gallery/olathe-002/olathe-002-before-1.jpg"
              alt="Hail damage marked during roof inspection in Olathe"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Services for Olathe homeowners</h2>
          <ul className="space-y-3 text-text-secondary">
            <li><Link href="/services/roof-replacement/" className="text-teamwork-green hover:underline">Roof replacement</Link>: full tear-off, deck check, underlayment, flashing, ventilation, and shingles from GAF, CertainTeed, Owens Corning, Malarkey, TAMKO, or IKO.</li>
            <li><Link href="/services/roof-repair/" className="text-teamwork-green hover:underline">Roof repair</Link>: leaks, flashing, vent boots, lifted or missing shingles.</li>
            <li><Link href="/services/gutters/" className="text-teamwork-green hover:underline">Gutters</Link>: seamless gutters, guards, repair.</li>
            <li><Link href="/services/siding/" className="text-teamwork-green hover:underline">Siding</Link>: vinyl, fiber cement, and composite siding.</li>
            <li><Link href="/storm/" className="text-teamwork-green hover:underline">Storm inspections</Link>: full exterior documentation after hail or wind.</li>
          </ul>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">HOAs, permits, and paperwork</h2>
          <p className="text-text-secondary">
            Many Olathe neighborhoods have homeowners associations. If yours does, check whether it requires approval for shingle color or style before a replacement. We can provide product information and samples to help with an approval request. We handle the permit paperwork required for the work, and you get a written scope and itemized estimate before anything begins.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">What working with us looks like</h2>
          <ol className="list-decimal pl-5 space-y-3 text-text-secondary mb-4">
            <li><strong className="text-text-primary">Call or book online.</strong> We respond the same day and schedule an inspection within the week when we can.</li>
            <li><strong className="text-text-primary">Photo-documented inspection.</strong> We photograph every slope and the problem areas so you can see what we see.</li>
            <li><strong className="text-text-primary">Clear options.</strong> You get honest recommendations, whether that is a repair, a replacement, or waiting.</li>
            <li><strong className="text-text-primary">Clean installation.</strong> Tarps, daily cleanup, and magnetic sweeps for nails.</li>
            <li><strong className="text-text-primary">Walkthrough and warranty.</strong> We review the work with you. Our installation work is covered by our lifetime workmanship warranty, and manufacturer warranties apply to the products. See the <Link href="/warranty/" className="text-teamwork-green hover:underline">warranty page</Link>.</li>
          </ol>
          <p className="text-text-secondary">
            If you would like to spread out the cost of a larger project, ask us about <Link href="/financing/" className="text-teamwork-green hover:underline">financing options</Link>.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Neighboring cities we serve</h2>
          <p className="text-text-secondary">
            Olathe borders several cities we also work in. See our pages for <Link href="/overland-park-ks/" className="text-teamwork-green hover:underline">Overland Park</Link>, <Link href="/lenexa-ks/" className="text-teamwork-green hover:underline">Lenexa</Link>, and Shawnee, or our full list of <Link href="/service-areas/" className="text-teamwork-green hover:underline">service areas</Link>.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Kansas licensed</h2>
          <p className="text-text-secondary">
            Teamwork Roofing Services LLC is a Kansas licensed roofing contractor, license #26-004886. Our office is at 8595 College Blvd, Suite 150-J, Overland Park, KS 66210. Call or text <PhoneLink />.
          </p>
        </div>
      </section>

      <ServicesInCity city="Olathe" />
      <FaqList faqs={faqs} />
      <GoogleReviews max={5} heading="What homeowners say on Google" />
      <section className="section-padding bg-light-bg">
        <div className="container-custom">
          <PageCta title="Book an Olathe inspection" primary="Book an Olathe Roof Inspection" />
        </div>
      </section>
    </>
  )
}
