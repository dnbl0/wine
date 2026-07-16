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
  | 'vineyard';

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
