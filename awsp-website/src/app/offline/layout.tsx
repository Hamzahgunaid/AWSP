import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Offline — AWSP',
  robots: 'noindex, nofollow',
};

export default function OfflineLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
