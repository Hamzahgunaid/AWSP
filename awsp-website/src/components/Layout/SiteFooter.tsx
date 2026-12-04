'use client';

import Link from 'next/link';
import BrandLockup from '@/components/Shared/BrandLockup';

const NAV = [
  { ar: 'الرئيسية',          en: 'Home',      href: '' },
  { ar: 'عن البرنامج',        en: 'About',     href: '/about' },
  { ar: 'مشاريعنا',           en: 'Projects',  href: '/projects' },
  { ar: 'لوحة التحكم',        en: 'Dashboard', href: '/dashboard' },
  { ar: 'المنتجات المعرفية',  en: 'Knowledge', href: '/knowledge' },
  { ar: 'الأخبار',            en: 'News',      href: '/news' },
  { ar: 'التواصل',            en: 'Contact',   href: '/contact' },
];

export default function SiteFooter({ locale }: { locale: string }) {
  const isAr = locale === 'ar';
  const ff = isAr ? 'var(--font-ar)' : 'var(--font-en)';

  return (
    <footer style={{
      background: 'var(--blue-700)',
      color: 'var(--blue-100)',
      padding: '48px 0 28px',
      position: 'relative',
    }}>
      {/* Gradient top line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: 'linear-gradient(90deg, var(--blue-600), var(--blue-500), var(--amber-500))',
      }} />

      <div className="wrap">
        {/* Top row */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', paddingBottom: '28px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          gap: '32px', flexWrap: 'wrap',
        }}>
          <Link href={`/${locale}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <BrandLockup locale={locale} size={44} onBlue />
          </Link>

          <nav style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
            {NAV.map(l => (
              <Link key={l.href} href={`/${locale}${l.href}`}
                style={{
                  fontFamily: ff, fontSize: '13.5px', fontWeight: '500',
                  color: 'var(--blue-100)', textDecoration: 'none',
                  transition: 'color 160ms ease',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--blue-300)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.7)'}
              >
                {isAr ? l.ar : l.en}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom row */}
        <div style={{
          paddingTop: '24px',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', fontSize: '12.5px',
          color: 'var(--blue-100)',
          flexWrap: 'wrap', gap: '14px',
        }}>
          <span style={{ fontFamily: ff }}>
            {isAr
              ? '© ٢٠٢٥ وزارة المياه والبيئة، الجمهورية اليمنية'
              : '© 2025 Ministry of Water and Environment, Republic of Yemen'}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <a href="mailto:taskforce@awsp.gov.ye"
              style={{ fontFamily: ff, color: 'var(--blue-100)', textDecoration: 'none' }}>
              taskforce@awsp.gov.ye
            </a>
            <span style={{ opacity: 0.35 }}>·</span>
            <a href="/docs/AWSP_Development_Framework.pdf" download
              style={{ fontFamily: ff, color: 'var(--blue-100)', textDecoration: 'none' }}>
              Framework PDF
            </a>
            <span style={{ opacity: 0.35 }}>·</span>
            <Link href={`/${locale}/news`}
              style={{ fontFamily: ff, color: 'var(--blue-100)', textDecoration: 'none' }}>
              Press Kit
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
