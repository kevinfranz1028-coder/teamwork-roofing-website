import Link from 'next/link'
import GoogleReviews from '@/components/GoogleReviews'
import { AreasWeServe, FaqList, PageCta, PhoneLink, RouteSchema } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'
import type { Faq } from '@/lib/schema'

export const metadata = withCanonical('/services/roof-repair/', {
  title: 'Roof Repair in Kansas City | Teamwork Roofing',
  description: 'Leaks, missing shingles, flashing and vent problems fixed with photo-documented repairs. Same-week inspections across Overland Park and the KC metro.',
})

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services/' },
  { name: 'Roof Repair', path: '/services/roof-repair/' },
]

const faqs: Faq[] = [
  {
    q: 'How do I know if I need a roof repair or a new roof?',
    a: 'Isolated damage on a roof with plenty of life left is usually a repair. Leaks in several areas, widespread granule loss, curling or cracked shingles, or repeated failed repairs usually point toward replacement. We show you photos of each area and give an honest recommendation.',
  },
  {
    q: 'My roof is leaking right now. What should I do?',
    a: 'Call or text us at (913) 277-9925. Move belongings away from the leak and put a bucket under it. If it is safe, a tarp can limit further damage until we get there.',
  },
  {
    q: 'Can you repair just a few shingles?',
    a: 'Yes, when the surrounding roof is in good shape. We match the shingles as closely as we can. Older or discontinued shingles can be hard to match exactly.',
  },
  {
    q: 'Do you repair roofs damaged by hail or wind?',
    a: 'Yes. We document the damage with photos and a written scope. For larger damage we will tell you if replacement is the better choice. See our storm damage page.',
  },
  {
    q: 'Is your repair work warranted?',
    a: 'Our installation work is covered by our lifetime workmanship warranty. See the warranty page for details and what is not covered.',
  },
  {
    q: 'Do I have to be home during the repair?',
    a: 'No. We will go over the work with you before we start and again when we finish.',
  },
]

