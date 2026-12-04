/**
 * Job photos for the B2 Architectural Steel site.
 *
 * Files live in public/images/work/. Alt text is taken from the photo manifest.
 * Hero frames are 900–1200px, so the layout uses a split panel rather than a
 * full-bleed banner. To swap in a larger original later, replace `src`,
 * `width`, and `height` on the same key. Do not rename the key.
 *
 * Files named bates-before-* are before shots. Do not present them as finished work.
 */

export interface WorkPhoto {
  src: string
  width: number
  height: number
  alt: string
}

function photo(file: string, width: number, height: number, alt: string): WorkPhoto {
  return { src: `/images/work/${file}`, width, height, alt }
}

export const HERO = {
  garage: photo(
    'bates-after-garage-01-900.webp',
    900,
    1200,
    'Newly painted cream stucco home with black trim, a new dark shingle roof and new gutters, by Teamwork Roofing in Olathe'
  ),
  entry: photo(
    'bates-after-entry-01-900.webp',
    900,
    1200,
    'Arched front entry of an Olathe home after a full exterior refresh: new paint, gutters and roof'
  ),
  side: photo(
    'bates-after-side-01-900.webp',
    900,
    1200,
    'Side of an Olathe home with fresh cream paint, new black gutters and a new roof'
  ),
  front: photo(
    'bates-after-front-01-1200.webp',
    1200,
    675,
    'Two-story Olathe home with a newly installed dark shingle roof'
  ),
}

export interface ComparePair {
  id: string
  title: string
  caption: string
  location: string
  scope: string
  before: WorkPhoto
  after: WorkPhoto
}

export const COMPARE_PAIRS: ComparePair[] = [
  {
    id: 'bates-garage',
    title: 'Bates garage',
    caption: 'Olathe',
    location: 'Olathe, KS',
    scope: 'Exterior paint and gutters',
    before: photo('bates-before-garage-01-900.webp', 900, 1200, 'Olathe home garage before exterior paint, olive siding'),
    after: photo('bates-after-garage-01-900.webp', 900, 1200, 'Same Olathe garage after exterior paint and new gutters, cream with black trim'),
  },
  {
    id: 'bates-side',
    title: 'Bates side',
    caption: 'Olathe',
    location: 'Olathe, KS',
    scope: 'Exterior paint',
    before: photo('bates-before-side-01-900.webp', 900, 1200, 'Side of an Olathe home before painting, olive siding'),
    after: photo('bates-after-side-01-900.webp', 900, 1200, 'Same side after painting, cream with black gutters'),
  },
  {
    id: 'marcus-shop-front',
    title: 'Marcus shop, front',
    caption: 'Marcus',
    location: 'Kansas City, KS',
    scope: 'Roof and gutters',
    before: photo('white-shop-before-01-1200.webp', 1200, 900, 'Kansas City, Kansas shop before: faded original roof, no gutters'),
    after: photo('white-shop-after-01-1200.webp', 1200, 900, 'Same shop after: new charcoal shingle roof with a gutter and downspout'),
  },
  {
    id: 'marcus-shop-side',
    title: 'Marcus shop, side',
    caption: 'Marcus',
    location: 'Kansas City, KS',
    scope: 'Roof and gutters',
    before: photo('white-shop-before-02-1200.webp', 1200, 900, 'Detached shop before roof replacement, Kansas City, Kansas'),
    after: photo('white-shop-after-02-1200.webp', 1200, 900, 'Same shop with a new dark roof and gutters'),
  },
  {
    id: 'marcus-house-side',
    title: 'Marcus house, side',
    caption: 'Marcus',
    location: 'Kansas City, KS',
    scope: 'New shingle roof',
    before: photo('white-house-side-before-01-1200.webp', 1200, 900, 'Side of a Kansas City, Kansas home with the original brown roof'),
    after: photo('white-house-side-after-01-1200.webp', 1200, 900, 'Same home with a new black TAMKO shingle roof'),
  },
  {
    id: 'marcus-window',
    title: 'Marcus window',
    caption: 'Marcus',
    location: 'Kansas City, KS',
    scope: 'Metal window wrap',
    before: photo('white-house-window-before-01-1200.webp', 1200, 1600, 'Window with original trim before metal wrap'),
    after: photo('white-house-window-after-01-1200.webp', 1200, 1600, 'Same window after white metal trim wrap'),
  },
  {
    id: 'marcus-front',
    title: 'Marcus front',
    caption: 'Marcus',
    location: 'Kansas City, KS',
    scope: 'New roof and porch beam',
    before: photo('white-house-front-before-01-1200.webp', 1200, 1600, 'Front of a Kansas City, Kansas home with the original roof'),
    after: photo('white-house-front-after-01-1200.webp', 1200, 1600, 'Front porch after a new roof and a metal-wrapped porch beam'),
  },
  {
    id: 'deck-wide',
    title: 'Becky & Dennis deck',
    caption: 'Becky & Dennis',
    location: 'Kansas City, KS',
    scope: 'New wood deck',
    before: photo('white-deck-before-01-1200.webp', 1200, 900, 'Weathered back deck with peeling red railings, Kansas City, Kansas'),
    after: photo('white-deck-after-01-1200.webp', 1200, 900, 'Same home with a brand-new wood deck, railings and stairs'),
  },
  {
    id: 'deck-side',
    title: 'Becky & Dennis deck, side',
    caption: 'Becky & Dennis',
    location: 'Kansas City, KS',
    scope: 'New wood deck',
    before: photo('white-deck-before-02-1200.webp', 1200, 900, 'Old wood deck with failing red railing'),
    after: photo('white-deck-after-02-1200.webp', 1200, 900, 'New wood deck with fresh railings and stairs'),
  },
  {
    id: 'back-door',
    title: 'White back door',
    caption: 'Becky & Dennis',
    location: 'Kansas City, KS',
    scope: 'New entry door',
    before: photo('white-door-before-01-900.webp', 900, 1200, 'Worn wooden back door before replacement'),
    after: photo('white-door-after-01-1200.webp', 1200, 1599, 'New white fan-light entry door after replacement'),
  },
]

