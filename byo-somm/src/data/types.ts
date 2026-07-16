export type WineType = 'red' | 'white' | 'rose' | 'sparkling' | 'fortified';

export type Region = {
  slug: string;
  name: string;
  state: string;
  climate: string;
  established: string;
  signatureGrapes: string[];
  blurb: string;
  detail: string[];
};

export type Grape = {
  slug: string;
  name: string;
  type: WineType;
  pronunciation?: string;
  body: 'light' | 'medium' | 'full';
  blurb: string;
  tasting: string[];
  foodPairings: string[];
  keyRegions: string[];
  detail: string[];
};

export type Wine = {
  slug: string;
  name: string;
  producer: string;
  vintage: number;
  type: WineType;
  grapeSlug: string;
  regionSlug: string;
  abv: number;
  priceAud: number;
  tasting: string;
  notes: string[];
  pairings: string[];
  /** Fake barcode used by the simulated scan flow. */
  barcode: string;
};

export type GlossaryTerm = {
  term: string;
  definition: string;
  category: 'tasting' | 'winemaking' | 'service' | 'label';
};

export type TastingStep = {
  step: string;
  title: string;
  body: string;
  cues: string[];
};

export type PairingRule = {
  heading: string;
  body: string;
  examples: string[];
};

export const TYPE_LABEL: Record<WineType, string> = {
  red: 'Red',
  white: 'White',
  rose: 'Rosé',
  sparkling: 'Sparkling',
  fortified: 'Fortified',
};

export const TYPE_DOT: Record<WineType, string> = {
  red: '#8f2f24',
  white: '#e0a62e',
  rose: '#d98a86',
  sparkling: '#e6d27a',
  fortified: '#7a3b1e',
};
