import type {IllustrationName} from '@/components/Illustration';
import type {WineType} from '@/data/types';

/** Pick a brand illustration for a wine type. */
export function artForType(type: WineType): IllustrationName {
  switch (type) {
    case 'red':
      return 'decanter';
    case 'white':
      return 'pour-white';
    case 'rose':
      return 'ice-bucket';
    case 'sparkling':
      return 'ice-bucket';
    case 'fortified':
      return 'swirl';
    default:
      return 'swirl';
  }
}

/** Pick a grape-specific illustration. 6 illustrations for 8 grapes. */
export function artForGrape(slug: string): IllustrationName {
  switch (slug) {
    case 'shiraz':
      return 'grape_variety_01';
    case 'cabernet-sauvignon':
      return 'grape_variety_02';
    case 'pinot-noir':
      return 'grape_variety_03';
    case 'grenache':
      return 'grape_variety_04';
    case 'chardonnay':
    case 'semillon':
      return 'grape_variety_05';
    case 'riesling':
    case 'sauvignon-blanc':
      return 'grape_variety_06';
    default:
      return 'grape_variety_01';
  }
}