export default function RoofRepairPage() {
  return (
    <>
      <RouteSchema crumbs={crumbs} faqs={faqs} serviceType="Roof repair" pagePath="/services/roof-repair/" />

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h1 className="heading-1 mb-6">Roof Repair in Overland Park and the Kansas City Metro</h1>
          <p className="text-lg text-text-secondary mb-8">
            A small roof problem rarely stays small. A cracked vent boot, a lifted shingle, or failing flashing can let water into your attic and walls long before you see a stain. Teamwork Roofing Services repairs roofs for homeowners in Overland Park, Johnson County, and across the Kansas City metro. We find the actual cause, show it to you in photos, and fix it the right way.
          </p>
          <PageCta primary="Book a Roof Inspection" />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Problems we repair</h2>
          <ul className="space-y-3 text-text-secondary">
            <li><strong className="text-text-primary">Active leaks and water stains.</strong> We trace the leak to its source, which is often not where the stain appears.</li>
            <li><strong className="text-text-primary">Missing, cracked, or lifted shingles.</strong> Wind and age can loosen shingles, and a few missing pieces are an open door for water.</li>
            <li><strong className="text-text-primary">Flashing failures.</strong> Flashing seals the joints around chimneys, walls, skylights, and valleys. When it fails, leaks follow.</li>
            <li><strong className="text-text-primary">Cracked vent boots and pipe collars.</strong> The rubber seals around plumbing vents wear out long before the shingles do.</li>
            <li><strong className="text-text-primary">Storm damage.</strong> Hail and wind damage that is limited enough to repair. If it is not, we will say so. See our <Link href="/storm/" className="text-teamwork-green hover:underline">storm damage page</Link>.</li>
            <li><strong className="text-text-primary">Chimney and skylight leaks.</strong> These need careful flashing and sealing, not just a bead of caulk.</li>
            <li><strong className="text-text-primary">Ridge and ventilation issues.</strong> Problems at the ridge can let in rain and trap heat and moisture in the attic.</li>
          </ul>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">How a Teamwork roof repair works</h2>
          <ol className="list-decimal pl-5 space-y-3 text-text-secondary">
            <li><strong className="text-text-primary">Same-week inspection.</strong> We schedule an inspection the same week you call whenever we can. If you have an active leak, call or text so we can help you with the next step.</li>
            <li><strong className="text-text-primary">Photo documentation.</strong> We photograph the damage and the surrounding roof so you see exactly what we see.</li>
            <li><strong className="text-text-primary">Honest repair-or-replace assessment.</strong> If your roof has years left, we will repair it. If the roof is near the end of its life or damage is widespread, we will explain why a <Link href="/services/roof-replacement/" className="text-teamwork-green hover:underline">replacement</Link> may save you money over a string of repairs.</li>
            <li><strong className="text-text-primary">A clear price and timeline in writing.</strong> No pressure and no surprise add-ons.</li>
            <li><strong className="text-text-primary">The repair itself.</strong> We match materials as closely as we can, seal and flash correctly, and protect your property while we work.</li>
            <li><strong className="text-text-primary">Cleanup and a check.</strong> We clean up, sweep for nails, and review the repair with you.</li>
          </ol>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Repair or replace? How we think about it</h2>
          <p className="text-text-secondary">
            The cheapest repair is not always the best value. A repair makes sense when the problem is isolated, the roof still has substantial life, and the surrounding shingles are in good shape. Replacement makes more sense when leaks are showing up in several places, shingles are brittle or losing granules across the roof, or the repair would be a temporary patch on a failing system. We will give you our opinion plainly and show the photos behind it. You make the decision.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Why homeowners call us for repairs</h2>
          <ul className="list-disc pl-5 space-y-2 text-text-secondary">
            <li>Photo-documented inspections, so you are never asked to take our word for it</li>
            <li>Clean-site practices, including tarps, careful handling, and magnetic sweeps for nails</li>
            <li>A lifetime workmanship warranty on our installation work. See the <Link href="/warranty/" className="text-teamwork-green hover:underline">warranty page</Link> for details.</li>
            <li>A local office at 8595 College Blvd, Suite 150-J in Overland Park</li>
            <li>Kansas licensed roofing contractor, license #26-004886</li>
          </ul>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Keep small problems from getting bigger</h2>
          <p className="text-text-secondary">
            Between visits, a few habits help your roof last: keep gutters clear so water does not back up under the shingles, trim branches that rub the roof, and look at your roof from the ground after major storms. If you notice stains on a ceiling, granules in your gutters, or shingles on the lawn, schedule an inspection. Hail and wind damage can be hard to spot, which is why our <Link href="/storm/" className="text-teamwork-green hover:underline">storm inspections</Link> cover the full exterior. <Link href="/services/gutters/" className="text-teamwork-green hover:underline">Gutters</Link> and our <Link href="/gallery/" className="text-teamwork-green hover:underline">project gallery</Link> are part of the same work.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Serving the Kansas City metro</h2>
          <p className="text-text-secondary">
            We repair roofs in <Link href="/overland-park-ks/" className="text-teamwork-green hover:underline">Overland Park</Link>, <Link href="/olathe-ks/" className="text-teamwork-green hover:underline">Olathe</Link>, <Link href="/lenexa-ks/" className="text-teamwork-green hover:underline">Lenexa</Link>, <Link href="/leawood-ks/" className="text-teamwork-green hover:underline">Leawood</Link>, Shawnee, Kansas City, KS, Kansas City, MO, Lee&apos;s Summit, and nearby communities. Call or text <PhoneLink />.
          </p>
        </div>
      </section>

      <AreasWeServe />
      <FaqList faqs={faqs} />
      <GoogleReviews max={5} heading="What homeowners say on Google" />
      <section className="section-padding bg-white">
        <div className="container-custom">
          <PageCta title="Book a roof inspection" primary="Book a Roof Inspection" />
        </div>
      </section>
    </>
  )
}