export interface GalleryShot {
  id: string
  photo: WorkPhoto
  caption: string
  /** Visible status when the frame is not finished work. */
  status?: 'Before' | 'Tear-off' | 'In progress' | 'Hail'
}

export const GALLERY_SHOTS: GalleryShot[] = [
  { id: 'bates-before-roof', caption: 'Olathe', status: 'Before', photo: photo('bates-before-roof-01-1200.webp', 1200, 675, 'Original roof on an Olathe home before replacement') },
  { id: 'bates-before-inspection', caption: 'Olathe', status: 'Before', photo: photo('bates-before-inspection-01-1200.webp', 1200, 675, 'Roof inspection of an Olathe home before replacement') },
  { id: 'bates-before-hail', caption: 'Olathe', status: 'Before', photo: photo('bates-before-hail-01-1200.webp', 1200, 900, 'Chalk-circled hail damage found during an Olathe inspection') },
  { id: 'marcus-addition', caption: 'Marcus', photo: photo('white-shop-addition-after-01-1200.webp', 1200, 900, 'New shop addition framed and sided in Kansas City, Kansas') },
  { id: 'becky-back-door', caption: 'Becky & Dennis', photo: photo('white-back-door-after-01-1200.webp', 1200, 1599, 'New back door and window trim on a green-sided home') },
  { id: 'becky-roof', caption: 'Becky & Dennis', photo: photo('white-roof-finished-01-900.webp', 900, 1200, 'Finished black shingle roof in Kansas City, Kansas') },
  { id: 'basehor-twilight', caption: 'Basehor', photo: photo('finished-roof-basehor-01-1200.webp', 1200, 675, 'Finished gray architectural shingle roof at twilight in Basehor') },
  { id: 'basehor-sunset', caption: 'Basehor', photo: photo('finished-roof-basehor-02-1200.webp', 1200, 675, 'New roof on a Basehor home at sunset') },
  { id: 'crew-olathe-1', caption: 'Olathe', photo: photo('crew-on-roof-olathe-01-1200.webp', 1200, 675, 'Teamwork Roofing crew installing a new roof in Olathe') },
  { id: 'crew-olathe-2', caption: 'Olathe', photo: photo('crew-on-roof-olathe-02-1200.webp', 1200, 675, 'Roofers working along the ridge of an Olathe roof') },
  { id: 'finished-olathe', caption: 'Olathe', photo: photo('finished-roof-olathe-01-1200.webp', 1200, 675, 'Finished dark architectural shingle roof in Olathe') },
  { id: 'completed-home-olathe', caption: 'Olathe', photo: photo('completed-home-olathe-01-1200.webp', 1200, 675, 'Completed roof on a two-story Olathe home') },
  { id: 'gables-olathe', caption: 'Olathe', photo: photo('completed-roof-gables-olathe-01-1200.webp', 1200, 675, 'New roof gables against a blue sky in Olathe') },
  { id: 'rotten-deck', caption: 'Kansas City, KS', status: 'Tear-off', photo: photo('rotten-deck-kck-01-1200.webp', 1200, 675, 'Rotten roof decking uncovered during tear-off in Kansas City, Kansas') },
  { id: 'tearoff', caption: 'Kansas City, KS', status: 'Tear-off', photo: photo('tearoff-rotten-deck-kck-01-1200.webp', 1200, 900, 'Roof tear-off revealing rotted boards') },
  { id: 'deck-hole', caption: 'Kansas City, KS', status: 'Tear-off', photo: photo('rotted-deck-hole-kck-01-1200.webp', 1200, 675, 'Hole in rotted roof decking found during tear-off') },
  { id: 'new-deck-1', caption: 'Kansas City, KS', status: 'In progress', photo: photo('new-decking-kck-01-1200.webp', 1200, 676, 'New OSB roof decking installed') },
  { id: 'new-deck-2', caption: 'Kansas City, KS', status: 'In progress', photo: photo('new-decking-kck-02-1200.webp', 1200, 900, 'Fresh OSB decking ready for underlayment') },
  { id: 'finished-kck', caption: 'Kansas City, KS', photo: photo('finished-shingles-kck-01-1200.webp', 1200, 900, 'Finished new shingles in Kansas City, Kansas') },
  { id: 'hail-hits', caption: 'Basehor', status: 'Hail', photo: photo('hail-hits-basehor-01-1200.webp', 1200, 800, 'Hail bruises on shingles in Basehor') },
  { id: 'hail-puncture', caption: 'Basehor', status: 'Hail', photo: photo('hail-puncture-basehor-01-1200.webp', 1200, 900, 'Hail puncture through a shingle in Basehor') },
  { id: 'hail-garage-1', caption: 'Olathe', status: 'Hail', photo: photo('hail-garage-olathe-01-1200.webp', 1200, 900, 'Hail dents marked on a garage door in Olathe') },
  { id: 'hail-garage-2', caption: 'Olathe', status: 'Hail', photo: photo('hail-garage-olathe-02-1200.webp', 1200, 800, 'Garage door with hail dents marked in chalk') },
  { id: 'hail-rail', caption: 'Olathe', status: 'Hail', photo: photo('hail-deck-rail-olathe-01-1200.webp', 1200, 900, 'Hail damage on a painted deck post') },
  { id: 'gutter-op', caption: 'Overland Park', photo: photo('finished-gutter-overland-park-01-1200.webp', 1200, 800, 'New shingles and gutter on an Overland Park home') },
]

export const CREW_PHOTO = photo(
  'crew-on-roof-olathe-01-1200.webp',
  1200,
  675,
  'Teamwork Roofing crew installing a new roof in Olathe'
)

export const SERVICE_FIGURES = {
  replacement: photo('bates-after-front-01-1200.webp', 1200, 675, 'Two-story Olathe home with a newly installed dark shingle roof'),
  repair: photo('finished-shingles-kck-01-1200.webp', 1200, 900, 'Finished new shingles in Kansas City, Kansas'),
  gutters: photo('finished-gutter-overland-park-01-1200.webp', 1200, 800, 'New shingles and gutter on an Overland Park home'),
  siding: photo('bates-after-side-01-900.webp', 900, 1200, 'Side of an Olathe home with fresh cream paint, new black gutters and a new roof'),
  windows: photo('white-house-window-after-01-1200.webp', 1200, 1600, 'Same window after white metal trim wrap'),
  storm: photo('hail-hits-basehor-01-1200.webp', 1200, 800, 'Hail bruises on shingles in Basehor'),
}
