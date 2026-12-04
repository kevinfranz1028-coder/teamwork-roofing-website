const GOOGLE_REVIEW_URL = 'https://g.page/r/CVVPS85R7u0JEBM/review'

export default function ReviewLinkPlaceholder() {
  if (!GOOGLE_REVIEW_URL) {
    return null
  }

  return (
    <div>
      <a
        href={GOOGLE_REVIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary"
      >
        Leave us a Google review
      </a>
    </div>
  )
}
