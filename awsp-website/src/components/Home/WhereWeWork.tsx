import Link from 'next/link';
import HomeMap from './HomeMap';
import LtrValue from '@/components/Shared/LtrValue';
import { featuredProjects, mapProjects, projectTitle, usdCompact } from './homeData';

// Where we work (Brief 003 section 6). Map preview and the three highest-cost
// live projects. No project detail page exists yet, so each links to /projects.

export default function WhereWeWork({ locale }: { locale: string }) {
  const isAr = locale === 'ar';
  const featured = featuredProjects(3);

  return (
    <section className="home-section home-section--tint" aria-labelledby="home-where-title">
      <div className="wrap">
        <div className="home-head">
          <div>
            <h2 id="home-where-title" className="home-h2">{isAr ? 'أين نعمل' : 'Where we work'}</h2>
          </div>
          <Link href={`/${locale}/projects`} className="home-link">
            {isAr ? 'استكشف المشاريع على الخريطة ←' : 'Explore projects on the map →'}
          </Link>
        </div>

        <div className="home-where">
          <HomeMap projects={mapProjects()} locale={locale} />

          <div className="home-featured">
            <h3 className="home-h3">{isAr ? 'مشاريع مميزة' : 'Featured projects'}</h3>
            <ul>
              {featured.map(p => {
                const district = isAr ? (p.district_ar || p.district_en) : (p.district_en || p.district_ar);
                const donor = isAr ? (p.donor_ar || p.donor_en) : (p.donor_en || p.donor_ar);
                return (
                  <li key={p.id}>
                    <Link href={`/${locale}/projects`} className="home-card home-project">
                      <span className="home-project__title">{projectTitle(p, isAr)}</span>
                      <span className="home-project__meta">
                        <bdi>{district}</bdi>
                        {donor && <bdi>{donor}</bdi>}
                      </span>
                      <span className="home-project__figures">
                        <LtrValue>{p.cost_usd > 0 ? usdCompact(p.cost_usd) : '—'}</LtrValue>
                        <span>{p.year}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
