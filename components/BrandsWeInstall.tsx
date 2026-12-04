interface Brand {
  name: string
  href: string
}

interface BrandsWeInstallProps {
  variant?: 'full' | 'compact' | 'rule'
  title?: string
  showDisclaimer?: boolean
  brandList?: Brand[]
}

export const DEFAULT_BRANDS: Brand[] = [
  { name: 'GAF', href: 'https://www.gaf.com/en-us/roofing-materials/residential-roofing-materials/shingles/timberline-hdz' },
  { name: 'CertainTeed', href: 'https://www.certainteed.com/products/residential-roofing-products/landmark' },
  { name: 'Malarkey', href: 'https://www.malarkeyroofing.com/products/shingles-overview/highlander-shingles/' },
  { name: 'Owens Corning', href: 'https://www.owenscorning.com/en-us/roofing/duration-series-shingles' },
  { name: 'TAMKO', href: 'https://www.tamko.com/heritage' },
  { name: 'IKO', href: 'https://www.iko.com/na/products/residential-roofing/' },
]

export default function BrandsWeInstall({
  variant = 'full',
  title = 'Brands We Install',
  showDisclaimer = true,
  brandList = DEFAULT_BRANDS,
}: BrandsWeInstallProps) {
  if (variant === 'rule') {
    return (
      <div className="container-custom mt-16">
        <p className="label mb-4">Materials we install</p>
        <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-6">
          {brandList.map((brand) => (
            <li key={brand.name} className="border-b border-line lg:border-b-0">
              <a
                href={brand.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center px-2 py-5 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-steel hover:text-paper"
              >
                {brand.name}
              </a>
            </li>
          ))}
        </ul>
        {showDisclaimer ? <Disclaimer /> : null}
      </div>
    )
  }

  return (
    <section className={`${variant === 'full' ? 'section-padding' : 'py-12'} border-t border-line`}>
      <div className="container-custom">
        <div className="mb-10 max-w-2xl">
          <h2 className={variant === 'full' ? 'heading-2 mb-4' : 'heading-3 mb-4'}>{title}</h2>
          <p className="text-steel">
            We install manufacturer-grade systems based on your home, budget, and storm conditions.
          </p>
        </div>
        <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {brandList.map((brand) => (
            <li key={brand.name} className="border-b border-line">
              <a
                href={brand.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-6 font-mono text-sm uppercase tracking-[0.16em] text-steel hover:text-paper"
              >
                {brand.name}
              </a>
            </li>
          ))}
        </ul>
        {showDisclaimer ? <Disclaimer /> : null}
      </div>
    </section>
  )
}

function Disclaimer() {
  return (
    <p className="mt-6 max-w-3xl text-xs text-steel-dim">
      Brand names and trademarks are the property of their respective owners. Teamwork Roofing Services LLC is an independent contractor and is not affiliated with or endorsed by these manufacturers.
    </p>
  )
}
