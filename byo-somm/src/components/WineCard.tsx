import Link from 'next/link';
import type {Wine} from '@/data/types';
import {TYPE_LABEL, TYPE_DOT} from '@/data/types';
import {getRegion} from '@/data/regions';
import {Illustration} from './Illustration';
import {artForType} from '@/lib/art';
import {ChevronRight} from './icons';

/** A wine summary row with an illustrated thumbnail. */
export function WineCard({wine}: {wine: Wine}) {
  const region = getRegion(wine.regionSlug);
  return (
    <Link
      href={`/wine/${wine.slug}`}
      className="byo-row byo-sticker-sm byo-press">
      <span className="byo-row-thumb">
        <Illustration name={artForType(wine.type)} />
      </span>
      <span className="byo-row-text">
        <span className="byo-row-title">
          {wine.producer} {wine.name}
        </span>
        <span className="byo-row-meta">
          <span
            className="byo-row-dot"
            style={{
              background: TYPE_DOT[wine.type],
              width: 10,
              height: 10,
              display: 'inline-block',
              verticalAlign: 'middle',
              marginRight: 6,
            }}
          />
          {wine.vintage} · {TYPE_LABEL[wine.type]} · {region?.name}
        </span>
      </span>
      <ChevronRight size={20} />
    </Link>
  );
}
