'use client';

import {useEffect, useState} from 'react';

/** iOS-style phone status bar: live clock, camera notch, signal/wifi/battery. */
export function StatusBar() {
  const [time, setTime] = useState('9:41');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      let h = now.getHours();
      const m = now.getMinutes();
      h = h % 12 || 12;
      setTime(`${h}:${m.toString().padStart(2, '0')}`);
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="byo-statusbar" aria-hidden="true">
      <span className="byo-sb-time">{time}</span>
      <span className="byo-sb-notch" />
      <span className="byo-sb-icons">
        {/* signal */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5" width="3" height="7" rx="1" />
          <rect x="10" y="2" width="3" height="10" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" opacity="0.35" />
        </svg>
        {/* wifi */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <path
            d="M1 3.5C3 1.5 5.6.5 8.5.5S14 1.5 16 3.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M3.5 6C5 4.7 6.7 4 8.5 4S12 4.7 13.5 6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="8.5" cy="9" r="1.4" fill="currentColor" />
        </svg>
        {/* battery */}
        <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
          <rect
            x="0.75"
            y="0.75"
            width="21"
            height="11.5"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <rect x="2.5" y="2.5" width="15" height="8" rx="1.5" fill="currentColor" />
          <rect x="23.5" y="4" width="2" height="5" rx="1" fill="currentColor" />
        </svg>
      </span>
    </div>
  );
}
