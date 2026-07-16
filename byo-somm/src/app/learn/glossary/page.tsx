'use client';

import {useMemo, useState} from 'react';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {SearchIcon} from '@/components/icons';
import {glossary} from '@/data/learn';

export default function GlossaryPage() {
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
    if (!term) return sorted;
    return sorted.filter(
      (g) =>
        g.term.toLowerCase().includes(term) ||
        g.definition.toLowerCase().includes(term),
    );
  }, [q]);

  return (
    <>
      <AppBar showBack backHref="/learn" crumb="Glossary" />

      <div className="byo-detailhero">
        <Illustration name="label" alt="Reading a wine label" priority />
      </div>

      <div style={{marginBottom: 16}}>
        <span className="byo-eyebrow">Learn · Glossary</span>
        <h1 className="byo-display">Wine words</h1>
        <p className="byo-lede">Every bit of jargon, in plain English.</p>
      </div>

      <div className="byo-search">
        <SearchIcon size={20} />
        <input
          type="search"
          placeholder="Search terms…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search glossary"
        />
      </div>

      {results.length === 0 ? (
        <p className="byo-lede">No terms match “{q}”.</p>
      ) : (
        <div className="byo-stack">
          {results.map((g) => (
            <div key={g.term} className="byo-cellar-card byo-sticker-sm">
              <div className="byo-row-title" style={{fontSize: 17}}>
                {g.term}
              </div>
              <div
                className="byo-prose"
                style={{fontSize: 14.5, marginTop: 4}}>
                <p style={{margin: 0}}>{g.definition}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
