import type {Grape} from './types';

export const grapes: Grape[] = [
  {
    slug: 'shiraz',
    name: 'Shiraz',
    type: 'red',
    pronunciation: 'shi-RAHZ',
    body: 'full',
    blurb:
      'Australia’s signature red — the same grape as Syrah, but bolder, riper and more generous down under.',
    tasting: ['Blackberry', 'Plum', 'Black pepper', 'Dark chocolate', 'Spice'],
    foodPairings: ['Grilled lamb', 'BBQ beef', 'Aged cheddar', 'Mushroom'],
    keyRegions: ['Barossa Valley', 'McLaren Vale', 'Hunter Valley'],
    detail: [
      'Shiraz thrives across Australia, changing character with climate. Warm regions like the Barossa give powerful, full-bodied wines; cooler regions give a peppery, medium-bodied, more elegant style.',
      'It’s an easy grape for beginners to love: ripe fruit, soft tannin and a warming, spicy finish.',
    ],
  },
  {
    slug: 'cabernet-sauvignon',
    name: 'Cabernet Sauvignon',
    type: 'red',
    pronunciation: 'ca-ber-NAY so-vin-YON',
    body: 'full',
    blurb:
      'The structured, age-worthy classic — firm tannin, cassis and a savoury herbal edge.',
    tasting: ['Blackcurrant', 'Cassis', 'Bay leaf', 'Cedar', 'Mint'],
    foodPairings: ['Steak', 'Roast lamb', 'Hard cheese'],
    keyRegions: ['Margaret River', 'Coonawarra'],
    detail: [
      'Cabernet is built around firm tannin and high acidity, which is why it ages so well. Young it can feel grippy; with time it softens and reveals cedar and tobacco.',
      'In Coonawarra and Margaret River it produces some of the Southern Hemisphere’s finest examples.',
    ],
  },
  {
    slug: 'pinot-noir',
    name: 'Pinot Noir',
    type: 'red',
    pronunciation: 'PEE-no NWAR',
    body: 'light',
    blurb:
      'Light, silky and perfumed — the red for people who think they only like whites.',
    tasting: ['Red cherry', 'Raspberry', 'Forest floor', 'Rose', 'Earth'],
    foodPairings: ['Duck', 'Salmon', 'Mushroom risotto', 'Roast chicken'],
    keyRegions: ['Yarra Valley', 'Tasmania'],
    detail: [
      'Pinot Noir is thin-skinned and fussy to grow, rewarding only the coolest sites. The result is a pale, delicate wine with silky tannin and bright acidity.',
      'It pairs with a huge range of food thanks to its lighter body and savoury character.',
    ],
  },
  {
    slug: 'grenache',
    name: 'Grenache',
    type: 'red',
    pronunciation: 'gren-ASH',
    body: 'medium',
    blurb:
      'Bright, juicy and perfumed — old-vine Grenache is one of Australia’s most exciting revivals.',
    tasting: ['Raspberry', 'Strawberry', 'White pepper', 'Dried herbs'],
    foodPairings: ['Charcuterie', 'Roast vegetables', 'Lamb tagine'],
    keyRegions: ['McLaren Vale', 'Barossa Valley'],
    detail: [
      'Long used as a blending grape, Grenache is now prized on its own for its bright red fruit and lighter, more savoury profile — often compared to a warmer-climate Pinot.',
      'Old bush-vine Grenache from McLaren Vale is especially sought after.',
    ],
  },
  {
    slug: 'chardonnay',
    name: 'Chardonnay',
    type: 'white',
    pronunciation: 'shar-do-NAY',
    body: 'medium',
    blurb:
      'The world’s most versatile white — from lean and flinty to rich and buttery, depending on how it’s made.',
    tasting: ['Stone fruit', 'Citrus', 'Melon', 'Hazelnut', 'Butter (if oaked)'],
    foodPairings: ['Roast chicken', 'Creamy pasta', 'Grilled fish'],
    keyRegions: ['Margaret River', 'Yarra Valley', 'Tasmania'],
    detail: [
      'Chardonnay is a winemaker’s grape — its flavour comes as much from technique (oak, lees, malolactic fermentation) as from the fruit itself.',
      'Modern Australian Chardonnay has moved away from heavy oak toward a tighter, more mineral, citrus-driven style.',
    ],
  },
  {
    slug: 'riesling',
    name: 'Riesling',
    type: 'white',
    pronunciation: 'REES-ling',
    body: 'light',
    blurb:
      'Crisp, aromatic and bone-dry in Australia — all lime, green apple and racy acidity.',
    tasting: ['Lime', 'Green apple', 'Jasmine', 'Wet stone', 'Toast (with age)'],
    foodPairings: ['Thai food', 'Sushi', 'Fresh oysters', 'Spicy chicken'],
    keyRegions: ['Clare Valley', 'Barossa Valley', 'Tasmania'],
    detail: [
      'Australian Riesling is almost always dry, unlike the off-dry German style. Its high acidity makes it a superb food wine and lets it age for decades.',
      'With time in bottle it develops a distinctive toasty, honeyed, faintly petrol-like character that enthusiasts adore.',
    ],
  },
  {
    slug: 'semillon',
    name: 'Semillon',
    type: 'white',
    pronunciation: 'SEM-ee-yon',
    body: 'light',
    blurb:
      'The Hunter Valley’s ageless speciality — crisp and neutral young, glorious and toasty with age.',
    tasting: ['Lemon', 'Green apple', 'Grass', 'Honey & toast (aged)'],
    foodPairings: ['Fish and chips', 'Oysters', 'Goat cheese'],
    keyRegions: ['Hunter Valley', 'Barossa Valley'],
    detail: [
      'Picked early and low in alcohol, young Hunter Semillon is zippy and understated. Cellared for 5–10 years it transforms into a rich, toasty, honeyed wine — with no oak involved.',
      'It is one of Australia’s most distinctive and undervalued whites.',
    ],
  },
  {
    slug: 'sauvignon-blanc',
    name: 'Sauvignon Blanc',
    type: 'white',
    pronunciation: 'SO-vin-yon BLAHNK',
    body: 'light',
    blurb:
      'Zesty and aromatic, bursting with green fruit and herbs — an easy, refreshing crowd-pleaser.',
    tasting: ['Passionfruit', 'Gooseberry', 'Cut grass', 'Lime', 'Capsicum'],
    foodPairings: ['Goat cheese', 'Salads', 'Grilled prawns', 'Green herbs'],
    keyRegions: ['Margaret River', 'Adelaide Hills'],
    detail: [
      'Sauvignon Blanc is loved for its punchy aromatics and mouth-watering acidity. It’s usually unoaked and best drunk young and fresh.',
      'In Margaret River it is often blended with Semillon (SBS) for extra texture.',
    ],
  },
];

export function getGrape(slug: string) {
  return grapes.find((g) => g.slug === slug);
}
