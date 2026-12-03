import Link from 'next/link'
import GoogleReviews from '@/components/GoogleReviews'
import ResponsiveImage from '@/components/ResponsiveImage'
import { AreasWeServe, FaqList, PageCta, PhoneLink, RouteSchema } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'
import type { Faq } from '@/lib/schema'

export const metadata = withCanonical('/storm/', {
  title: 'Hail Damage Roof Repair & Insurance Claims | Teamwork',
  description: 'Hail or wind damage to your roof? Teamwork Roofing documents the damage with photos and a written scope, and can meet your adjuster on site.',
})

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Storm Damage', path: '/storm/' },
]

const faqs: Faq[] = [
  {
    q: 'How soon after a hailstorm should I get my roof inspected?',
    a: 'As soon as it is safe. Damage can worsen with each rain, and some insurance policies have deadlines for reporting a loss. Call us and we will schedule an inspection the same week whenever we can.',
  },
  {
    q: 'Do you work with my insurance company?',
    a: 'We document the damage and provide a written scope and estimate that you can share with your insurer. At your request we can be on site when the adjuster visits. We are not public adjusters, so we do not negotiate or settle claims or interpret your policy.',
  },
  {
    q: 'Will insurance pay for a new roof?',
    a: 'That is your insurer\'s decision based on your policy and the damage. We cannot guarantee a claim outcome. We can tell you what we see on the roof and document it clearly.',
  },
  {
    q: 'Do you waive my deductible?',
    a: 'No. Your deductible is part of your insurance policy. We give you an honest estimate for the actual work.',
  },
  {
    q: 'How much does a storm inspection cost?',
    a: 'Our inspections are free and come with no pressure. Book online or call (913) 277-9925.',
  },
  {
    q: 'Can hail damage siding and gutters too?',
    a: 'Yes. Hail and wind can dent gutters and downspouts, crack or puncture siding, and damage windows. We inspect the full exterior during a storm inspection.',
  },
]

