import {notFound} from 'next/navigation';
import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {Tag} from '@/components/Tag';
import {WineCard} from '@/components/WineCard';
import {grapes, getGrape} from '@/data/grapes';
import {winesOfGrape} from '@/data/wines';
import {TYPE_LABEL} from '@/data/types';
import {artForGrape} from '@/lib/art';

export function generateStaticParams() {
  return grapes.map((g) => ({slug: g.slug}));
}

export function generateMetadata({params}: {params: Promise<{slug: string}>}) {
  return params.then(({slug}) => {
    const grape = getGrape(slug);
    return {title: grape ? `${grape.name} — BYO somm` : 'Grape — BYO somm'};
  });
}

export default async function GrapeDetailPage({
  params,
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;
  const grape = getGrape(slug);
  if (!grape) notFound();
  const wines = winesOfGrape(grape.slug);

  return (
    <>
      <AppBar showBack backHref="/learn/grapes" crumb={TYPE_LABEL[grape.type]} />

      <div className="byo-detailhero">
        <Illustration name={artForGrape(grape.slug)} variant="cutout" alt={grape.name} priority />
      </div>

      <div style={{marginBottom: 4}}>
        <span className="byo-eyebrow">
          {TYPE_LABEL[grape.type]} · {grape.body} body
        </span>
        <h1 className="byo-display">{grape.name}</h1>
        {grape.pronunciation ? (
          <p
            style={{
              fontStyle: 'italic',
              color: 'var(--byo-muted)',
              fontWeight: 600,
              margin: '2px 0 6px',
            }}>
            “{grape.pronunciation}”
          </p>
        ) : null}
        <p className="byo-lede">{grape.blurb}</p>
      </div>

      <div className="byo-section">
        <div className="byo-section-title">Tastes like</div>
        <div className="byo-tags">
          {grape.tasting.map((t) => (
            <Tag key={t} label={t} color="terracotta" />
          ))}
        </div>
      </div>

      <div className="byo-section">
        <div className="byo-section-title">Pairs with</div>
        <div className="byo-tags">
          {grape.foodPairings.map((f) => (
            <Tag key={f} label={f} color="green" />
          ))}
        </div>
      </div>

      <div className="byo-section">
        <div className="byo-section-title">About</div>
        <div className="byo-prose">
          {grape.detail.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <div className="byo-section">
        <div className="byo-section-title">Where to find it</div>
        <div className="byo-tags">
          {grape.keyRegions.map((r) => (
            <Tag key={r} label={r} color="gold" />
          ))}
        </div>
      </div>

      {wines.length > 0 ? (
        <div className="byo-section">
          <div className="byo-section-title">Wines to try</div>
          <div className="byo-stack">
            {wines.map((w) => (
              <WineCard key={w.slug} wine={w} />
            ))}
          </div>
        </div>
      ) : null}

      <div className="byo-section">
        <Link href="/learn/grapes" className="byo-cta byo-cta-secondary">
          All grapes
        </Link>
      </div>
    </>
  );
}
