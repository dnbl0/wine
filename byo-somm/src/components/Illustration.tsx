import type {CSSProperties} from 'react';

export type IllustrationName =
  | 'corkscrew'
  | 'crate'
  | 'decanter'
  | 'host-pour'
  | 'ice-bucket'
  | 'label'
  | 'scan'
  | 'pour-white'
  | 'sommelier'
  | 'spill'
  | 'swirl'
  | 'flight'
  | 'notes'
  | 'toast'
  | 'vineyard'
  | 'wine-glass'
  | 'grape_variety_01'
  | 'grape_variety_02'
  | 'grape_variety_03'
  | 'grape_variety_04'
  | 'grape_variety_05'
  | 'grape_variety_06'
  | 'food_pairing_01'
  | 'food_pairing_02'
  | 'food_pairing_03'
  | 'food_pairing_04'
  | 'food_pairing_05'
  | 'food_pairing_06'
  | 'food_pairing_07'
  | 'food_pairing_08';

/**
 * Hand-drawn brand illustrations. `sage` renders the full artwork on its
 * sage background (great for full-bleed heroes). `cutout` renders the
 * transparent version to sit on any coloured block.
 */
export function Illustration({
  name,
  variant = 'sage',
  alt = '',
  className,
  style,
  priority,
}: {
  name: IllustrationName;
  variant?: 'sage' | 'cutout';
  alt?: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
}) {
  const folder = variant === 'sage' ? 'sage' : 'cutout';
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/illustrations/${folder}/${name}.png`}
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
