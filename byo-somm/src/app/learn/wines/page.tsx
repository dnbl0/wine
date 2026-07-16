'use client';

import {useMemo, useState} from 'react';
import {AppBar} from '@/components/AppBar';
import {WineCard} from '@/components/WineCard';
import {SearchIcon} from '@/components/icons';
import {wines} from '@/data/wines';
import {getRegion} from '@/data/regions';
import {getGrape} from '@/data/grapes';
import type {WineType} from '@/data/types';
import {TYPE_LABEL} from '@/data/types';

const TYPES: (WineType | 'all')[] = [
  'all',
  'red',
  'white',
  'rose',
  'sparkling',
  'fortified',
];

export default function WinesPage() {
  const [q, setQ] = useState('');
  const [type, setType] = useState<WineType | 'all'>('all');

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return wines.filter((w) => {
      if (type !== 'all' && w.type !== type) return false;
      if (!term) return true;
      const region = getRegion(w.regionSlug);
      const grape = getGrape(w.grapeSlug);
      const hay = [
        w.name,
        w.producer,
        region?.name ?? '',
        grape?.name ?? '',
        String(w.vintage),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(term);
    });
  }, [q, type]);

  return (
    <>
      <AppBar showBack backHref="/learn" crumb="Browse" />

      <div style={{marginBottom: 16}}>
        <span className="byo-eyebrow">Learn · Catalog</span>
        <h1 className="byo-display">Browse wines</h1>
        <p className="byo-lede">
          {wines.length} Australian wines to explore, save and rate.
        </p>
      </div>

      <div className="byo-search">
        <SearchIcon size={20} />
        <input
          type="search"
          placeholder="Search by name, region, grape…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search wines"
        />
      </div>

      <div className="byo-filters">
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            className={`byo-chip${type === t ? ' on' : ''}`}
            onClick={() => setType(t)}>
            {t === 'all' ? 'All' : TYPE_LABEL[t]}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <p className="byo-lede">No wines match your search.</p>
      ) : (
        <div className="byo-stack">
          {results.map((w) => (
            <WineCard key={w.slug} wine={w} />
          ))}
        </div>
      )}
    </>
  );
}
