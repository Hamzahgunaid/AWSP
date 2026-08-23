import type { Metadata, Viewport } from 'next';
import '../globals.css';
import SiteHeader from '@/components/Layout/SiteHeader';
import SiteFooter from '@/components/Layout/SiteFooter';
import ServiceWorkerRegister from '@/components/PWA/ServiceWorkerRegister';
import InstallPromptBanner from '@/components/PWA/InstallPromptBanner';

export const metadata: Metadata = {
  title: 'Aden Water Sector Plan — AWSP',
  description: 'The official website of the Aden Water Sector Plan.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'AWSP',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon-180.png',
  },
  other: {
    'apple-mobile-web-app-capable': 'yes',
  },
};

export const viewport: Viewport = {
  themeColor: '#0E2A47',
};

export function generateStaticParams() {
  return [{ locale: 'ar' }, { locale: 'en' }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isAr = locale === 'ar';

  return (
    <html lang={locale} dir={isAr ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body>
        <SiteHeader locale={locale} />
        <main style={{ paddingTop: 'var(--header-h)', minHeight: '100vh' }}>
          {children}
        </main>
        <SiteFooter locale={locale} />
        <ServiceWorkerRegister />
        <InstallPromptBanner locale={locale} />
      </body>
    </html>
  );
}
