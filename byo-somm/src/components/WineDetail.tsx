'use client';

import {useState} from 'react';
import {Text} from '@astryxdesign/core/Text';
import {useCellar} from '@/lib/useCellar';
import {useToast} from '@/components/ToastProvider';
import {Illustration} from '@/components/Illustration';
import {StarRating} from '@/components/StarRating';
import {Tag} from '@/components/Tag';
import {BookmarkIcon} from '@/components/icons';
import type {Wine} from '@/data/types';

type Tab = 'overview' | 'tasting' | 'pairings';

export function WineDetail({wine}: {wine: Wine}) {
  const cellar = useCellar();
  const toast = useToast();
  const [tab, setTab] = useState<Tab>('overview');

  const entry = cellar.get(wine.slug);
  const saved = cellar.has(wine.slug);

  const onSave = () => {
    const nowSaved = cellar.toggle(wine.slug);
    toast.show(
      nowSaved ? 'Added to your cellar' : 'Removed from cellar',
      nowSaved ? 'View cellar' : undefined,
    );
  };

  return (
    <>
      <div className="byo-tabs" role="tablist" aria-label="Wine details">
        {(['overview', 'tasting', 'pairings'] as Tab[]).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={`byo-tab${tab === t ? ' is-active' : ''}`}
            onClick={() => setTab(t)}>
            {t === 'overview'
              ? 'Overview'
              : t === 'tasting'
                ? 'Tasting'
                : 'Pairings'}
          </button>
        ))}
      </div>

      <div className="byo-tabpanel">
        {tab === 'overview' ? (
          <div className="byo-prose">
            <p>{wine.tasting}</p>
          </div>
        ) : null}

        {tab === 'tasting' ? (
          <>
            <Text type="body" color="secondary">
              What you might taste:
            </Text>
            <div className="byo-tags" style={{marginTop: 10}}>
              {wine.notes.map((n) => (
                <Tag key={n} label={n} color="terracotta" />
              ))}
            </div>
          </>
        ) : null}

        {tab === 'pairings' ? (
          <>
            <Text type="body" color="secondary">
              Try it with:
            </Text>
            <div className="byo-tags" style={{marginTop: 10}}>
              {wine.pairings.map((p) => (
                <Tag key={p} label={p} color="green" />
              ))}
            </div>
            <Illustration
              name="food_pairing_06"
              variant="cutout"
              alt=""
              className="byo-card-art"
            />
          </>
        ) : null}
      </div>

      <div className="byo-section">
        <div className="byo-section-title">Your rating</div>
        <StarRating
          value={entry?.rating ?? 0}
          onChange={(v) => {
            if (!saved) cellar.add(wine.slug);
            cellar.setRating(wine.slug, v);
          }}
          size={30}
        />
        {!saved ? (
          <Text type="supporting" color="secondary">
            Rating a wine adds it to your cellar.
          </Text>
        ) : null}
      </div>

      <div className="byo-section">
        <button
          type="button"
          className={`byo-cta${saved ? ' byo-cta-gold' : ''}`}
          onClick={onSave}>
          <BookmarkIcon size={20} filled={saved} />
          {saved ? 'Saved to cellar' : 'Save to cellar'}
        </button>
      </div>
    </>
  );
}
