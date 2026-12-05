import Link from 'next/link';
import { keyFigures } from './homeData';
import { PUBLISHED_FIGURES } from '@/config/publishedFigures';
import LtrValue from '@/components/Shared/LtrValue';

// Key figures band (Brief 003 section 2). Blue 700, white text.
// Projects, districts and phases are calculated from the live data; total
// investment and donors are the published figures (D1). Labels are the existing live labels.

export default function KeyFigures({ locale }: { locale: string }) {
  const isAr = locale === 'ar';
  const f = keyFigures();
  const nf = new Intl.NumberFormat('en-US');

  const items = [
    { value: nf.format(f.projects),        labelEn: 'Projects Delivered',     labelAr: 'مشروع منجز',      href: '/projects' },
    { value: PUBLISHED_FIGURES.totalInvestment, labelEn: 'Total Investment (USD)', labelAr: 'إجمالي الاستثمار', href: '/dashboard' },
    { value: nf.format(f.districts),       labelEn: 'Districts Covered',      labelAr: 'مديريات مشمولة',  href: '/projects' },
    { value: PUBLISHED_FIGURES.donors,        labelEn: 'Donors & Partners',      labelAr: 'شريك ومانح',       href: '/dashboard' },
    { value: nf.format(f.phases),          labelEn: 'AWSP Planning Phases',   labelAr: 'مرحلة تخطيطية',   href: '/about#phases' },
  ];

  return (
    <section className="home-band home-figures">
      <div className="wrap">
        <ul className="home-figures__grid">
          {items.map(item => (
            <li key={item.labelEn}>
              <Link href={`/${locale}${item.href}`} className="home-figures__item">
                <LtrValue className="home-figures__value">{item.value}</LtrValue>
                <span className="home-figures__label">{isAr ? item.labelAr : item.labelEn}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="home-source home-source--on-blue">
          {/* Approved text (Product Owner, PR #35 decision 1, 2026-12-05). */}
          {isAr
            ? 'المصادر: قاعدة بيانات مشاريع الخطة، وأرقام الاستثمار والمانحين كما نشرها البرنامج'
            : 'Sources: AWSP project database; investment and donor figures as published by the programme'}
        </p>
      </div>
    </section>
  );
}
