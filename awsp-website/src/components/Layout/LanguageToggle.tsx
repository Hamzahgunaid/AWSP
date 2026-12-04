'use client';

import { useRouter, usePathname } from 'next/navigation';

/** Path of the same page in the other language: swaps only the leading locale segment. */
export function otherLocalePath(pathname: string, locale: string): string {
  const next = locale === 'ar' ? 'en' : 'ar';
  const swapped = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${next}`);
  return swapped === pathname ? `/${next}` : swapped;
}

export default function LanguageToggle({ locale }: { locale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  // Keeps the current page, its query string and hash (Brief 002, scope item 1).
  const toggle = () => {
    const { search, hash } = window.location;
    router.push(`${otherLocalePath(pathname, locale)}${search}${hash}`);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
      className="lang-toggle"
    >
      <span style={{ color: locale === 'ar' ? 'var(--blue-700)' : 'var(--text-muted)' }}>AR</span>
      <span aria-hidden="true" style={{ color: 'var(--line)' }}>|</span>
      <span style={{ color: locale === 'en' ? 'var(--blue-700)' : 'var(--text-muted)' }}>EN</span>
    </button>
  );
}
