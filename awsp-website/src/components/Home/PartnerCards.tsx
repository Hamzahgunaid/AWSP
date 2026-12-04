import partnersData from '@/data/partners.json';
import LogoImage from '@/components/Shared/LogoImage';

// Our Primary Partners (Brief 003 section 7). Live partner data, logos, links
// and text, restyled to the Home board. No donor logo wall (Stage 2).

const BARS = ['var(--blue-600)', 'var(--blue-500)', 'var(--amber-500)'];
const LINKS = [
  { en: 'Visit MWE',          ar: 'زيارة موقع الوزارة' },
  { en: 'Visit LWSCA',        ar: 'زيارة موقع المؤسسة' },
  { en: 'Meet the Taskforce', ar: 'تعرف على فريق العمل' },
];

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
          {partnersData.map((p, i) => {
            const external = p.href.startsWith('http');
            return (
              <li key={p.id}>
                <a
                  href={p.href}
                  className="home-card home-partner"
                  style={{ ['--bar' as string]: BARS[i] }}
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
                    {isAr ? LINKS[i]?.ar : LINKS[i]?.en}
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
