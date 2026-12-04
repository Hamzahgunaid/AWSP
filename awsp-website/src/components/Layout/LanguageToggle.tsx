'use client';

import { useRouter, usePathname } from 'next/navigation';

/** Path of the same page in the other language: swaps only the leading locale segment. */
export function otherLocalePath(pathname: string, locale: string): string {
  const next = locale === 'ar' ? 'en' : 'ar';
  const swapped = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${next}`);
  return swapped === pathname ? `/${next}` : swapped;
}

/** Same page in the other language with the current query string and hash (browser only). */
export function otherLocaleUrl(pathname: string, locale: string): string {
  const { search, hash } = window.location;
  return `${otherLocalePath(pathname, locale)}${search}${hash}`;
}

export default function LanguageToggle({ locale }: { locale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  // Keeps the current page, its query string and hash (Brief 002, scope item 1).
  const toggle = () => router.push(otherLocaleUrl(pathname, locale));

  return (
    <button
      type="button"
      onClick={toggle}
      // Arabic pages: Arabic name (Product Owner, D4). English pages: name unchanged
      // from Brief 001; it is Arabic, so it carries lang="ar".
      aria-label={locale === 'ar' ? 'التبديل إلى الإنجليزية' : 'التبديل إلى العربية'}
      lang="ar"
      className="lang-toggle"
    >
      <span lang="en" style={{ display: 'contents' }}>
        <span style={{ color: locale === 'ar' ? 'var(--blue-700)' : 'var(--text-muted)' }}>AR</span>
        <span aria-hidden="true" style={{ color: 'var(--line)' }}>|</span>
        <span style={{ color: locale === 'en' ? 'var(--blue-700)' : 'var(--text-muted)' }}>EN</span>
      </span>
    </button>
  );
}
