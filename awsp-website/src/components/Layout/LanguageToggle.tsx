'use client';

import { useRouter, usePathname } from 'next/navigation';

export default function LanguageToggle({
  locale,
  onDark = false,
}: {
  locale: string;
  onDark?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const toggle = () => {
    const next = locale === 'ar' ? 'en' : 'ar';
    router.push(pathname.replace(`/${locale}`, `/${next}`));
  };

  return (
    <button
      onClick={toggle}
      aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        padding: '8px 14px', fontSize: '13px', fontWeight: '600',
        letterSpacing: '0.06em', cursor: 'pointer',
        transition: 'all 160ms ease',
        color: onDark ? 'var(--surface)' : 'var(--blue-700)',
        border: `1px solid ${onDark ? 'color-mix(in srgb, var(--surface) 40%, transparent)' : 'var(--line)'}`,
        borderRadius: 'var(--radius-pill)', background: 'transparent',
        fontFamily: 'inherit',
      }}
      onMouseEnter={e => (e.currentTarget as HTMLElement).style.background =
        onDark ? 'color-mix(in srgb, var(--surface) 12%, transparent)' : 'var(--blue-50)'}
      onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
    >
      <span style={{ color: locale === 'ar'
        ? (onDark ? 'var(--amber-100)' : 'var(--blue-700)') : 'inherit' }}>AR</span>
      <span style={{ opacity: 0.4 }}>|</span>
      <span style={{ color: locale === 'en'
        ? (onDark ? 'var(--amber-100)' : 'var(--blue-700)') : 'inherit' }}>EN</span>
    </button>
  );
}
