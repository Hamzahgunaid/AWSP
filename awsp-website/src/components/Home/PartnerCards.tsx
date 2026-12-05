import partnersData from '@/data/partners.json';
import LogoImage from '@/components/Shared/LogoImage';

// Our Primary Partners (Brief 003 section 7). Live partner data, logos, links
// and text, restyled to the Home board. No donor logo wall (Stage 2).

// Keyed by partner id, so a change of order in the data cannot swap them.
const STYLE: Record<string, { bar: string; en: string; ar: string }> = {
  mwe:       { bar: 'var(--blue-600)',  en: 'Visit MWE',          ar: 'زيارة موقع الوزارة' },
  // The LWSCA card links to the Contact page (Product Owner, PR #35 decision 2).
  lwsca:     { bar: 'var(--blue-500)',  en: 'Contact LWSCA',      ar: 'التواصل مع المؤسسة' },
  taskforce: { bar: 'var(--amber-500)', en: 'Meet the Taskforce', ar: 'تعرف على فريق العمل' },
};

/** Site paths in the data have no language prefix (for example /about#governance): add the page language. */
function localiseHref(href: string, locale: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  if (/^\/(ar|en)(\/|#|\?|$)/.test(href)) return href;
  return `/${locale}${href}`;
}

export default function PartnerCards({ locale }: { locale: string }) {
  const isAr = locale === 'ar';

  return (
    <section className="home-section home-section--white" aria-labelledby="home-partners-title">
      <div className="wrap">
        <div className="home-head">
          <div>
            <span className="eyebrow">{isAr ? 'قيادة البرنامج' : 'Programme Leadership'}</span>
            <h2 id="home-partners-title" className="home-h2">
              {isAr ? 'شركاؤنا الأساسيون' : 'Our Primary Partners'}
            </h2>
            <p className="home-lead">
              {isAr
                ? 'يُقاد AWSP مشتركاً من وزارة المياه والبيئة والمؤسسة المحلية للمياه والصرف الصحي في عدن، بدعم من فريق عمل مشترك مخصص.'
                : 'The AWSP is jointly led by the Ministry of Water and Environment and the Local Water and Sanitation Corporation – Aden, supported by a dedicated joint Taskforce.'}
            </p>
          </div>
        </div>

        <ul className="home-partners">
          {partnersData.map(p => {
            // Off-site links (including protocol-relative ones) open in a new tab with noopener.
            const external = /^(https?:)?\/\//i.test(p.href.trim());
            const style = STYLE[p.id];
            return (
              <li key={p.id}>
                <a
                  href={localiseHref(p.href, locale)}
                  className="home-card home-partner"
                  style={{ ['--bar' as string]: style?.bar ?? 'var(--blue-600)' }}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="home-partner__logo">
                    {/* The name is the next line of the card, so the logo is decorative here. */}
                    <LogoImage src={p.logo_src} alt="" />
                  </span>
                  <span className="home-partner__role">{isAr ? p.role_ar : p.role_en}</span>
                  <span className="home-partner__name">{isAr ? p.name_ar : p.name_en}</span>
                  <span className="home-partner__text">{isAr ? p.description_ar : p.description_en}</span>
                  <span className="home-link">
                    {isAr ? style?.ar : style?.en}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className="icon-dir">
                      {external
                        ? <path d="M7 17L17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
                        : <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />}
                    </svg>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
