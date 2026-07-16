'use client';

import {useEffect, useRef} from 'react';
import {usePathname} from 'next/navigation';
import {ToastProvider} from './ToastProvider';
import {BottomNav} from './BottomNav';
import {StatusBar} from './StatusBar';

/**
 * The phone device frame shared by every route. On desktop it renders as a
 * centered phone (bezel, rounded corners, status bar) so the browser preview
 * mimics a real mobile app; on narrow screens it goes edge-to-edge. The page
 * content scrolls inside `.byo-app` while the status bar and floating bottom
 * nav stay pinned. On every route change the scroll container resets to the
 * top so each screen opens from the start.
 */
export function AppShell({children}: {children: React.ReactNode}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    scrollRef.current?.scrollTo({top: 0, left: 0});
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="byo-device">
      <ToastProvider>
        <StatusBar />
        <div className="byo-app" ref={scrollRef}>
          <div className="byo-app-body">{children}</div>
        </div>
        <BottomNav />
      </ToastProvider>
    </div>
  );
}
