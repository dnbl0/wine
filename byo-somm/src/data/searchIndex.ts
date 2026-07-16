import type {SearchableItem} from '@astryxdesign/core/Typeahead';
import {wines} from '@/data/wines';
import {regions} from '@/data/regions';
import {grapes} from '@/data/grapes';
import {glossary} from '@/data/learn';
import {TYPE_LABEL} from '@/data/types';

export type SearchItem = SearchableItem & {
  href: string;
  group: string;
  sublabel?: string;
  keywords: string[];
};

/** A flat, searchable index of everything in the app. */
export const searchItems: SearchItem[] = [
  ...wines.map((w) => ({
    id: `wine:${w.slug}`,
    label: `${w.producer} ${w.name}`,
    sublabel: `${w.vintage} · ${TYPE_LABEL[w.type]}`,
    group: 'Wines',
    href: `/wine/${w.slug}`,
    keywords: [w.producer, w.name, String(w.vintage), TYPE_LABEL[w.type]],
  })),
  ...regions.map((r) => ({
    id: `region:${r.slug}`,
    label: r.name,
    sublabel: r.state,
    group: 'Regions',
    href: `/learn/regions/${r.slug}`,
    keywords: [r.name, r.state, ...r.signatureGrapes],
  })),
  ...grapes.map((g) => ({
    id: `grape:${g.slug}`,
    label: g.name,
    sublabel: TYPE_LABEL[g.type],
    group: 'Grapes',
    href: `/learn/grapes/${g.slug}`,
    keywords: [g.name, ...(g.pronunciation ? [g.pronunciation] : [])],
  })),
  ...glossary.map((t) => ({
    id: `term:${t.term}`,
    label: t.term,
    sublabel: 'Definition',
    group: 'Glossary',
    href: '/learn/glossary',
    keywords: [t.term],
  })),
];
