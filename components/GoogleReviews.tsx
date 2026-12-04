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
  heading?: string
  max?: number
  compact?: boolean
}

const REVIEW_LINK = 'https://g.page/r/CVVPS85R7u0JEBM/review'
const MAPS_LINK = 'https://www.google.com/maps/place/?q=place_id:ChIJR88Y8fLrwIcRVU9LzlHu7Qk'

function isPublicReviews(value: unknown): value is PublicReviews {
  if (!value || typeof value !== 'object') return false
  const body = value as Partial<PublicReviews>
  return body.available === true && Array.isArray(body.reviews)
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

function ReviewLinks({ mapsUrl, compact }: { mapsUrl: string; compact: boolean }) {
  return (
    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
      {compact ? null : (
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center w-full sm:w-auto text-center">
          See all reviews on Google
        </a>
      )}
      <a href={REVIEW_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center justify-center w-full sm:w-auto text-center">
        Leave us a Google review
      </a>
    </div>
  )
}

function ReviewsSection({
  data,
  heading,
  max,
  compact,
}: {
  data: PublicReviews | null
  heading?: string
  max: number
  compact: boolean
}) {
  const reviews = !compact && data ? data.reviews.slice(0, max) : []
  const mapsUrl = data?.mapsUrl || MAPS_LINK

  return (
    <section className="section-padding scroll-mt-24 border-t border-line" aria-label="Customer reviews from Google">
      <div className="container-custom">
        {heading ? (
          <h2 className="heading-2 mb-8">{heading}</h2>
        ) : null}

        <p className="mb-8 text-sm text-steel" translate="no">Reviews from Google</p>

        {reviews.length > 0 ? (
          <div className="max-w-3xl border-t border-line">
            {reviews.map((review, index) => (
              <ReviewCard key={`${review.authorName}-${review.relativeTime}-${index}`} review={review} />
            ))}
          </div>
        ) : null}

        <ReviewLinks mapsUrl={mapsUrl} compact={compact} />
      </div>
    </section>
  )
}

/**
 * Live Google reviews from the cached Places function.
 * The rating line renders only when Google reports 5 or more reviews.
 * If the function is unavailable, the cards stay hidden and the review link remains.
 * Review text is never hardcoded. No AggregateRating schema is emitted.
 */
export default function GoogleReviews({
  fallback = null,
  showIntro = true,
  heading,
  max = 5,
  compact = false,
}: GoogleReviewsProps) {
  const [data, setData] = useState<PublicReviews | null>(null)
  const visibleHeading = heading ?? (showIntro ? 'What homeowners say on Google' : undefined)

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      try {
        const response = await fetch('/api/reviews', { headers: { Accept: 'application/json' } })
        if (!response.ok) return
        const body: unknown = await response.json()
        if (!cancelled && isPublicReviews(body)) setData(body)
      } catch {
        // Keep the review link. Do not log to the visitor console.
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      {fallback}
      <ReviewsSection data={data} heading={visibleHeading} max={max} compact={compact} />
    </>
  )
}
