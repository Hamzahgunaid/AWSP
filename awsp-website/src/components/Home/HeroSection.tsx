import Link from 'next/link';
import { FRAMEWORK_PDF, frameworkPdfAvailable } from '@/config/features';

// Home hero (Gate 2 Home board, Brief 003 section 1). Blue 50, dark text.
// No photo yet: the right column shows the existing "At a glance" list as a card.

// Existing "At a glance" text (live site), unchanged.
const AT_A_GLANCE = [
  { num: '01', en: { strong: 'July 2025 — January 2029', body: 'Twelve sequenced planning phases.' }, ar: { strong: 'يوليو ٢٠٢٥ — يناير ٢٠٢٩', body: 'اثنتا عشرة مرحلة تخطيطية متسلسلة.' } },
  { num: '02', en: { strong: '8 urban districts', body: 'Across Aden governorate.' }, ar: { strong: '٨ مديريات حضرية', body: 'عبر محافظة عدن.' } },
  { num: '03', en: { strong: 'Four foundational surveys', body: 'Household, hydrogeological, GIS, and hydraulic infrastructure.' }, ar: { strong: 'أربعة مسوحات تأسيسية', body: 'أسر، جيولوجية مائية، GIS وهيدروليكية.' } },
  { num: '04', en: { strong: 'Locally led', body: 'MWE and LWSCA with ICRC technical support.' }, ar: { strong: 'قيادة محلية', body: 'وزارة المياه والمؤسسة المحلية بدعم ICRC.' } },
];

export default function HeroSection({ locale }: { locale: string }) {
  const isAr = locale === 'ar';

  return (
    <section className="home-hero">
      <div className="wrap home-hero__grid">
        <div className="home-hero__main">
          <p className="home-hero__eyebrow">
            {isAr
              ? 'وزارة المياه والبيئة · المؤسسة المحلية للمياه والصرف الصحي – عدن'
              : 'Ministry of Water and Environment · LWSCA – Aden'}
          </p>
          <h1 className="home-hero__title">
            {isAr ? 'خطة قطاع المياه في عدن' : 'Aden Water Sector Plan'}
          </h1>
          <span className="home-hero__rule" aria-hidden="true" />
          <p className="home-hero__mission">
            {isAr
              ? 'الانتقال من الاستجابة الإنسانية إلى نظام مياه وصرف صحي مستقر ومرن وتحت قيادة محلية في عدن.'
              : "Transitioning Aden's water and sanitation sector from emergency response to a stable, resilient, and locally governed system."}
          </p>
          <div className="home-actions">
            <Link href={`/${locale}/about`} className="btn btn-primary home-btn">
              {isAr ? 'استكشف الخطة' : 'Explore the Plan'}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="icon-dir" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            {frameworkPdfAvailable && (
            <a href={FRAMEWORK_PDF} download className="btn btn-secondary home-btn">
              {isAr ? 'تحميل الإطار' : 'Download the Framework'}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            )}
          </div>
        </div>

        <aside className="home-card home-glance" aria-labelledby="home-glance-title">
          <h2 id="home-glance-title" className="home-glance__title">
            {isAr ? 'لمحة سريعة' : 'At a glance'}
          </h2>
          <ol className="home-glance__list">
            {AT_A_GLANCE.map(row => {
              const d = isAr ? row.ar : row.en;
              return (
                <li key={row.num} className="home-glance__item">
                  <span className="home-glance__num" aria-hidden="true">{row.num}</span>
                  <span>
                    <strong>{d.strong}</strong>
                    <span className="home-muted">{d.body}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </section>
  );
}
