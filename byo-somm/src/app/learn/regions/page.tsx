import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {ChevronRight} from '@/components/icons';
import {regions} from '@/data/regions';

export const metadata = {title: 'Wine regions — BYO somm'};

export default function RegionsPage() {
  return (
    <>
      <AppBar showBack backHref="/learn" crumb="Regions" />

      <div className="byo-detailhero">
        <Illustration name="vineyard" alt="Vineyard with grapes and a barrel" priority />
      </div>

      <div style={{marginBottom: 18}}>
        <span className="byo-eyebrow">Learn · Regions</span>
        <h1 className="byo-display">Where it grows</h1>
        <p className="byo-lede">
          From the warm Barossa to cool Tasmania — the places that shape
          Australian wine.
        </p>
      </div>

      <div className="byo-stack">
        {regions.map((r) => (
          <Link
            key={r.slug}
            href={`/learn/regions/${r.slug}`}
            className="byo-row byo-sticker-sm byo-press">
            <span className="byo-row-text">
              <span className="byo-row-title">{r.name}</span>
              <span className="byo-row-meta">
                {r.state} · {r.signatureGrapes.slice(0, 2).join(', ')}
              </span>
            </span>
            <ChevronRight size={20} />
          </Link>
        ))}
      </div>
    </>
  );
}
