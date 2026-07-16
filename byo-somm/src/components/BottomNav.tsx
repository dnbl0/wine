'use client';

import {usePathname} from 'next/navigation';
import Link from 'next/link';
import {
  BookIcon,
  ScanIcon,
  CellarIcon,
  AccountIcon,
  HomeIcon,
} from './icons';

const TABS = [
  {href: '/', label: 'Home', Icon: HomeIcon, match: (p: string) => p === '/'},
  {
    href: '/learn',
    label: 'Learn',
    Icon: BookIcon,
    match: (p: string) =>
      p.startsWith('/learn') || p.startsWith('/wine'),
  },
  {
    href: '/scan',
    label: 'Scan',
    Icon: ScanIcon,
    match: (p: string) => p.startsWith('/scan'),
  },
  {
    href: '/track',
    label: 'Cellar',
    Icon: CellarIcon,
    match: (p: string) => p.startsWith('/track'),
  },
  {
    href: '/account',
    label: 'Account',
    Icon: AccountIcon,
    match: (p: string) => p.startsWith('/account'),
  },
];

export function BottomNav() {
  const pathname = usePathname() ?? '/';
  return (
    <nav className="byo-nav" aria-label="Primary">
      {TABS.map(({href, label, Icon, match}) => {
        const active = match(pathname);
        return (
          <Link
            key={href}
            href={href}
            className={`byo-nav-item${active ? ' is-active' : ''}`}
            aria-current={active ? 'page' : undefined}>
            <Icon size={22} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
