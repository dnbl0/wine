import type {Metadata} from 'next';
import './globals.css';
import {Providers} from './providers';
import {AppShell} from '@/components/AppShell';

export const metadata: Metadata = {
  title: 'BYO somm — learn wine, your way',
  description:
    'A beginner-friendly Australian wine sommelier. Learn regions, grapes, tasting notes and pairings, scan a bottle, and build your cellar.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
