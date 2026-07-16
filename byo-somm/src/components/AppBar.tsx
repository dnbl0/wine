'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {ArrowLeft, AIIcon} from './icons';

type AppBarProps = {
  /** @deprecated no longer rendered; kept for call-site compatibility. */
  crumb?: string;
  /** Show a back button (uses router.back) at the left instead of the wordmark. */
  showBack?: boolean;
  /** Optional explicit back href. */
  backHref?: string;
};

export function AppBar({showBack, backHref}: AppBarProps) {
  const router = useRouter();
  return (
    <header className="byo-appbar">
      <div className="byo-appbar-left">
        {showBack ? (
          <button
            type="button"
            className="byo-back"
            onClick={() => (backHref ? router.push(backHref) : router.back())}>
            <ArrowLeft size={18} />
            <span>Back</span>
          </button>
        ) : null}
      </div>
      <span className="byo-wordmark">byo somm</span>
      <div className="byo-appbar-right">
        <Link
          href="/ai-chat-landing"
          className="byo-searchbtn"
          aria-label="Ask the AI sommelier">
          <AIIcon size={20} />
        </Link>
      </div>
    </header>
  );
}
