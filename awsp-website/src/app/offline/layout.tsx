import type { Metadata } from 'next';
import '../globals.css';
import { fontVariables } from '../fonts';

export const metadata: Metadata = {
  title: 'Offline — AWSP',
  robots: 'noindex, nofollow',
};

export default function OfflineLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
