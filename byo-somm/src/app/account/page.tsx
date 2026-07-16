'use client';

import {useState} from 'react';
import {AppBar} from '@/components/AppBar';
import {Illustration} from '@/components/Illustration';
import {useCellar} from '@/lib/useCellar';

type Toggle = {key: string; title: string; sub: string; on: boolean};

const INITIAL: Toggle[] = [
  {
    key: 'beginner',
    title: 'Beginner mode',
    sub: 'Show plain-English tips throughout',
    on: true,
  },
  {
    key: 'reminders',
    title: 'Tasting reminders',
    sub: 'Nudge me to note wines I’ve tried',
    on: false,
  },
  {
    key: 'motion',
    title: 'Reduce motion',
    sub: 'Minimise animations',
    on: false,
  },
];

export default function AccountPage() {
  const cellar = useCellar();
  const [toggles, setToggles] = useState<Toggle[]>(INITIAL);

  const flip = (key: string) =>
    setToggles((t) => t.map((x) => (x.key === key ? {...x, on: !x.on} : x)));

  return (
    <>
      <AppBar crumb="Account" />
      <div style={{marginBottom: 16}}>
        <span className="byo-eyebrow">Account</span>
        <h1 className="byo-display">You</h1>
      </div>

      <div className="byo-profile">
        <span className="byo-profile-avatar">
          <Illustration name="sommelier" alt="Sommelier avatar" />
        </span>
        <div>
          <div className="byo-profile-name">Guest taster</div>
          <div className="byo-profile-sub">
            {cellar.count} wine{cellar.count === 1 ? '' : 's'} in your cellar
          </div>
        </div>
      </div>

      <div className="byo-section" style={{marginTop: 8}}>
        <div className="byo-section-title">Preferences</div>
        <div className="byo-settings">
          {toggles.map((t) => (
            <div key={t.key} className="byo-setting">
              <div>
                <div className="byo-setting-title">{t.title}</div>
                <div className="byo-setting-sub">{t.sub}</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={t.on}
                aria-label={t.title}
                className={`byo-switch${t.on ? ' on' : ''}`}
                onClick={() => flip(t.key)}>
                <i />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="byo-section">
        <div className="byo-section-title">About</div>
        <div className="byo-prose">
          <p>
            BYO somm is a friendly, beginner-first guide to Australian wine.
            You’re browsing as a guest — your cellar and notes are saved on this
            device.
          </p>
        </div>
        <span className="byo-lede" style={{fontSize: 13}}>
          Demo app · built with the Astryx design system
        </span>
      </div>
    </>
  );
}
