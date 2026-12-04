const promises = [
  { title: 'Teamwork Warranty', description: 'Backed by our commitment' },
  { title: 'Same-Week Inspection', description: 'Fast response guaranteed' },
  { title: 'Clean Site Guarantee', description: 'Your property protected' },
  { title: 'Photo-Proof Inspection', description: 'Complete documentation' },
  { title: 'Teamwork Financing', description: 'Flexible payment options' },
]

export default function PromiseStrip() {
  return (
    <div className="border-y border-line">
      <ul className="container-custom grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
        {promises.map((promise) => (
          <li key={promise.title} className="bg-graphite px-4 py-6">
            <h2 className="text-sm font-medium text-paper">{promise.title}</h2>
            <p className="mt-1 text-xs text-steel">{promise.description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
