import {notFound} from 'next/navigation';
import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {Tag} from '@/components/Tag';
import {WineCard} from '@/components/WineCard';
import {regions, getRegion} from '@/data/regions';
import {winesInRegion} from '@/data/wines';

export function generateStaticParams() {
  return regions.map((r) => ({slug: r.slug}));
}

export function generateMetadata({params}: {params: Promise<{slug: string}>}) {
  return params.then(({slug}) => {
    const region = getRegion(slug);
    return {title: region ? `${region.name} — BYO somm` : 'Region — BYO somm'};
  });
}

export default async function RegionDetailPage({
  params,
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;
  const region = getRegion(slug);
  if (!region) notFound();
  const wines = winesInRegion(region.slug);

  return (
    <>
      <AppBar showBack backHref="/learn/regions" crumb={region.state} />

      <div className="byo-detailhero">
        <Illustration name="vineyard" alt={`Vineyards of ${region.name}`} priority />
      </div>

      <div style={{marginBottom: 4}}>
        <span className="byo-eyebrow">Region · {region.state}</span>
        <h1 className="byo-display">{region.name}</h1>
        <p className="byo-lede">{region.blurb}</p>
      </div>

      <div className="byo-facts byo-mt-lg">
        <div className="byo-fact">
          <div className="byo-fact-label">State</div>
          <div className="byo-fact-value">{region.state}</div>
        </div>
        <div className="byo-fact">
          <div className="byo-fact-label">Climate</div>
          <div className="byo-fact-value">{region.climate}</div>
        </div>
        <div className="byo-fact">
          <div className="byo-fact-label">Established</div>
          <div className="byo-fact-value">{region.established}</div>
        </div>
        <div className="byo-fact">
          <div className="byo-fact-label">Known for</div>
          <div className="byo-fact-value">{region.signatureGrapes[0]}</div>
        </div>
      </div>

      <div className="byo-section">
        <div className="byo-section-title">Signature grapes</div>
        <div className="byo-tags">
          {region.signatureGrapes.map((g) => (
            <Tag key={g} label={g} color="terracotta" />
          ))}
        </div>
      </div>

      <div className="byo-section">
        <div className="byo-section-title">About</div>
        <div className="byo-prose">
          {region.detail.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      {wines.length > 0 ? (
        <div className="byo-section">
          <div className="byo-section-title">Wines from here</div>
          <div className="byo-stack">
            {wines.map((w) => (
              <WineCard key={w.slug} wine={w} />
            ))}
          </div>
        </div>
      ) : null}

      <div className="byo-section">
        <Link href="/learn/regions" className="byo-cta byo-cta-secondary">
          All regions
        </Link>
      </div>
    </>
  );
}