export default function StormPage() {
  return (
    <>
      <RouteSchema crumbs={crumbs} faqs={faqs} serviceType="Storm damage roof inspection and repair" pagePath="/storm/" />

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h1 className="heading-1 mb-6">Hail and Storm Damage Roof Repair, With Insurance Claim Support</h1>
          <p className="text-lg text-text-secondary mb-6">
            Kansas City sits in an active hail and severe-storm region, and a single storm can leave damage on a roof that you cannot see from the ground. Teamwork Roofing Services inspects roofs after hail and wind, documents what we find with photos and a written scope, and repairs or replaces the roof if the damage calls for it. We serve homeowners in <Link href="/overland-park-ks/" className="text-teamwork-green hover:underline">Overland Park</Link>, <Link href="/olathe-ks/" className="text-teamwork-green hover:underline">Olathe</Link>, <Link href="/lenexa-ks/" className="text-teamwork-green hover:underline">Lenexa</Link>, <Link href="/leawood-ks/" className="text-teamwork-green hover:underline">Leawood</Link>, Shawnee, Kansas City, KS and MO, Lee&apos;s Summit, and the surrounding metro.
          </p>
          <div className="bg-white border border-light-border rounded-lg p-4 mb-8">
            <p className="text-sm text-text-secondary font-semibold mb-2">Important (Kansas and Missouri):</p>
            <p className="text-sm text-text-secondary">
              We provide inspection documentation and repair estimates. We are not public adjusters, do not negotiate or settle claims, and do not interpret policy coverage or guarantee claim outcomes.
            </p>
          </div>
          <PageCta primary="Book a Storm Inspection" />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">What storm damage can look like</h2>
          <p className="text-text-secondary mb-4">
            Damage is often subtle at first. A roof can be compromised well before a leak shows up on a ceiling. During a storm inspection we look at the whole exterior, not just the shingles:
          </p>
          <ul className="space-y-3 text-text-secondary mb-8">
            <li><strong className="text-text-primary">Roof:</strong> bruised or cracked shingles, missing granules, impact marks, lifted or creased shingles, damaged flashing and vents</li>
            <li><strong className="text-text-primary">Gutters and downspouts:</strong> dents, pulled-away sections, damaged downspouts</li>
            <li><strong className="text-text-primary">Siding:</strong> cracks, holes, hail impact marks, wind damage</li>
            <li><strong className="text-text-primary">Windows:</strong> broken glass, damaged frames or screens, failed seals</li>
          </ul>
          <p className="text-text-secondary">
            Even hail smaller than a golf ball can bruise asphalt shingles, and wind can lift and crease shingles without tearing them off. If a storm has come through your neighborhood, an inspection is worth scheduling even if nothing looks wrong.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">What you get from a Teamwork storm inspection</h2>
          <ul className="list-disc pl-5 space-y-2 text-text-secondary mb-4">
            <li>Detailed photos of the visible damage and the affected areas</li>
            <li>A written scope of the damage we observed and the repairs we recommend</li>
            <li>A repair or replacement estimate for your records, which you can share with your insurer or adjuster</li>
            <li>If you ask us to, a Teamwork representative on site during the adjuster&apos;s visit to answer construction questions about materials, code-related items, and repair methods</li>
          </ul>
          <p className="text-text-secondary">
            We schedule inspections the same week you call whenever we can. If your roof has an active leak, call or text us right away so we can help you take the next step.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">What we do and do not do on insurance claims</h2>
          <p className="text-text-secondary mb-4">We want to be clear about our role, because it protects you.</p>
          <p className="text-text-secondary mb-3"><strong className="text-text-primary">We do:</strong> inspect, photograph, and document damage; write up a scope and estimate; answer construction questions; and be there when the adjuster visits, if you want us there.</p>
          <p className="text-text-secondary mb-4"><strong className="text-text-primary">We do not:</strong> act as public adjusters, negotiate or settle your claim, interpret your policy coverage, or guarantee a claim outcome. Your insurer decides what is covered. We also do not waive, pay, or rebate your deductible. Your deductible is part of your policy, and we will give you an honest estimate for the actual work.</p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">What to do after a storm</h2>
          <ol className="list-decimal pl-5 space-y-3 text-text-secondary">
            <li><strong className="text-text-primary">Stay safe and limit further damage.</strong> If water is coming in, put down a tarp or call us for emergency help. Keep your receipts for temporary protection.</li>
            <li><strong className="text-text-primary">Take your own photos.</strong> Date-stamped photos of the roof, gutters, siding, and any interior water stains help with any claim.</li>
            <li><strong className="text-text-primary">Read your policy.</strong> Look at your deductible. Some policies use a separate wind and hail deductible, sometimes a percentage of the home&apos;s insured value, and some have deadlines for reporting a loss.</li>
            <li><strong className="text-text-primary">Contact your insurance company</strong> to start a claim if you decide to file.</li>
            <li><strong className="text-text-primary">Book a same-week inspection with us.</strong> We will document everything and give you a written scope.</li>
            <li><strong className="text-text-primary">Keep damaged materials if it is safe to do so,</strong> and schedule the adjuster visit. We can be there if you want us to.</li>
          </ol>
          <div className="mt-8">
            <PageCta primary="Book a Storm Inspection" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Repair or replace after hail?</h2>
          <p className="text-text-secondary">
            Sometimes a few repairs fix the problem. Other times damage is spread across enough of the roof that replacement is the honest answer. We show you the photos for each slope and explain our reasoning so you can decide. If the roof needs replacing, you can read how we do it on our <Link href="/services/roof-replacement/" className="text-teamwork-green hover:underline">roof replacement page</Link>. For smaller fixes, see <Link href="/services/roof-repair/" className="text-teamwork-green hover:underline">roof repair</Link>.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Real jobs from around the metro</h2>
          <p className="text-text-secondary mb-6">
            Our <Link href="/gallery/" className="text-teamwork-green hover:underline">project gallery</Link> includes a hail damage inspection in Olathe and storm damage roof replacements in Kansas City, KS. Photos are from our own jobs.
          </p>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 mb-4">
            <ResponsiveImage
              src="/gallery/olathe-002/olathe-002-detail-3.jpg"
              alt="Hail impact marks and granule loss on asphalt shingles in Olathe"
            />
          </div>
          <p className="text-sm text-text-secondary">Hail impact marks and granule loss on an asphalt shingle roof in Olathe.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Workmanship you can count on</h2>
          <p className="text-text-secondary">
            Our installation work is covered by our lifetime workmanship warranty, and the shingles carry the manufacturer&apos;s warranty. Teamwork Roofing Services LLC is a Kansas licensed roofing contractor, license #26-004886, with an office at 8595 College Blvd, Suite 150-J, Overland Park, KS 66210. Questions? Call or text <PhoneLink />.
          </p>
          <p className="text-text-secondary mt-4">
            Related work: <Link href="/services/gutters/" className="text-teamwork-green hover:underline">gutters</Link>, <Link href="/services/siding/" className="text-teamwork-green hover:underline">siding</Link>, <Link href="/warranty/" className="text-teamwork-green hover:underline">warranty</Link>, and <Link href="/financing/" className="text-teamwork-green hover:underline">financing</Link>.
          </p>
        </div>
      </section>

      <GoogleReviews max={5} heading="What homeowners say on Google" />
      <FaqList faqs={faqs} />
      <AreasWeServe />
      <section className="section-padding bg-light-bg">
        <div className="container-custom">
          <PageCta title="Book a storm inspection" primary="Book a Storm Inspection" />
        </div>
      </section>
    </>
  )
}
