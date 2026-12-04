import Link from 'next/link'
import GoogleReviews from '@/components/GoogleReviews'
import { AreasWeServe, FaqList, PageCta, PhoneLink, RouteSchema } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'
import type { Faq } from '@/lib/schema'

export const metadata = withCanonical('/services/roof-replacement/', {
  title: 'Roof Replacement in Kansas City | Teamwork Roofing',
  description: 'Full tear-off roof replacement in Overland Park and the Kansas City metro. Photo-documented inspections, clean-site crews, lifetime workmanship warranty.',
})

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services/' },
  { name: 'Roof Replacement', path: '/services/roof-replacement/' },
]

const faqs: Faq[] = [
  {
    q: 'How long does a roof replacement take?',
    a: 'Most single-family roof replacements take one to three days, depending on the size and complexity of the roof and the weather. We give you a schedule when you approve the estimate.',
  },
  {
    q: 'Will you handle permits?',
    a: 'Yes. We handle the permit paperwork your city requires as part of the job.',
  },
  {
    q: 'Do you tear off the old roof or install over it?',
    a: 'We tear off to the deck. That lets us inspect the wood and install the new underlayment and flashing correctly.',
  },
  {
    q: 'What warranty comes with a new roof?',
    a: 'You get our lifetime workmanship warranty on our installation, plus the manufacturer\'s warranty on the shingles. Manufacturer coverage varies by product, and we list it in your paperwork.',
  },
  {
    q: 'Can I finance a roof replacement?',
    a: 'Financing options are available. Ask us when you book your inspection and we will walk you through them.',
  },
  {
    q: 'How will you protect my yard and landscaping?',
    a: 'We tarp landscaping, clean up every day, and use magnetic sweeps to pick up nails. We finish with a walkthrough with you.',
  },
]

