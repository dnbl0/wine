import Link from 'next/link';
import {ChevronRight} from './icons';

/**
 * A tappable list row rendered as a sticker card. Used for regions, grapes,
 * glossary items and saved wines.
 */
export function ListRow({
  href,
  title,
  meta,
  leading,
  trailing,
  dotColor,
}: {
  href: string;
  title: string;
  meta?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  dotColor?: string;
}) {
  return (
    <Link href={href} className="byo-row byo-sticker-sm byo-press">
      {dotColor ? (
        <span className="byo-row-dot" style={{background: dotColor}} />
      ) : null}
      {leading ? <span className="byo-row-lead">{leading}</span> : null}
      <span className="byo-row-text">
        <span className="byo-row-title">{title}</span>
        {meta ? <span className="byo-row-meta">{meta}</span> : null}
      </span>
      {trailing ?? <ChevronRight size={20} />}
    </Link>
  );
}
