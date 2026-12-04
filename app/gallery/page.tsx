import Link from 'next/link'
import BeforeAfter from '@/components/BeforeAfter'
import CTABand from '@/components/CTABand'
import WorkImage from '@/components/WorkImage'
import { COMPARE_PAIRS, GALLERY_SHOTS } from '@/content/work'

export default function GalleryPage() {
  return (
    <>
      <section className="section-padding border-b border-line">
        <div className="container-custom">
          <p className="label mb-4">Kansas City Metro</p>
          <h1 className="heading-1 mb-6 max-w-3xl">Project Gallery</h1>
          <p className="max-w-2xl text-lg text-steel">
            Before and after pairs from Olathe and Kansas City, KS, then stand-alone frames from the same jobs. Before, tear-off, and hail frames are labeled. They are not finished work.
          </p>
        </div>
      </section>

      <section className="section-padding border-b border-line" aria-labelledby="gallery-compare">
        <div className="container-custom">
          <h2 id="gallery-compare" className="heading-2 mb-8">Before / After.</h2>
          <BeforeAfter pairs={COMPARE_PAIRS} labelledBy="gallery-compare" />
        </div>
      </section>

      <section className="section-padding" aria-labelledby="gallery-frames">
        <div className="container-custom">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 id="gallery-frames" className="heading-3">Frames</h2>
            <p className="label">{GALLERY_SHOTS.length} photographs</p>
          </div>
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {GALLERY_SHOTS.map((shot, index) => (
              <figure key={shot.id} className="mb-6 break-inside-avoid">
                <WorkImage
                  photo={shot.photo}
                  className="h-auto w-full"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <figcaption className="mt-2 flex items-baseline justify-between gap-3">
                  <span className="label">
                    Fig. {String(index + 1).padStart(2, '0')} — {shot.caption}
                  </span>
                  {shot.status ? <span className="label text-paper">{shot.status}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-sm text-steel">
            <Link href="/inspect/" className="text-paper underline decoration-[#1A6B28] underline-offset-4">
              Book Free Inspection
            </Link>
          </p>
        </div>
      </section>

      <CTABand title="Ready for Your Own Transformation?" subtitle="Same-week inspections available. Book online or call now." />
    </>
  )
}
