import BrandMark, { BRAND_ALT } from './BrandMark';

const BRAND_ALT_AR = 'خطة قطاع المياه في عدن — AWSP';

// Logo lockup (Gate 2, Brief 001): mark, 1 px vertical divider, then the name.
// Divider: 70% of the mark height, spacing 27% of the mark height each side
// (14 px at 52 px). EN: mark on the left. AR: mark on the right (follows the
// RTL flow), the mark itself is not mirrored. Below 40 px the mark stands alone.

type Props = {
  locale: string;
  size?: number;
  onBlue?: boolean;
  /** Smaller name text for narrow headers (mobile). */
  compact?: boolean;
};

export default function BrandLockup({ locale, size = 52, onBlue = false, compact = false }: Props) {
  const isAr = locale === 'ar';
  const markOnly = size < 40;
  const gap = Math.round(size * 0.27);
  const primary = isAr ? 'خطة قطاع المياه في عدن' : 'AWSP';
  const secondary = isAr ? 'AWSP' : 'Aden Water Sector Plan';
  const textStrong = onBlue ? 'var(--surface)' : 'var(--text)';
  const textSoft = onBlue ? 'var(--blue-100)' : 'var(--text-muted)';

  if (markOnly) {
    return <BrandMark size={size} variant={onBlue ? 'reverse' : 'colour'} />;
  }

  return (
    <span
      role="img"
      // Arabic pages: Arabic name (Product Owner, Brief 002 D4).
      aria-label={isAr ? BRAND_ALT_AR : BRAND_ALT}
      style={{ display: 'inline-flex', alignItems: 'center', gap, flexShrink: 0 }}
    >
      <BrandMark size={size} variant={onBlue ? 'reverse' : 'colour'} decorative />
      <span
        aria-hidden="true"
        style={{
          width: 1,
          height: Math.round(size * 0.7),
          background: onBlue ? 'color-mix(in srgb, var(--surface) 55%, transparent)' : 'var(--lockup-divider)',
          flexShrink: 0,
        }}
      />
      <span aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15, gap: 2 }}>
        <span style={{
          fontFamily: isAr ? 'var(--font-ar)' : 'var(--font-en)',
          fontSize: isAr ? (compact ? '13px' : '16px') : (compact ? '16px' : '19px'),
          fontWeight: 700,
          color: textStrong,
          letterSpacing: isAr ? 0 : '0.02em',
          whiteSpace: 'nowrap',
        }}>
          {primary}
        </span>
        <span style={{
          fontFamily: 'var(--font-en)',
          fontSize: isAr ? (compact ? '11px' : '13px') : (compact ? '11px' : '12px'),
          fontWeight: isAr ? 700 : 500,
          color: textSoft,
          letterSpacing: isAr ? '0.04em' : '0.01em',
          whiteSpace: 'nowrap',
        }}>
          {secondary}
        </span>
      </span>
    </span>
  );
}
