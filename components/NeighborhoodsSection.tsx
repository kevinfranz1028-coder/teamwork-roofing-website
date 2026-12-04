interface NeighborhoodsSectionProps {
  city: string
  neighborhoods: string[]
}

export default function NeighborhoodsSection({ city, neighborhoods }: NeighborhoodsSectionProps) {
  return (
    <section className="section-padding border-b border-line">
      <div className="container-custom max-w-4xl">
        <h2 className="heading-3 mb-6">Neighborhoods We Serve in {city}</h2>
        <ul className="grid grid-cols-1 gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {neighborhoods.map((neighborhood) => (
            <li key={neighborhood} className="border-b border-line py-3 text-sm text-steel">
              {neighborhood}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
