import Link from 'next/link';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {SparkleIcon} from '@/components/icons';

const PILLARS = [
  {
    href: '/learn',
    title: 'Learn',
    desc: 'Regions, grapes, tasting & pairings',
    art: 'vineyard' as const,
    cls: 'byo-c-sage',
    wide: true,
  },
  {
    href: '/scan',
    title: 'Scan a bottle',
    desc: 'Point & discover',
    art: 'scan' as const,
    cls: 'byo-c-emerald',
  },
  {
    href: '/track',
    title: 'My cellar',
    desc: 'Save & rate',
    art: 'crate' as const,
    cls: 'byo-c-lime',
  },
];

export default function HomePage() {
  return (
    <>
      <AppBar crumb="Welcome" />

      <div className="byo-hero">
        <Illustration
          name="host-pour"
          className="byo-hero-art"
          priority
          alt="A host pouring wine into three glasses"
        />
        <div className="byo-hero-copy">
          <h1 className="byo-display byo-display-lg">
            Wine, minus
            <br />
            the snobbery.
          </h1>
          <p className="byo-lede on-sage">
            Your friendly Australian sommelier — for people who love a glass but
            don’t speak fluent wine.
          </p>
        </div>
      </div>

      <Link href="/scan" className="byo-cta" style={{marginBottom: 8}}>
        <SparkleIcon size={20} />
        Scan a bottle to start
      </Link>

      <div className="byo-section">
        <div className="byo-section-title">Jump in</div>
        <div className="byo-cats">
          {PILLARS.map(({href, title, desc, art, cls, wide}) => (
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
      </div>

      <div className="byo-section">
        <Link
          href="/learn/tasting"
          className="byo-cat byo-cat-wide byo-press byo-c-mint">
          <Illustration name="swirl" variant="cutout" className="byo-cat-art" />
          <span className="byo-cat-title">New to wine?</span>
          <span className="byo-cat-desc">
            Learn to taste in 4 easy steps
          </span>
        </Link>
      </div>
    </>
  );
}
