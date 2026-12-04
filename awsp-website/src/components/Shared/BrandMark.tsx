// AWSP "Urban Drop" mark (Gate 2, Brief 001), drawn inline with brand tokens.
// Geometry matches public/brand/awsp-mark.svg. The reverse variant follows
// public/brand/awsp-mark-reverse.svg for use on blue backgrounds.

export const BRAND_ALT = 'AWSP — Aden Water Sector Plan';

type Props = {
  size: number;
  variant?: 'colour' | 'reverse';
  /** Set when the mark sits next to text that already names AWSP. */
  decorative?: boolean;
  /** Accessible name; defaults to BRAND_ALT. */
  label?: string;
  /** Language of the label when it differs from the page. */
  lang?: string;
};

export default function BrandMark({ size, variant = 'colour', decorative = false, label = BRAND_ALT, lang }: Props) {
  const reverse = variant === 'reverse';
  const drop = reverse ? 'var(--surface)' : 'var(--blue-600)';
  const buildings = reverse ? 'var(--blue-600)' : 'var(--surface)';
  const windows = 'var(--blue-600)';
  const wave = reverse ? 'var(--blue-300)' : 'var(--sky)';
  const main = 'var(--amber-500)';
  const a11y = decorative
    ? { 'aria-hidden': true as const, focusable: false as const }
    : { role: 'img', 'aria-label': label, ...(lang ? { lang } : {}) };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-10 0 120 120"
      width={size}
      height={size}
      style={{ width: size, height: size, flexShrink: 0 }}
      {...a11y}
    >
      <path d="M50 4 C 64 26 88 50 88 76 A38 38 0 0 1 12 76 C 12 50 36 26 50 4 Z" fill={drop} />
      <rect x="27" y="66" width="8" height="18" rx="1" fill={buildings} />
      <path d="M36.5 84 V58 L40.5 53 L44.5 58 V84 Z" fill={buildings} />
      <path d="M46 84 V47 A4 4 0 0 1 54 47 V84 Z" fill={buildings} />
      <path d="M55.5 84 V58 L59.5 53 L63.5 58 V84 Z" fill={buildings} />
      <rect x="65" y="66" width="8" height="18" rx="1" fill={buildings} />
      <rect x="48.6" y="56" width="2.8" height="4" rx="0.6" fill={windows} />
      <rect x="48.6" y="65" width="2.8" height="4" rx="0.6" fill={windows} />
      <rect x="48.6" y="74" width="2.8" height="4" rx="0.6" fill={windows} />
      <path d="M22 86 H78" stroke={main} strokeWidth="4" strokeLinecap="round" />
      <circle cx="35" cy="86" r="3.2" fill={main} />
      <circle cx="65" cy="86" r="3.2" fill={main} />
      <path d="M32 97 Q 41 92 50 97 T 68 97" fill="none" stroke={wave} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
