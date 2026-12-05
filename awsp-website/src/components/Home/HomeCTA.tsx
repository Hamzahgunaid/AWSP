import Link from 'next/link';
import { FRAMEWORK_PDF, frameworkPdfAvailable } from '@/config/features';

// Call-to-action band (Brief 003 section 9). Blue 700, white text. Approved text, verbatim.

export default function HomeCTA({ locale }: { locale: string }) {
  const isAr = locale === 'ar';

  return (
    <section className="home-band home-cta" aria-labelledby="home-cta-title">
      <div className="wrap home-cta__inner">
        <div>
          <h2 id="home-cta-title" className="home-cta__title">
            {isAr ? 'تابع تقدّم خطة قطاع المياه في عدن' : 'Follow the progress of the Aden Water Sector Plan'}
          </h2>
          <p className="home-cta__text">
            {isAr
              ? 'للاستفسارات والتنسيق والحصول على البيانات، تواصل مع فريق عمل الخطة.'
              : 'For enquiries, coordination and data requests, contact the AWSP Taskforce.'}
          </p>
        </div>
        <div className="home-actions">
          <Link href={`/${locale}/contact`} className="btn btn-light home-btn">
            {isAr ? 'تواصل معنا' : 'Contact Us'}
          </Link>
          {frameworkPdfAvailable && (
            <a href={FRAMEWORK_PDF} download className="btn home-btn home-btn--outline-light">
              {isAr ? 'تحميل الإطار' : 'Download the Framework'}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
