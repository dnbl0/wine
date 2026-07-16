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
