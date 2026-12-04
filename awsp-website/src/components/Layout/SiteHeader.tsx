'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LanguageToggle from './LanguageToggle';
import BrandLockup from '@/components/Shared/BrandLockup';
import { MAIN_NAV, PARTNER_CTA, isNavActive } from '@/config/navigation';

// Global shell header (Gate 2, Brief 002). White at all times.
// Desktop (768 px and above): 82 px, lockup, menu, language toggle.
// Mobile (below 768 px): 64 px, compact lockup, toggle and a menu button that
// opens a full-width panel under the header. Layout rules: globals.css (.site-header).

const PANEL_ID = 'site-menu-panel';

export default function SiteHeader({ locale }: { locale: string }) {
  const pathname = usePathname();
  const isAr = locale === 'ar';
  const ff = isAr ? 'var(--font-ar)' : 'var(--font-en)';

  // The panel is open only for the page it was opened on, so it closes on navigation.
  // The stored page is cleared as soon as the page changes, so coming back to it
  // (language toggle, browser Back) does not reopen the panel.
  const [openOn, setOpenOn] = useState<string | null>(null);
  if (openOn !== null && openOn !== pathname) setOpenOn(null);
  const open = openOn === pathname;

  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Focus moves into the panel on open and back to the button on close.
  // Layout effect: runs before the browser drops focus from the hidden panel.
  useLayoutEffect(() => {
    if (open) {
      panelRef.current?.querySelector<HTMLElement>('a')?.focus();
    } else if (panelRef.current?.contains(document.activeElement)) {
      buttonRef.current?.focus();
    }
  }, [open]);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenOn(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpenOn(null);
  const label = (item: { ar: string; en: string }) => (isAr ? item.ar : item.en);

  return (
    <>
      <header className="site-header">
        <div className="wrap site-header__bar">
          {/* Brand: links to Home */}
          <Link href={`/${locale}`} className="site-header__brand" onClick={close}>
            <span className="site-header__lockup-sm">
              <BrandLockup locale={locale} size={40} compact />
            </span>
            <span className="site-header__lockup-lg">
              <BrandLockup locale={locale} size={52} />
            </span>
          </Link>

          {/* Desktop menu */}
          <nav className="site-header__nav" aria-label={isAr ? 'التنقل الرئيسي' : 'Main navigation'}>
            <ul>
              {MAIN_NAV.map(item => {
                const active = isNavActive(pathname, locale, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={`/${locale}${item.href}`}
                      aria-current={active ? 'page' : undefined}
                      className="site-header__link"
                      data-active={active || undefined}
                      style={{ fontFamily: ff }}
                    >
                      {label(item)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* End: language toggle, Partner with Us (setting), menu button (mobile) */}
          <div className="site-header__end">
            <LanguageToggle locale={locale} />
            {PARTNER_CTA && (
              <Link
                href={`/${locale}${PARTNER_CTA.href}`}
                className="site-header__cta"
                style={{ fontFamily: ff }}
              >
                {label(PARTNER_CTA)}
              </Link>
            )}
            <button
              ref={buttonRef}
              type="button"
              className="site-header__menu-btn"
              aria-expanded={open}
              aria-controls={PANEL_ID}
              aria-label={isAr
                ? (open ? 'إغلاق القائمة' : 'فتح القائمة')
                : (open ? 'Close menu' : 'Open menu')}
              onClick={() => setOpenOn(open ? null : pathname)}
            >
              {open
                ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" strokeLinecap="round"/></svg>
                : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round"/></svg>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu panel: full width under the header */}
      <div id={PANEL_ID} ref={panelRef} className="site-menu-panel" hidden={!open}>
        <nav aria-label={isAr ? 'التنقل الرئيسي' : 'Main navigation'}>
          <ul>
            {MAIN_NAV.map(item => {
              const active = isNavActive(pathname, locale, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={`/${locale}${item.href}`}
                    aria-current={active ? 'page' : undefined}
                    className="site-menu-panel__link"
                    data-active={active || undefined}
                    onClick={close}
                    style={{ fontFamily: ff }}
                  >
                    {label(item)}
                  </Link>
                </li>
              );
            })}
          </ul>
          {PARTNER_CTA && (
            <div className="wrap site-menu-panel__cta-row">
              <Link
                href={`/${locale}${PARTNER_CTA.href}`}
                className="site-header__cta site-header__cta--block"
                onClick={close}
                style={{ fontFamily: ff }}
              >
                {label(PARTNER_CTA)}
              </Link>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
