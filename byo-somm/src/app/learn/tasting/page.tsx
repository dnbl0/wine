import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {Tag} from '@/components/Tag';
import {tastingSteps} from '@/data/learn';

export const metadata = {title: 'How to taste wine — BYO somm'};

export default function TastingPage() {
  return (
    <>
      <AppBar showBack backHref="/learn" crumb="How to taste" />

      <div className="byo-detailhero">
        <Illustration name="swirl" alt="Swirling and smelling a glass of wine" priority />
      </div>

      <div style={{marginBottom: 18}}>
        <span className="byo-eyebrow">Learn · Tasting</span>
        <h1 className="byo-display">Taste like you mean it</h1>
        <p className="byo-lede">
          Four simple steps. No spitting required — unless you want to.
        </p>
      </div>

      <div>
        {tastingSteps.map((s) => (
          <div key={s.step} className="byo-step byo-sticker-sm">
            <div className="byo-step-num">{s.step}</div>
            <div>
              <div className="byo-step-title">{s.title}</div>
              <div className="byo-step-body">{s.body}</div>
              <div className="byo-tags" style={{marginTop: 10}}>
                {s.cues.map((c) => (
                  <Tag key={c} label={c} color="green" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="byo-section">
        <Link href="/learn/pairings" className="byo-cta byo-cta-sage">
          Next: food & wine
        </Link>
      </div>
    </>
  );
}
