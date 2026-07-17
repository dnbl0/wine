import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {ChevronRight} from '@/components/icons';
import {grapes} from '@/data/grapes';
import {TYPE_LABEL, TYPE_DOT} from '@/data/types';

export const metadata = {title: 'Grape varieties — BYO somm'};

export default function GrapesPage() {
  return (
    <>
      <AppBar showBack backHref="/learn" crumb="Grapes" />

      <div className="byo-detailhero">
        <Illustration name="grape_variety_01" variant="cutout" alt="Bunch of grapes" priority />
      </div>

      <div style={{marginBottom: 18}}>
        <span className="byo-eyebrow">Learn · Grapes</span>
        <h1 className="byo-display">Meet the grapes</h1>
        <p className="byo-lede">
          The varieties behind every bottle — what they taste like and why
          you’ll love them.
        </p>
      </div>

      <div className="byo-stack">
        {grapes.map((g) => (
          <Link
            key={g.slug}
            href={`/learn/grapes/${g.slug}`}
            className="byo-row byo-sticker-sm byo-press">
            <span
              className="byo-row-dot"
              style={{background: TYPE_DOT[g.type]}}
              aria-hidden
            />
            <span className="byo-row-text">
              <span className="byo-row-title">{g.name}</span>
              <span className="byo-row-meta">
                {TYPE_LABEL[g.type]} · {g.body} body
              </span>
            </span>
            <ChevronRight size={20} />
          </Link>
        ))}
      </div>
    </>
  );
}
