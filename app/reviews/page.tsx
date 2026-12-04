import GoogleReviews from '@/components/GoogleReviews'
import { PageCta, RouteSchema } from '@/components/SeoBlocks'
import { REVIEW_URL } from '@/lib/schema'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/reviews/', {
  title: 'Google Reviews | Teamwork Roofing Kansas City',
  description: 'Read what Kansas City homeowners say about Teamwork Roofing on Google, and leave your own review.',
})

export default function ReviewsPage() {
  return (
    <>
      <RouteSchema
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Reviews', path: '/reviews/' },
        ]}
      />
      <section className="section-padding bg-graphite">
        <div className="container-custom max-w-3xl text-center">
          <h1 className="heading-1 mb-6">Google Reviews</h1>
          <p className="text-xl text-text-secondary mb-8">
            These are reviews Kansas City homeowners left on Google. We show them as Google wrote them.
          </p>
          <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex">
            Leave us a Google review
          </a>
        </div>
      </section>
      <GoogleReviews max={5} heading="What homeowners say on Google" showIntro={false} />
      <section className="section-padding bg-graphite">
        <div className="container-custom">
          <PageCta title="Ready for an inspection?" primary="Book a Roof Inspection" />
        </div>
      </section>
    </>
  )
}
