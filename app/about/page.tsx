import CTABand from '@/components/CTABand'
import { RouteSchema } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/about/', {
  title: 'About Us | Teamwork Roofing Services Kansas City',
  description: 'Learn about Teamwork Roofing Services and our commitment to partnership, quality, and transparency in Kansas City Metro.',
})

const promises = [
  { title: 'Teamwork Warranty', text: 'Backed by our partnership commitment and workmanship guarantee' },
  { title: 'Same-Week Inspection', text: 'Fast response guaranteed — inspections scheduled within the same week' },
  { title: 'Clean Site Guarantee', text: 'Your property protected with tarps, careful handling, and thorough cleanup' },
  { title: 'Photo-Proof Inspection', text: 'Complete documentation so you can see exactly what we see' },
  { title: 'Teamwork Financing', text: 'Flexible payment options to make quality work affordable' },
]

const team = [
  { name: 'Kevin Franz', role: 'Owner' },
  { name: 'Megan', role: 'General Manager' },
  { name: 'Rick', role: 'Inspector' },
]

export default function AboutPage() {
  return (
    <>
      <RouteSchema crumbs={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about/' }]} />
      <section className="section-padding border-b border-line">
        <div className="container-custom">
          <div className="mb-16 max-w-3xl">
            <h1 className="heading-1 mb-6">Built on Teamwork</h1>
            <p className="text-xl text-steel">
              More than a name — it&apos;s our commitment. From day one, you&apos;re a partner, not a transaction.
            </p>
          </div>

          <div className="max-w-4xl space-y-16">
            <div>
              <h2 className="heading-3 mb-6">What &quot;Teamwork&quot; Means to Us</h2>
              <div className="space-y-4 text-steel">
                <p>Every roofing company talks about quality. We do quality differently — with you as part of the team.</p>
                <p>That means showing you the photos, explaining your options, respecting your property, and delivering on our promises. No pressure, no surprises, no cutting corners.</p>
                <p>It means if repair makes sense, we&apos;ll repair it honestly. If replacement is smarter, we&apos;ll explain why with evidence you can see.</p>
                <p>Teamwork means you can trust us to treat your home like our own — because in a partnership, your success is our success.</p>
              </div>
            </div>

            <div>
              <h2 className="heading-3 mb-8">The 5 Promises That Define Us</h2>
              <ol className="border-t border-line">
                {promises.map((promise, index) => (
                  <li key={promise.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[4rem_1fr]">
                    <span className="label">{String(index + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="block text-lg text-paper">{promise.title}</span>
                      <span className="mt-1 block text-sm text-steel">{promise.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="heading-3 mb-6">Our Team</h2>
              <ul className="grid gap-px border border-line bg-line sm:grid-cols-3">
                {team.map((person) => (
                  <li key={person.name} className="bg-graphite p-6">
                    <h3 className="text-lg font-medium text-paper">{person.name}</h3>
                    <p className="label mt-2">{person.role}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="heading-3 mb-4">Serving Kansas City Metro</h2>
              <p className="mb-6 text-steel">
                We proudly serve homeowners across the Kansas City Metro area with the same commitment to partnership and quality.
              </p>
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="label mb-3">Kansas</h3>
                  <ul className="space-y-1 text-sm text-steel">
                    {['Overland Park', 'Olathe', 'Lenexa', 'Shawnee', 'Leawood', 'Prairie Village', 'Mission', 'Merriam', 'Gardner', 'Spring Hill', 'De Soto', 'And nearby areas'].map((city) => (
                      <li key={city}>{city}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="label mb-3">Missouri</h3>
                  <ul className="space-y-1 text-sm text-steel">
                    {['Kansas City', "Lee's Summit", 'Independence', 'Blue Springs', 'Raytown', 'Grandview', 'Belton', 'Liberty', 'Gladstone', 'North Kansas City', 'And nearby areas'].map((city) => (
                      <li key={city}>{city}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand title="Experience the Teamwork Difference" subtitle="Book your same-week inspection and see what partnership feels like" />
    </>
  )
}
