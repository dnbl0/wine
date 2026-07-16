import {notFound} from 'next/navigation';
import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {WineDetail} from '@/components/WineDetail';
import {wines, getWine} from '@/data/wines';
import {getRegion} from '@/data/regions';
import {getGrape} from '@/data/grapes';
import {TYPE_LABEL} from '@/data/types';
import {artForType} from '@/lib/art';

export function generateStaticParams() {
  return wines.map((w) => ({slug: w.slug}));
}

export function generateMetadata({params}: {params: Promise<{slug: string}>}) {
  return params.then(({slug}) => {
    const wine = getWine(slug);
    return {
      title: wine
        ? `${wine.producer} ${wine.name} — BYO somm`
        : 'Wine — BYO somm',
    };
  });
}

export default async function WinePage({
  params,
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;
  const wine = getWine(slug);
  if (!wine) notFound();

  const region = getRegion(wine.regionSlug);
  const grape = getGrape(wine.grapeSlug);

  return (
    <>
      <AppBar showBack crumb={TYPE_LABEL[wine.type]} />

      <div className="byo-detailhero">
        <span className="byo-detailhero-badge byo-pill">
          {TYPE_LABEL[wine.type]}
        </span>
        <Illustration
          name={artForType(wine.type)}
          alt={`${wine.producer} ${wine.name}`}
          priority
        />
      </div>

      <div style={{marginBottom: 4}}>
        <span className="byo-eyebrow">{wine.producer}</span>
        <h1 className="byo-display">
          {wine.name} {wine.vintage}
        </h1>
        {region && grape ? (
          <p className="byo-lede">
            {grape.name} from {region.name}, {region.state}
          </p>
        ) : null}
      </div>

      <div className="byo-facts byo-mt-lg">
        <div className="byo-fact">
          <div className="byo-fact-label">Vintage</div>
          <div className="byo-fact-value">{wine.vintage}</div>
        </div>
        <div className="byo-fact">
          <div className="byo-fact-label">Grape</div>
          <div className="byo-fact-value">
            {grape ? (
              <Link href={`/learn/grapes/${grape.slug}`}>{grape.name}</Link>
            ) : (
              '—'
            )}
          </div>
        </div>
        <div className="byo-fact">
          <div className="byo-fact-label">Region</div>
          <div className="byo-fact-value">
            {region ? (
              <Link href={`/learn/regions/${region.slug}`}>{region.name}</Link>
            ) : (
              '—'
            )}
          </div>
        </div>
        <div className="byo-fact">
          <div className="byo-fact-label">Alcohol</div>
          <div className="byo-fact-value">{wine.abv}% ABV</div>
        </div>
        <div className="byo-fact">
          <div className="byo-fact-label">Typical price</div>
          <div className="byo-fact-value">${wine.priceAud} AUD</div>
        </div>
      </div>

      <div className="byo-mt-lg">
        <WineDetail wine={wine} />
      </div>
    </>
  );
}