export default function RoofReplacementPage() {
  return (
    <>
      <RouteSchema crumbs={crumbs} faqs={faqs} serviceType="Roof replacement" pagePath="/services/roof-replacement/" />

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h1 className="heading-1 mb-6">Roof Replacement in Overland Park and the Kansas City Metro</h1>
          <p className="text-lg text-text-secondary mb-8">
            When the roof over your head is past the point of repairs, you want a straight answer and a clean job. Teamwork Roofing Services replaces asphalt shingle roofs for homeowners in Overland Park, Johnson County, and across the Kansas City metro. We start with a documented inspection, walk you through your options, and put the work in writing before anything is torn off.
          </p>
          <PageCta primary="Book a Roof Inspection" secondary="Call (913) 277-9925" />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">How we decide whether you need a new roof</h2>
          <p className="text-text-secondary mb-4">
            Not every aging roof needs replacing, and we will tell you when a repair makes more sense. During the inspection we photograph the whole roof, not just the problem spot, so you can see what we see. The signs that usually point toward replacement:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-text-secondary mb-4">
            <li>Shingles that are curling, cracking, or missing in several areas</li>
            <li>A roof that is more than 20 years old and showing wear across the slopes</li>
            <li>Widespread granule loss, which you may notice as grit in the gutters</li>
            <li>Leaks in more than one place, or repairs that keep failing</li>
            <li>Sagging, soft spots, or visible damage to the decking</li>
            <li>Storm damage that affects enough of the roof that patching would not hold</li>
          </ul>
          <p className="text-text-secondary">
            If your roof still has useful life left, we will say so and quote a <Link href="/services/roof-repair/" className="text-teamwork-green hover:underline">repair</Link> instead. If you are on the fence, we can price both so you can compare.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">What a Teamwork roof replacement includes</h2>
          <p className="text-text-secondary mb-4">Every project is scoped in writing, but the core of a replacement looks like this:</p>
          <ol className="list-decimal pl-5 space-y-3 text-text-secondary">
            <li><strong className="text-text-primary">Full tear-off.</strong> We remove the old roofing down to the deck so we can inspect the wood underneath. Covering over old shingles hides problems.</li>
            <li><strong className="text-text-primary">Deck check and repairs.</strong> Any damaged or rotted decking is identified and addressed before the new roof goes on. We show you photos and explain the cost before we do extra work.</li>
            <li><strong className="text-text-primary">Underlayment, flashing, and ventilation.</strong> A roof is a system. New underlayment, properly installed flashing around chimneys, walls, and penetrations, and adequate attic ventilation are what keep a new roof performing.</li>
            <li><strong className="text-text-primary">Shingle installation.</strong> We install to the manufacturer&apos;s specifications so the product warranty stays valid.</li>
            <li><strong className="text-text-primary">Cleanup you can see.</strong> We tarp landscaping and protect your property, clean up daily, and run magnetic sweeps for nails. At the end we do a final walkthrough with you.</li>
          </ol>
          <div className="mt-8">
            <PageCta primary="Book a Roof Inspection" secondary="Call (913) 277-9925" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Materials we install</h2>
          <p className="text-text-secondary">
            We install architectural asphalt shingles from GAF, CertainTeed, Owens Corning, Malarkey, TAMKO, and IKO. The right choice depends on your home, your budget, and how much hail resistance and curb appeal matter to you. We will lay out a good, better, and best option on your estimate so you can compare. You can see more on our <Link href="/materials/" className="text-teamwork-green hover:underline">materials page</Link>. Manufacturer warranties vary by product line, so we put the specific coverage for your shingle in your paperwork.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Pricing: what drives the number</h2>
          <p className="text-text-secondary mb-4">We do not quote prices without seeing the roof. These are the factors that move a replacement estimate:</p>
          <ul className="list-disc pl-5 space-y-2 text-text-secondary mb-4">
            <li>Roof size and pitch</li>
            <li>Shingle line and color</li>
            <li>Number of penetrations, such as vents, skylights, and chimneys</li>
            <li>Decking or structural repairs found during tear-off</li>
            <li>How easy it is to get materials and equipment to the roof</li>
            <li>Permit and disposal fees</li>
          </ul>
          <p className="text-text-secondary">
            Every estimate is itemized, with no pressure to decide on the spot. If you would like to spread the cost out, ask about our <Link href="/financing/" className="text-teamwork-green hover:underline">financing options</Link>.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Roof replacement after storm damage</h2>
          <p className="text-text-secondary">
            Hail and wind can damage a roof enough to justify a full replacement, and homeowners often file an insurance claim for it. We will document the damage with photos and a written scope, and we can be on site when your adjuster visits if you ask us to. We are roofers, not public adjusters, so we do not negotiate claims or interpret your policy. Our <Link href="/storm/" className="text-teamwork-green hover:underline">storm damage and insurance page</Link> explains what we do and what to expect.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Backed by a lifetime workmanship warranty</h2>
          <p className="text-text-secondary">
            We stand behind our installation. Our lifetime workmanship warranty covers the quality of our work, and the shingles carry the manufacturer&apos;s own warranty on top. Read the details on our <Link href="/warranty/" className="text-teamwork-green hover:underline">warranty page</Link>. Teamwork Roofing Services LLC is a Kansas licensed roofing contractor, license #26-004886, based at 8595 College Blvd, Suite 150-J, Overland Park, KS 66210.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Where we replace roofs</h2>
          <p className="text-text-secondary">
            We serve homeowners in <Link href="/overland-park-ks/" className="text-teamwork-green hover:underline">Overland Park</Link>, <Link href="/olathe-ks/" className="text-teamwork-green hover:underline">Olathe</Link>, <Link href="/lenexa-ks/" className="text-teamwork-green hover:underline">Lenexa</Link>, <Link href="/leawood-ks/" className="text-teamwork-green hover:underline">Leawood</Link>, Shawnee, Kansas City, KS, Kansas City, MO, Lee&apos;s Summit, and nearby communities. If you do not see your city, call us at <PhoneLink /> and ask. Gutters are often replaced with the roof. See <Link href="/services/gutters/" className="text-teamwork-green hover:underline">gutters</Link> and our <Link href="/gallery/" className="text-teamwork-green hover:underline">project gallery</Link>.
          </p>
        </div>
      </section>

      <AreasWeServe />
      <FaqList faqs={faqs} />
      <GoogleReviews max={5} heading="What homeowners say on Google" />
      <section className="section-padding bg-light-bg">
        <div className="container-custom">
          <PageCta title="Book a roof inspection" primary="Book a Roof Inspection" secondary="Call (913) 277-9925" />
          <p className="text-center mt-4">
            <a href="sms:+19132779925" className="text-teamwork-green hover:underline">Text us</a>
          </p>
        </div>
      </section>
    </>
  )
}
