'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LanguageToggle from './LanguageToggle';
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

function subscribeScroll(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
}
const getScrolledOnDark = () => window.scrollY < window.innerHeight * 0.7;
const getServerOnDark = () => true;

export default function SiteHeader({ locale }: { locale: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isAr = locale === 'ar';
  const ff = isAr ? 'var(--font-ar)' : 'var(--font-en)';
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  const scrolledOnDark = useSyncExternalStore(subscribeScroll, getScrolledOnDark, getServerOnDark);
  const onDark = isHome && scrolledOnDark;

  const isActive = (href: string) => {
    const full = `/${locale}${href}`;
    return href === ''
      ? pathname === `/${locale}` || pathname === `/${locale}/`
      : pathname.startsWith(full);
  };

  // On the Home hero (blue) the header is see-through blue; elsewhere light.
  const headerBg    = onDark ? 'color-mix(in srgb, var(--blue-700) 88%, transparent)' : 'color-mix(in srgb, var(--page) 92%, transparent)';
  const headerBorder= onDark ? 'color-mix(in srgb, var(--surface) 15%, transparent)' : 'var(--line)';
  const linkColor   = onDark ? 'var(--blue-100)' : 'var(--text)';
  const linkActive  = onDark ? 'var(--surface)' : 'var(--blue-700)';
  const activeLine  = onDark ? 'var(--amber-500)' : 'var(--blue-600)';
  const hamColor    = onDark ? 'color-mix(in srgb, var(--surface) 35%, transparent)' : 'var(--line)';

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, insetInlineStart: 0,
        width: '100%', zIndex: 50,
        background: headerBg,
        backdropFilter: 'saturate(180%) blur(16px)',
        WebkitBackdropFilter: 'saturate(180%) blur(16px)',
        borderBottom: `1px solid ${headerBorder}`,
        transition: 'background 300ms ease, border-color 300ms ease',
      }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '74px', gap: 'clamp(12px, 3vw, 24px)' }}>

          {/* Brand */}
          <Link href={`/${locale}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <span className="inline-flex md:hidden">
              <BrandLockup locale={locale} size={40} onBlue={onDark} compact />
            </span>
            <span className="hidden md:inline-flex">
              <BrandLockup locale={locale} size={52} onBlue={onDark} />
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex" style={{ alignItems: 'center', gap: '4px' }}>
            {NAV.map(item => {
              const active = isActive(item.href);
              return (
                <Link key={item.href} href={`/${locale}${item.href}`} style={{
                  position: 'relative', padding: '22px 14px',
                  fontSize: '14px', fontWeight: '500', fontFamily: ff,
                  color: active ? linkActive : linkColor,
                  textDecoration: 'none', transition: 'color 160ms ease',
                }}>
                  {isAr ? item.ar : item.en}
                  {active && (
                    <span style={{
                      position: 'absolute', bottom: 0,
                      insetInlineStart: '14px', insetInlineEnd: '14px',
                      height: '2px', background: activeLine, borderRadius: '1px',
                    }} />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: lang + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <LanguageToggle locale={locale} onDark={onDark} />
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(o => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              style={{
                width: '40px', height: '40px',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                background: 'transparent', border: `1px solid ${hamColor}`,
                borderRadius: '50%', cursor: 'pointer',
                color: onDark ? 'var(--surface)' : 'var(--blue-700)',
              }}
            >
              {mobileOpen
                ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M18 6 6 18M6 6l12 12" strokeLinecap="round"/></svg>
                : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round"/></svg>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', top: '74px', insetInlineStart: 0,
          width: '100%', background: 'color-mix(in srgb, var(--page) 98%, transparent)',
          backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--line)',
          zIndex: 49, padding: '12px 0 20px',
        }}>
          {NAV.map(item => (
            <Link key={item.href} href={`/${locale}${item.href}`}
              onClick={() => setMobileOpen(false)}
              style={{
                display: 'block', padding: '14px 32px', fontFamily: ff,
                fontSize: '15px', fontWeight: '500', textDecoration: 'none',
                color: isActive(item.href) ? 'var(--blue-700)' : 'var(--text)',
                borderInlineStart: isActive(item.href)
                  ? '3px solid var(--blue-600)' : '3px solid transparent',
              }}>
              {isAr ? item.ar : item.en}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
