import Link from 'next/link';
import { keyFigures, usdCompact } from './homeData';

// Key figures band (Brief 003 section 2). Blue 700, white text.
// Values are computed from the live project and phase data; labels are the
// existing live labels.

export default function KeyFigures({ locale }: { locale: string }) {
  const isAr = locale === 'ar';
  const f = keyFigures();
  const nf = new Intl.NumberFormat('en-US');

  const items = [
    { value: nf.format(f.projects),        labelEn: 'Projects Delivered',     labelAr: 'مشروع منجز',      href: '/projects' },
    { value: usdCompact(f.totalInvestment), labelEn: 'Total Investment (USD)', labelAr: 'إجمالي الاستثمار', href: '/dashboard' },
    { value: nf.format(f.districts),       labelEn: 'Districts Covered',      labelAr: 'مديريات مشمولة',  href: '/projects' },
    { value: nf.format(f.donors),          labelEn: 'Donors & Partners',      labelAr: 'شريك ومانح',       href: '/dashboard' },
    { value: nf.format(f.phases),          labelEn: 'AWSP Planning Phases',   labelAr: 'مرحلة تخطيطية',   href: '/about#phases' },
  ];

  return (
    <section className="home-band home-figures">
      <div className="wrap">
        <ul className="home-figures__grid">
          {items.map(item => (
            <li key={item.labelEn}>
              <Link href={`/${locale}${item.href}`} className="home-figures__item">
                <span className="home-figures__value" dir="ltr">{item.value}</span>
                <span className="home-figures__label">{isAr ? item.labelAr : item.labelEn}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="home-source home-source--on-blue">
          {isAr ? 'المصدر: قاعدة بيانات مشاريع خطة قطاع المياه' : 'Source: AWSP project database'}
        </p>
      </div>
    </section>
  );
}
