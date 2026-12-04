import Link from 'next/link'

interface CTABandProps {
  title?: string
  subtitle?: string
}

export default function CTABand({
  title = "Ready to Get Started?",
  subtitle = "Book your same-week inspection or get a quick estimate today"
}: CTABandProps) {
  return (
    <section className="border-t border-line bg-graphite">
      <div className="container-custom py-16">
        <div className="mb-8 max-w-2xl">
          <h2 className="heading-2 mb-4">{title}</h2>
          <p className="text-lg text-steel">{subtitle}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/inspect/" className="btn-primary">
            Book Same-Week Inspection
          </Link>
          <Link href="/inspect/" className="btn-secondary">
            Start Teamwork Estimate
          </Link>
          <a href="tel:9132779925" className="btn-secondary">
            Call 913-277-9925
          </a>
        </div>
      </div>
    </section>
  )
}
