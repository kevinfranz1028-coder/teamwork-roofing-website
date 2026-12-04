import CTABand from '@/components/CTABand'
import { RouteSchema } from '@/components/SeoBlocks'
import { faqCategories, allFaqs } from '@/content/site-faq'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/faq/', {
  title: 'Roofing FAQ for Kansas City Homeowners | Teamwork Roofing',
  description: 'Answers on roof replacement, repair, storm and hail damage, insurance claims, gutters, siding, financing, and our lifetime workmanship warranty.',
})

export default function FAQPage() {
  return (
    <>
      <RouteSchema
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq/' },
        ]}
        faqs={allFaqs}
      />
      <section className="section-padding bg-graphite">
        <div className="container-custom max-w-3xl">
          <h1 className="heading-1 mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-text-secondary mb-10">
            Find answers to common questions about our services.
          </p>
          <div className="space-y-10">
            {faqCategories.map((category) => (
              <div key={category.id}>
                <h2 className="heading-3 mb-4">{category.title}</h2>
                <div className="space-y-3">
                  {category.faqs.map((faq) => (
                    <details key={faq.q} className="card" open>
                      <summary className="font-semibold cursor-pointer">{faq.q}</summary>
                      <p className="text-text-secondary mt-3">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABand title="Still Have Questions?" subtitle="Call us at (913) 277-9925 or book your same-week inspection" />
    </>
  )
}
