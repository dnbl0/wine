import type {SVGProps} from 'react';

/**
 * Hand-drawn style line icons. Bold 2px strokes, round caps/joins to match
 * the BYO somm sticker aesthetic. All inherit `currentColor`.
 */
type IconProps = SVGProps<SVGSVGElement> & {size?: number};

function base({size = 24, ...props}: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...props,
  };
}

export function BookIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4 5a2 2 0 0 1 2-2h11v16H6a2 2 0 0 0-2 2z" />
      <path d="M17 3h1a1 1 0 0 1 1 1v15" />
      <path d="M8 7h6M8 11h5" />
    </svg>
  );
}

export function ScanIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
      <path d="M8 8h2v8H8zM14 8h2v8h-2z" />
    </svg>
  );
}

export function CellarIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M5 3h14l-1 8a6 6 0 0 1-12 0z" />
      <path d="M12 17v4M8 21h8" />
      <path d="M6.5 7h11" />
    </svg>
  );
}

export function AccountIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

export function HomeIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  );
}

export function ChevronRight(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function ChevronDown(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function ArrowLeft(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

export function SearchIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

export function CloseIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function StarIcon({filled, ...p}: IconProps & {filled?: boolean}) {
  return (
    <svg {...base(p)} fill={filled ? 'currentColor' : 'none'}>
      <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L4.5 9.7l5.9-.9z" />
    </svg>
  );
}

export function BottleIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M10 2h4v3l1 3v13a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V8l1-3z" />
      <path d="M9 12h6" />
    </svg>
  );
}

export function GrapeIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3v3" />
      <path d="M12 6c2 0 3-1 4-2" />
      <circle cx="8" cy="11" r="2.2" />
      <circle cx="12" cy="11" r="2.2" />
      <circle cx="16" cy="11" r="2.2" />
      <circle cx="10" cy="15" r="2.2" />
      <circle cx="14" cy="15" r="2.2" />
      <circle cx="12" cy="19" r="2.2" />
    </svg>
  );
}

export function MapPinIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 21s7-6.3 7-11a7 7 0 0 0-14 0c0 4.7 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function ForkKnifeIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M6 3v7a2 2 0 0 0 4 0V3M8 10v11" />
      <path d="M16 3c-1.5 0-2.5 1.8-2.5 4s1 4 2.5 4M16 3v18" />
    </svg>
  );
}

export function GlassIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M7 3h10l-1 7a4 4 0 0 1-8 0z" />
      <path d="M12 14v5M8 19h8" />
    </svg>
  );
}

export function BookmarkIcon({filled, ...p}: IconProps & {filled?: boolean}) {
  return (
    <svg {...base(p)} fill={filled ? 'currentColor' : 'none'}>
      <path d="M6 3h12v18l-6-4-6 4z" />
    </svg>
  );
}

export function SparkleIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3l1.8 4.7L18.5 9l-4.7 1.3L12 15l-1.8-4.7L5.5 9l4.7-1.3z" />
      <path d="M18 15l.7 1.8L20.5 17.5l-1.8.7L18 20l-.7-1.8L15.5 17.5l1.8-.7z" />
    </svg>
  );
}

/** "Ask AI" mark — a chat bubble with a sparkle. */
export function AIIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7A2.5 2.5 0 0 1 17.5 15H9l-4 4v-4H6.5" />
      <path d="M12 5.6l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" />
    </svg>
  );
}

