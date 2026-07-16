'use client';

import {useCallback, useEffect, useState} from 'react';

const KEY = 'byo-somm.cellar.v1';

export type CellarEntry = {
  slug: string;
  addedAt: number;
  rating: number; // 0–5
  note: string;
};

type CellarState = Record<string, CellarEntry>;

function read(): CellarState {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CellarState) : {};
  } catch {
    return {};
  }
}

// Simple cross-component sync via a storage event + custom event.
const EVENT = 'byo-cellar-change';

function write(state: CellarState) {
  window.localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new Event(EVENT));
}

export function useCellar() {
  const [state, setState] = useState<CellarState>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(read());
    setReady(true);
    const sync = () => setState(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const has = useCallback((slug: string) => Boolean(state[slug]), [state]);

  const add = useCallback((slug: string) => {
    const next = read();
    if (!next[slug]) {
      next[slug] = {slug, addedAt: Date.now(), rating: 0, note: ''};
      write(next);
    }
  }, []);

  const remove = useCallback((slug: string) => {
    const next = read();
    delete next[slug];
    write(next);
  }, []);

  const toggle = useCallback((slug: string) => {
    const next = read();
    if (next[slug]) {
      delete next[slug];
    } else {
      next[slug] = {slug, addedAt: Date.now(), rating: 0, note: ''};
    }
    write(next);
    return Boolean(next[slug]);
  }, []);

  const setRating = useCallback((slug: string, rating: number) => {
    const next = read();
    const entry = next[slug] ?? {
      slug,
      addedAt: Date.now(),
      rating: 0,
      note: '',
    };
    next[slug] = {...entry, rating};
    write(next);
  }, []);

  const setNote = useCallback((slug: string, note: string) => {
    const next = read();
    const entry = next[slug] ?? {
      slug,
      addedAt: Date.now(),
      rating: 0,
      note: '',
    };
    next[slug] = {...entry, note};
    write(next);
  }, []);

  const entries = Object.values(state).sort((a, b) => b.addedAt - a.addedAt);

  return {
    ready,
    entries,
    count: entries.length,
    has,
    get: (slug: string) => state[slug],
    add,
    remove,
    toggle,
    setRating,
    setNote,
  };
}
