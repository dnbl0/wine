import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';

const TOPICS = [
  {
    href: '/learn/regions',
    title: 'Regions',
    desc: 'The great Aussie wine regions',
    art: 'vineyard' as const,
    cls: 'byo-c-sage',
    wide: true,
  },
  {
    href: '/learn/grapes',
    title: 'Grapes',
    desc: 'Shiraz to Riesling',
    art: 'pour-white' as const,
    cls: 'byo-c-gold',
  },
  {
    href: '/learn/tasting',
    title: 'How to taste',
    desc: '4 simple steps',
    art: 'swirl' as const,
    cls: 'byo-c-rose',
  },
  {
    href: '/learn/pairings',
    title: 'Food & wine',
    desc: 'Pairing made easy',
    art: 'toast' as const,
    cls: 'byo-c-wine',
  },
  {
    href: '/learn/glossary',
    title: 'Glossary',
    desc: 'Plain-English words',
    art: 'label' as const,
    cls: 'byo-c-sagesoft',
  },
  {
    href: '/learn/wines',
    title: 'Browse wines',
    desc: 'Search the catalog',
    art: 'crate' as const,
    cls: 'byo-c-cream',
    wide: true,
  },
];

export default function LearnPage() {
  return (
    <>
      <AppBar crumb="Learn" />
      <div style={{marginBottom: 18}}>
        <span className="byo-eyebrow">Learn</span>
        <h1 className="byo-display">Find your feet</h1>
        <p className="byo-lede">
          Bite-sized guides to Australian wine — no jargon, no gatekeeping.
        </p>
      </div>
      <div className="byo-cats">
        {TOPICS.map(({href, title, desc, art, cls, wide}) => (
          <Link
            key={href}
            href={href}
            className={`byo-cat byo-press ${cls}${wide ? ' byo-cat-wide' : ''}`}>
            <Illustration name={art} variant="cutout" className="byo-cat-art" />
            <span className="byo-cat-title">{title}</span>
            <span className="byo-cat-desc">{desc}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
