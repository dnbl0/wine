'use client';

import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {ChevronRight} from '@/components/icons';
import {wines} from '@/data/wines';
import {getRegion} from '@/data/regions';
import {TYPE_LABEL, TYPE_DOT} from '@/data/types';
import {artForType} from '@/lib/art';

type Phase = 'aim' | 'scanning' | 'pick';

export default function ScanPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('aim');

  const candidates = wines.slice(0, 5);

  const startScan = () => {
    setPhase('scanning');
    window.setTimeout(() => setPhase('pick'), 1600);
  };

  return (
    <>
      <AppBar crumb="Scan" />
      <div style={{marginBottom: 16}}>
        <span className="byo-eyebrow">Scan a bottle</span>
        <h1 className="byo-display">Point &amp; discover</h1>
        <p className="byo-lede">
          Line up a label and we’ll match it. (Demo — this simulates a scan.)
        </p>
      </div>

      {phase === 'aim' ? (
        <>
          <div className="byo-viewfinder">
            <span className="byo-corner tl" />
            <span className="byo-corner tr" />
            <span className="byo-corner bl" />
            <span className="byo-corner br" />
            <Illustration name="scan" variant="cutout" alt="Scanning a wine bottle" priority />
            <span className="byo-scan-hint">
              Position the label inside the frame
            </span>
          </div>
          <button
            type="button"
            className="byo-shutter"
            aria-label="Capture"
            onClick={startScan}
          />
          <div className="byo-center">
            <span className="byo-lede">Tap the shutter to scan</span>
          </div>
        </>
      ) : null}

      {phase === 'scanning' ? (
        <div className="byo-viewfinder">
          <div className="byo-spinner" />
          <span className="byo-scan-hint">Reading label…</span>
        </div>
      ) : null}

      {phase === 'pick' ? (
        <>
          <div className="byo-section" style={{marginTop: 4}}>
            <div className="byo-section-title">Is it one of these?</div>
            <div className="byo-stack">
              {candidates.map((w) => {
                const region = getRegion(w.regionSlug);
                return (
                  <button
                    key={w.slug}
                    type="button"
                    className="byo-row byo-sticker-sm byo-press"
                    onClick={() => router.push(`/wine/${w.slug}`)}>
                    <span className="byo-row-thumb">
                      <Illustration name={artForType(w.type)} />
                    </span>
                    <span className="byo-row-text">
                      <span className="byo-row-title">
                        {w.producer} {w.name}
                      </span>
                      <span className="byo-row-meta">
                        <span
                          className="byo-row-dot"
                          style={{
                            background: TYPE_DOT[w.type],
                            width: 10,
                            height: 10,
                            display: 'inline-block',
                            verticalAlign: 'middle',
                            marginRight: 6,
                          }}
                        />
                        {w.vintage} · {TYPE_LABEL[w.type]} · {region?.name}
                      </span>
                    </span>
                    <ChevronRight size={20} />
                  </button>
                );
              })}
            </div>
          </div>
          <div className="byo-section">
            <button
              type="button"
              className="byo-cta byo-cta-secondary"
              onClick={() => setPhase('aim')}>
              Scan again
            </button>
          </div>
        </>
      ) : null}
    </>
  );
}
