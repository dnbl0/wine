import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration, type IllustrationName} from '@/components/Illustration';
import {Tag} from '@/components/Tag';
import {pairingRules} from '@/data/learn';

export const metadata = {title: 'Food & wine pairing — BYO somm'};

const RULE_ART: Record<string, IllustrationName> = {
  'Match weight with weight': 'food_pairing_01',
  'Acidity is your friend': 'food_pairing_02',
  'Tannin loves protein & fat': 'food_pairing_03',
  'Sweet with spicy (or dessert)': 'food_pairing_04',
  'Match the region': 'food_pairing_05',
};

export default function PairingsPage() {
  return (
    <>
      <AppBar showBack backHref="/learn" crumb="Food & wine" />

      <div className="byo-detailhero">
        <Illustration name="toast" alt="Two people toasting with a cheese plate" priority />
      </div>

      <div style={{marginBottom: 18}}>
        <span className="byo-eyebrow">Learn · Pairings</span>
        <h1 className="byo-display">Better together</h1>
        <p className="byo-lede">
          A handful of rules of thumb that make almost any match work.
        </p>
      </div>

      <div className="byo-stack">
        {pairingRules.map((r) => (
          <div key={r.heading} className="byo-cellar-card byo-sticker-sm" style={{position: 'relative'}}>
            <Illustration
              name={RULE_ART[r.heading] ?? 'food_pairing_01'}
              variant="cutout"
              alt=""
              className="byo-card-art"
            />
            <div className="byo-step-title" style={{marginBottom: 6}}>
              {r.heading}
            </div>
            <div className="byo-prose" style={{fontSize: 15}}>
              <p style={{margin: 0}}>{r.body}</p>
            </div>
            <div className="byo-tags" style={{marginTop: 12}}>
              {r.examples.map((e) => (
                <Tag key={e} label={e} color="gold" />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="byo-section">
        <Link href="/learn/glossary" className="byo-cta byo-cta-sage">
          Next: the glossary
        </Link>
      </div>
    </>
  );
}
