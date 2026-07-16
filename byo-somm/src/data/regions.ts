import type {Region} from './types';

export const regions: Region[] = [
  {
    slug: 'barossa-valley',
    name: 'Barossa Valley',
    state: 'South Australia',
    climate: 'Warm continental',
    established: '1840s',
    signatureGrapes: ['Shiraz', 'Grenache', 'Mataro'],
    blurb:
      'Australia’s most famous red-wine region — home to rich, powerful Shiraz and some of the oldest vines on earth.',
    detail: [
      'The Barossa, an hour north-east of Adelaide, was settled by German and English migrants in the 1840s. Many of those original plantings survive today as gnarled, ungrafted old vines that give the region its trademark depth.',
      'Barossa Shiraz is generous and full-bodied: think dark plum, blackberry, chocolate and warm spice, often with a plush, velvety texture from oak ageing.',
      'The cooler, higher Eden Valley sub-region to the east is prized for age-worthy Riesling that ages toward toast and honey.',
    ],
  },
  {
    slug: 'margaret-river',
    name: 'Margaret River',
    state: 'Western Australia',
    climate: 'Maritime',
    established: '1960s',
    signatureGrapes: ['Cabernet Sauvignon', 'Chardonnay', 'Sauvignon Blanc'],
    blurb:
      'A maritime region three hours south of Perth, famed for structured Cabernet and taut, mineral Chardonnay.',
    detail: [
      'Though young by Australian standards, Margaret River punches well above its size — producing roughly a fifth of the country’s premium wine from under 3% of its grapes.',
      'Its Cabernet Sauvignon is elegant and firmly structured, with cassis, bay leaf and fine tannin. Chardonnay is tight and citrus-driven with a saline edge.',
      'The Indian Ocean on three sides moderates temperature, giving a long, even ripening season.',
    ],
  },
  {
    slug: 'yarra-valley',
    name: 'Yarra Valley',
    state: 'Victoria',
    climate: 'Cool',
    established: '1830s',
    signatureGrapes: ['Pinot Noir', 'Chardonnay'],
    blurb:
      'Victoria’s cool-climate heartland, just outside Melbourne — the home of silky Pinot Noir and elegant sparkling.',
    detail: [
      'One of Australia’s oldest wine regions, the Yarra fell dormant in the early 1900s and was replanted from the 1960s. Its cool climate and range of altitudes suit delicate varieties.',
      'Yarra Pinot Noir is fragrant and light-to-medium bodied — red cherry, forest floor and fine, silky tannin. Chardonnay leans restrained and flinty.',
      'The region is also a benchmark for traditional-method sparkling wine.',
    ],
  },
  {
    slug: 'hunter-valley',
    name: 'Hunter Valley',
    state: 'New South Wales',
    climate: 'Warm humid',
    established: '1820s',
    signatureGrapes: ['Semillon', 'Shiraz'],
    blurb:
      'The oldest wine region in Australia, north of Sydney, known for its singular ageless Semillon.',
    detail: [
      'Vines were planted in the Hunter in the 1820s, making it Australia’s oldest continually producing wine region. Despite a warm, humid climate, it produces wines of surprising finesse.',
      'Hunter Semillon is picked early and low in alcohol; young it is crisp and neutral, but with a decade in bottle it develops honey, toast and lanolin — one of the wine world’s great transformations.',
      'Hunter Shiraz is medium-bodied and earthy, often called "soft and savoury" rather than powerful.',
    ],
  },
  {
    slug: 'clare-valley',
    name: 'Clare Valley',
    state: 'South Australia',
    climate: 'Warm days, cool nights',
    established: '1840s',
    signatureGrapes: ['Riesling', 'Shiraz'],
    blurb:
      'A high-altitude South Australian valley that produces Australia’s most distinctive dry Riesling.',
    detail: [
      'Clare’s warm days and cold nights preserve acidity in white grapes, giving Riesling that is bone-dry, intensely limey and racy — built to age for decades.',
      'It was also one of the first regions to adopt the screwcap, protecting that delicate citrus character.',
      'Clare Shiraz and Cabernet are firm and structured, with mint and dark fruit.',
    ],
  },
  {
    slug: 'mclaren-vale',
    name: 'McLaren Vale',
    state: 'South Australia',
    climate: 'Warm maritime',
    established: '1850s',
    signatureGrapes: ['Grenache', 'Shiraz', 'Mataro'],
    blurb:
      'A coastal region south of Adelaide, increasingly celebrated for old-vine Grenache and Mediterranean varieties.',
    detail: [
      'Sea breezes off Gulf St Vincent temper McLaren Vale’s warmth, and its old Grenache bush vines are enjoying a renaissance — producing bright, perfumed, medium-bodied reds.',
      'Shiraz here is riper and rounder than the Barossa, with a savoury, chocolatey edge.',
      'The region is a leader in organic and biodynamic farming and alternative varieties like Fiano and Nero d’Avola.',
    ],
  },
  {
    slug: 'tasmania',
    name: 'Tasmania',
    state: 'Tasmania',
    climate: 'Cool maritime',
    established: '1990s (modern)',
    signatureGrapes: ['Pinot Noir', 'Chardonnay', 'Riesling'],
    blurb:
      'Australia’s coolest wine state, producing crisp sparkling wine and delicate, high-acid Pinot Noir.',
    detail: [
      'Tasmania’s cool climate and long ripening season make it Australia’s premier source of fruit for traditional-method sparkling wine.',
      'Still Pinot Noir and Chardonnay are precise, high-acid and finely detailed, closer in style to cool-climate Europe than the mainland.',
      'Riesling and Pinot Gris round out a distinctly cool-climate line-up.',
    ],
  },
  {
    slug: 'coonawarra',
    name: 'Coonawarra',
    state: 'South Australia',
    climate: 'Cool maritime',
    established: '1890s',
    signatureGrapes: ['Cabernet Sauvignon'],
    blurb:
      'A narrow strip of red "terra rossa" soil in SA’s far south, producing benchmark Cabernet Sauvignon.',
    detail: [
      'Coonawarra’s fame rests on a cigar-shaped band of iron-rich red loam over limestone — the famous "terra rossa" — that is ideally suited to Cabernet Sauvignon.',
      'The wines are structured and long-lived, with cassis, mint, eucalyptus and firm tannin.',
      'It is one of the few Australian regions defined as much by soil as by climate.',
    ],
  },
];

export function getRegion(slug: string) {
  return regions.find((r) => r.slug === slug);
}
