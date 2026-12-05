'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import BrandLockup from '@/components/Shared/BrandLockup';
import { MAIN_NAV } from '@/config/navigation';
import { FRAMEWORK_PDF, frameworkPdfAvailable } from '@/config/features';
import { otherLocalePath, otherLocaleUrl } from './LanguageToggle';

// Global shell footer (Gate 2, Brief 002). Light background, content already
// on the live site only. Layout rules: globals.css (.site-footer).

const TASKFORCE_EMAIL = 'taskforce@awsp.gov.ye';

export default function SiteFooter({ locale }: { locale: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAr = locale === 'ar';
  const ff = isAr ? 'var(--font-ar)' : 'var(--font-en)';
  const otherLang = isAr
    ? { label: 'English', lang: 'en' }
    : { label: 'العربية', lang: 'ar' };

  return (
    <footer className="site-footer" style={{ fontFamily: ff }}>
      <div className="wrap">
        <div className={frameworkPdfAvailable ? 'site-footer__grid' : 'site-footer__grid site-footer__grid--3'}>
          {/* Column 1: lockup and mission line */}
          <div className="site-footer__brand">
            <Link href={`/${locale}`} className="site-footer__brand-link">
              <BrandLockup locale={locale} size={52} />
            </Link>
            <p className="site-footer__mission">
              {isAr
                ? 'الانتقال من الاستجابة الإنسانية إلى نظام مياه وصرف صحي مستقر ومرن وتحت قيادة محلية في عدن.'
                : "Transitioning Aden's water and sanitation sector from emergency response to a stable, resilient, and locally governed system."}
            </p>
          </div>

          {/* Quick Links: the main menu */}
          <nav className="site-footer__col" aria-label={isAr ? 'روابط التذييل' : 'Footer navigation'}>
            <h2 className="site-footer__heading">
              {isAr ? 'روابط سريعة' : 'Quick Links'}
            </h2>
            <ul>
              {MAIN_NAV.map(item => (
                <li key={item.href}>
                  <Link href={`/${locale}${item.href}`} className="site-footer__link">
                    {isAr ? item.ar : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources: its only link is the Framework PDF, so the column hides with it (D3b). */}
          {frameworkPdfAvailable && (
          <div className="site-footer__col">
            <h2 className="site-footer__heading">{isAr ? 'الموارد' : 'Resources'}</h2>
            <ul>
              <li>
                <a href={FRAMEWORK_PDF} download className="site-footer__link">
                  {isAr ? 'تحميل إطار AWSP (PDF)' : 'Download AWSP Framework (PDF)'}
                </a>
              </li>
            </ul>
          </div>
          )}

          {/* Programme Info: contact details already on the live site */}
          <div className="site-footer__col">
            <h2 className="site-footer__heading">{isAr ? 'عن البرنامج' : 'Programme Info'}</h2>
            <address className="site-footer__address">
              <span className="site-footer__strong">{isAr ? 'فريق عمل AWSP' : 'AWSP Taskforce'}</span>
              <a href={`mailto:${TASKFORCE_EMAIL}`} className="site-footer__link" dir="ltr">
                {TASKFORCE_EMAIL}
              </a>
              <span>
                {isAr
                  ? 'وزارة المياه والبيئة، عدن، الجمهورية اليمنية'
                  : 'Ministry of Water and Environment, Aden, Republic of Yemen'}
              </span>
            </address>
          </div>
        </div>

        {/* Bottom row: copyright and language link */}
        <div className="site-footer__bottom">
          <span>
            {isAr
              ? '© ٢٠٢٥ وزارة المياه والبيئة، الجمهورية اليمنية'
              : '© 2025 Ministry of Water and Environment, Republic of Yemen'}
          </span>
          {/* Keeps the query string and hash, like the header toggle. The href is
              refreshed on hover and focus so "open in new tab" keeps them too. */}
          <a
            href={otherLocalePath(pathname, locale)}
            hrefLang={otherLang.lang}
            lang={otherLang.lang}
            className="site-footer__link"
            style={{ fontFamily: otherLang.lang === 'ar' ? 'var(--font-ar)' : 'var(--font-en)' }}
            onMouseEnter={e => { e.currentTarget.href = otherLocaleUrl(pathname, locale); }}
            onFocus={e => { e.currentTarget.href = otherLocaleUrl(pathname, locale); }}
            onPointerDown={e => { e.currentTarget.href = otherLocaleUrl(pathname, locale); }}
            onContextMenu={e => { e.currentTarget.href = otherLocaleUrl(pathname, locale); }}
            onClick={e => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              router.push(otherLocaleUrl(pathname, locale));
            }}
          >
            {otherLang.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
