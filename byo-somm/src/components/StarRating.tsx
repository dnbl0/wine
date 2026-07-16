'use client';

import {StarIcon} from './icons';

type StarRatingProps = {
  /** Current rating 0–5. */
  value: number;
  /** When provided, stars become interactive. */
  onChange?: (value: number) => void;
  size?: number;
  /** Optional label read by screen readers / shown beside stars. */
  showValue?: boolean;
};

export function StarRating({
  value,
  onChange,
  size = 22,
  showValue,
}: StarRatingProps) {
  const interactive = Boolean(onChange);
  return (
    <div className="byo-stars" role={interactive ? 'group' : 'img'}
      aria-label={`Rating: ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) =>
        interactive ? (
          <button
            key={n}
            type="button"
            className="byo-star-btn"
            aria-label={`${n} star${n > 1 ? 's' : ''}`}
            aria-pressed={value === n}
            onClick={() => onChange?.(n === value ? 0 : n)}>
            <StarIcon size={size} filled={n <= value} />
          </button>
        ) : (
          <StarIcon key={n} size={size} filled={n <= value} />
        ),
      )}
      {showValue ? (
        <span className="byo-stars-value">
          {value > 0 ? value.toFixed(0) : '—'}
        </span>
      ) : null}
    </div>
  );
}
