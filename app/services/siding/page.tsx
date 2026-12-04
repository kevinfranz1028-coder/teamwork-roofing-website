import Link from 'next/link'
import PromiseStrip from '@/components/PromiseStrip'
import CTABand from '@/components/CTABand'
import BrandsWeInstall from '@/components/BrandsWeInstall'
import { RouteSchema } from '@/components/SeoBlocks'
import { withCanonical } from '@/lib/seo'

export const metadata = withCanonical('/services/siding/', {
  title: 'Siding Installation & Repair Kansas City | Teamwork Roofing',
  description: 'Professional siding installation and repair in Kansas City Metro. Multiple material options, expert installation.',
})

export default function SidingPage() {
  return (
    <>
      <RouteSchema
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }, { name: 'Siding', path: '/services/siding/' }]}
        serviceType="Siding installation and repair"
        pagePath="/services/siding/"
      />
      <section className="section-padding bg-graphite">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="heading-1 mb-6">
              Siding — <span className="text-teamwork-green">Protect & Beautify</span>
            </h1>
            <p className="text-xl text-text-secondary mb-8">
              Transform your home's exterior with professional siding installation or repair. Multiple materials, expert craftsmanship.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/inspect/" className="btn-primary">Book Inspection</Link>
              <Link href="/inspect/" className="btn-secondary">Get Estimate</Link>
            </div>
          </div>
        </div>
      </section>

      <PromiseStrip />

      <section className="section-padding bg-raised">
        <div className="container-custom">
          <h2 className="heading-2 mb-12 text-center">Siding Materials</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card"><h3 className="heading-4 mb-2">Vinyl</h3><p className="text-text-secondary">Low maintenance, affordable, wide color selection</p></div>
            <div className="card"><h3 className="heading-4 mb-2">Fiber Cement</h3><p className="text-text-secondary">Durable, fire-resistant, premium appearance</p></div>
            <div className="card"><h3 className="heading-4 mb-2">Wood & Composite</h3><p className="text-text-secondary">Natural beauty, classic appeal</p></div>
          </div>
        </div>
      </section>

      {/* Brands We Install */}
      <BrandsWeInstall variant="compact" />

      <CTABand />
    </>
  )
}
