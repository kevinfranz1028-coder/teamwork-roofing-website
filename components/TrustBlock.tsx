import ReviewLinkPlaceholder from './ReviewLinkPlaceholder'

const items = [
  {
    title: 'Lifetime workmanship warranty',
    text: 'Our work is backed by a lifetime workmanship warranty',
  },
  {
    title: 'Licensed and insured',
    text: 'Kansas licensed roofing contractor, license #26-004886',
  },
  {
    title: 'Local Overland Park Office',
    text: '8595 College Blvd, Suite 150-J, Overland Park, KS 66210',
  },
]

export default function TrustBlock() {
  return (
    <div className="mx-auto max-w-4xl">
      <ol className="mb-8 border-t border-line">
        {items.map((item, index) => (
          <li key={item.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
            <span className="label">{String(index + 1).padStart(2, '0')}</span>
            <span>
              <span className="block text-lg text-paper">{item.title}</span>
              <span className="mt-1 block text-sm text-steel">{item.text}</span>
            </span>
          </li>
        ))}
      </ol>
      <ReviewLinkPlaceholder />
    </div>
  )
}
