import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { fontVariables } from '../fonts';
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
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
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
  // <meta name="theme-color"> needs a literal colour (CSS variables do not apply).
  // Value of --blue-600, as the manifest's theme_color (Brief 001).
  themeColor: '#1A8FD1',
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
    <html lang={locale} dir={isAr ? 'rtl' : 'ltr'} className={fontVariables} suppressHydrationWarning>
      <body>
        {/* Skip link: first focusable element, visible on focus (Brief 002, D5). */}
        <a href="#main-content" className="skip-link">
          {isAr ? 'الانتقال إلى المحتوى الرئيسي' : 'Skip to main content'}
        </a>
        <SiteHeader locale={locale} />
        <main id="main-content" tabIndex={-1} style={{ paddingTop: 'var(--header-h)', minHeight: '100vh' }}>
          {children}
        </main>
        <SiteFooter locale={locale} />
        <ServiceWorkerRegister />
        <InstallPromptBanner locale={locale} />
      </body>
    </html>
  );
}
