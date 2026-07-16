'use client';

import {useState} from 'react';
import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {StarRating} from '@/components/StarRating';
import {CloseIcon, ChevronRight} from '@/components/icons';
import {useCellar} from '@/lib/useCellar';
import {getWine} from '@/data/wines';
import {getRegion} from '@/data/regions';
import {TYPE_LABEL, TYPE_DOT} from '@/data/types';
import {artForType} from '@/lib/art';

export default function TrackPage() {
  const cellar = useCellar();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <AppBar crumb="My cellar" />
      <div style={{marginBottom: 16}}>
        <span className="byo-eyebrow">My cellar</span>
        <h1 className="byo-display">
          {cellar.count > 0
            ? `${cellar.count} wine${cellar.count > 1 ? 's' : ''} saved`
            : 'Your cellar'}
        </h1>
        <p className="byo-lede">
          Wines you’ve saved, rated and noted — stored on this device.
        </p>
      </div>

      {!cellar.ready ? null : cellar.count === 0 ? (
        <div className="byo-empty">
          <Illustration
            name="spill"
            className="byo-empty-art"
            alt="A spilled glass of wine"
          />
          <span className="byo-empty-title">Nothing here yet</span>
          <p className="byo-lede">
            Save a wine from a detail page or the scanner and it’ll land here
            with your notes and rating.
          </p>
          <Link
            href="/learn/wines"
            className="byo-cta"
            style={{maxWidth: 260, marginTop: 8}}>
            Browse wines
          </Link>
        </div>
      ) : (
        <div>
          {cellar.entries.map((entry) => {
            const wine = getWine(entry.slug);
            if (!wine) return null;
            const region = getRegion(wine.regionSlug);
            const open = expanded === entry.slug;
            return (
              <div key={entry.slug} className="byo-cellar-card byo-sticker-sm">
                <div className="byo-cellar-head">
                  <span className="byo-row-thumb">
                    <Illustration name={artForType(wine.type)} />
                  </span>
                  <div style={{flex: 1, minWidth: 0}}>
                    <Link
                      href={`/wine/${wine.slug}`}
                      className="byo-cellar-title">
                      {wine.producer} {wine.name}
                    </Link>
                    <div className="byo-cellar-meta">
                      <span
                        className="byo-row-dot"
                        style={{
                          background: TYPE_DOT[wine.type],
                          width: 10,
                          height: 10,
                          display: 'inline-block',
                          verticalAlign: 'middle',
                          marginRight: 6,
                        }}
                      />
                      {wine.vintage} · {TYPE_LABEL[wine.type]} · {region?.name}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="byo-iconbtn"
                    aria-label="Remove from cellar"
                    onClick={() => cellar.remove(entry.slug)}>
                    <CloseIcon size={18} />
                  </button>
                </div>

                <StarRating
                  value={entry.rating}
                  onChange={(v) => cellar.setRating(entry.slug, v)}
                  size={26}
                />

                <div style={{marginTop: 12}}>
                  {open ? (
                    <textarea
                      className="byo-note"
                      placeholder="Your tasting notes — what did you think?"
                      value={entry.note}
                      onChange={(e) => cellar.setNote(entry.slug, e.target.value)}
                    />
                  ) : (
                    <button
                      type="button"
                      className="byo-row byo-outline byo-press"
                      style={{width: '100%'}}
                      onClick={() => setExpanded(entry.slug)}>
                      <span className="byo-row-text">
                        <span className="byo-row-title" style={{fontSize: 14}}>
                          {entry.note ? 'Edit note' : 'Add a note'}
                        </span>
                        {entry.note ? (
                          <span className="byo-row-meta">{entry.note}</span>
                        ) : null}
                      </span>
                      <ChevronRight size={18} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
