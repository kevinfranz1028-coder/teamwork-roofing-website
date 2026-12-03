'use client'

import { useEffect, useState, type ReactNode } from 'react'

export interface PublicReview {
  authorName: string
  authorPhoto: string | null
  authorUrl: string | null
  rating: number | null
  relativeTime: string
  text: string
  reviewUrl: string | null
}

export interface PublicReviews {
  available: true
  rating: number | null
  totalCount: number | null
  mapsUrl: string | null
  writeReviewUrl: string | null
  reviews: PublicReview[]
}

interface GoogleReviewsProps {
  fallback?: ReactNode
  showIntro?: boolean
}

function isPublicReviews(value: unknown): value is PublicReviews {
  if (!value || typeof value !== 'object') return false
  const body = value as Partial<PublicReviews>
  return body.available === true && Array.isArray(body.reviews)
}

function Stars({ rating }: { rating: number }) {
  const clamped = Math.max(0, Math.min(5, rating))
  const label = `${clamped} out of 5 stars`
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, clamped - index))
        return (
          <span key={index} className="relative inline-block w-5 h-5" aria-hidden="true">
            <StarGlyph className="text-gray-300" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <StarGlyph className="text-[#C8960C]" />
            </span>
          </span>
        )
      })}
    </span>
  )
}

function StarGlyph({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`w-5 h-5 ${className}`} fill="currentColor">
      <path d="M10 1.7l2.16 4.38 4.83.7-3.5 3.41.83 4.81L10 12.7l-4.32 2.3.83-4.81-3.5-3.41 4.83-.7L10 1.7z" />
    </svg>
  )
}

function initials(name: string) {
  const letters = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
  return letters || 'G'
}

function AuthorPhoto({ name, src }: { name: string; src: string | null }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <span className="w-12 h-12 rounded-full bg-teamwork-pale text-teamwork-green font-semibold flex items-center justify-center flex-shrink-0" aria-hidden="true">
        {initials(name)}
      </span>
    )
  }
  return (
    // Google profile photos are remote URLs chosen by the reviewer.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={48}
      height={48}
      loading="lazy"
      referrerPolicy="no-referrer"
      className="w-12 h-12 rounded-full object-cover flex-shrink-0 bg-teamwork-pale"
      onError={() => setFailed(true)}
    />
  )
}

function ReviewCard({ review }: { review: PublicReview }) {
  const name = review.authorName || 'Google user'
  const identity = (
    <span className="flex items-center gap-3 min-w-0">
      <AuthorPhoto name={name} src={review.authorPhoto} />
      <span className="min-w-0">
        <span className="block font-semibold text-text-primary break-words">{name}</span>
        {review.relativeTime ? (
          <span className="block text-sm text-text-secondary">{review.relativeTime}</span>
        ) : null}
      </span>
    </span>
  )

  return (
    <article className="card h-full flex flex-col hover:border-teamwork-green transition-colors">
      {review.authorUrl ? (
        <a href={review.authorUrl} target="_blank" rel="noopener noreferrer" className="hover:text-teamwork-green">
          {identity}
        </a>
      ) : (
        identity
      )}
      {typeof review.rating === 'number' ? (
        <div className="mt-4">
          <Stars rating={review.rating} />
        </div>
      ) : null}
      {review.text ? (
        <p className="mt-3 text-text-primary leading-relaxed whitespace-pre-wrap break-words">{review.text}</p>
      ) : null}
      {review.reviewUrl ? (
        <a
          href={review.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-4 text-sm font-semibold text-teamwork-green hover:text-teamwork-green-dark"
        >
          View on Google Maps
        </a>
      ) : null}
    </article>
  )
}

function ReviewsSection({ data, showIntro }: { data: PublicReviews; showIntro: boolean }) {
  const countLabel = typeof data.totalCount === 'number'
    ? `${data.totalCount.toLocaleString('en-US')} reviews`
    : null

  return (
    <section className="section-padding bg-white scroll-mt-24" aria-label="Customer reviews from Google Maps">
      <div className="container-custom">
        {showIntro ? (
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="heading-2 mb-4">Customer Reviews</h2>
            <p className="text-lg text-text-secondary">
              Recent reviews from Kansas City Metro homeowners
            </p>
          </div>
        ) : null}

        <div className="flex flex-col items-center gap-3 mb-10">
          {typeof data.rating === 'number' ? (
            <>
              <p className="text-5xl font-bold text-teamwork-green leading-none" style={{ fontFamily: 'Oswald, Arial, Helvetica, sans-serif' }}>
                {data.rating.toFixed(1)}
              </p>
              <Stars rating={data.rating} />
            </>
          ) : null}
          {countLabel ? <p className="text-text-secondary">{countLabel}</p> : null}
          <p className="gmp-attribution" translate="no">Google Maps</p>
        </div>

        {data.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {data.reviews.map((review, index) => (
              <ReviewCard key={`${review.authorName}-${review.relativeTime}-${index}`} review={review} />
            ))}
          </div>
        ) : null}

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
          {data.mapsUrl ? (
            <a href={data.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center w-full sm:w-auto text-center">
              Read all reviews on Google
            </a>
          ) : null}
          {data.writeReviewUrl ? (
            <a href={data.writeReviewUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center justify-center w-full sm:w-auto text-center">
              Leave us a review
            </a>
          ) : null}
        </div>
      </div>
    </section>
  )
}

/**
 * Live Google reviews. When the function has no credentials or Google is
 * unavailable, render `fallback` (the page's existing static testimonials)
 * and leave the rest of the page in place.
 */
export default function GoogleReviews({ fallback = null, showIntro = true }: GoogleReviewsProps) {
  const [data, setData] = useState<PublicReviews | null>(null)

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      try {
        const response = await fetch('/api/reviews', { headers: { Accept: 'application/json' } })
        if (!response.ok) return
        const body: unknown = await response.json()
        if (!cancelled && isPublicReviews(body)) setData(body)
      } catch {
        // Keep the existing page content. Do not log to the visitor console.
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (!data) return <>{fallback}</>
  return <ReviewsSection data={data} showIntro={showIntro} />
}
