import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="section-padding flex min-h-[70vh] items-center">
      <div className="container-custom max-w-3xl">
        <p className="label mb-4">404</p>
        <h1 className="heading-1 mb-6">Page Not Found</h1>
        <p className="mb-10 text-xl text-steel">
          Looks like this page doesn&apos;t exist. Let&apos;s get you back on track.
        </p>
        <ul className="mb-10 border-t border-line">
          <li className="border-b border-line"><Link href="/" className="block py-3 text-paper hover:text-steel">Home</Link></li>
          <li className="border-b border-line"><Link href="/services/" className="block py-3 text-paper hover:text-steel">Services</Link></li>
          <li className="border-b border-line"><Link href="/contact/" className="block py-3 text-paper hover:text-steel">Contact</Link></li>
        </ul>
        <div className="flex flex-wrap gap-3">
          <Link href="/inspect/" className="btn-primary">Book Same-Week Inspection</Link>
          <Link href="/inspect/" className="btn-secondary">Start Teamwork Estimate</Link>
          <a href="tel:9132779925" className="btn-secondary">Call 913-277-9925</a>
        </div>
      </div>
    </section>
  )
}
