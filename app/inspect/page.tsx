import InspectBooking from '@/components/InspectBooking'
import { PhoneLink, RouteSchema } from '@/components/SeoBlocks'
import { PHONE_DISPLAY } from '@/lib/schema'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/inspect/', {
  title: 'Book a Roof Inspection | Teamwork Roofing Kansas City',
  description: 'Book a photo-documented roof inspection with Teamwork Roofing. We schedule the same week whenever we can. Call or text (913) 277-9925.',
})

export default function InspectPage() {
  return (
    <>
      <RouteSchema
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Book a Roof Inspection', path: '/inspect/' },
        ]}
      />
      <section className="section-padding bg-light-bg">
        <div className="container-custom max-w-3xl">
          <h1 className="heading-1 mb-6">Book a Roof Inspection</h1>
          <p className="text-lg text-text-secondary mb-4">
            Book a photo-documented roof inspection with Teamwork Roofing. We schedule the same week whenever we can.
          </p>
          <p className="text-lg text-text-secondary mb-6">
            Call or text <PhoneLink>{PHONE_DISPLAY}</PhoneLink>.
          </p>
          <noscript>
            <p className="text-text-secondary">
              The scheduling calendar needs JavaScript. Call or text {PHONE_DISPLAY} and we will book the inspection with you.
            </p>
          </noscript>
        </div>
      </section>
      <InspectBooking />
    </>
  )
}
