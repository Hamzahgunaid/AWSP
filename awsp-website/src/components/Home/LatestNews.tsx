import Link from 'next/link';
import { latestNews } from './homeData';

// Latest from the Knowledge & Media Centre (Brief 003 section 8). The three
// latest live news items. Category, title and date are live data, unchanged.

export default function LatestNews({ locale }: { locale: string }) {
  const isAr = locale === 'ar';
  const items = latestNews(3);

  return (
    <section className="home-section home-section--page" aria-labelledby="home-news-title">
      <div className="wrap">
        <div className="home-head">
          <div>
            <h2 id="home-news-title" className="home-h2">
              {isAr ? 'أحدث ما في مركز المعرفة والإعلام' : 'Latest from the Knowledge & Media Centre'}
            </h2>
          </div>
          <Link href={`/${locale}/news`} className="home-link">
            {isAr ? 'عرض كل المحتوى ←' : 'View all →'}
          </Link>
        </div>
        <ul className="home-news">
          {items.map(n => {
            const title = isAr ? n.title_ar : n.title_en;
            return (
              <li key={n.slug} className="home-card home-news__card">
                <span className="home-news__category">{isAr ? n.category_ar : n.category_en}</span>
                <h3 className="home-news__title">
                  <Link href={`/${locale}/news/${n.slug}`} className="home-news__link">{title}</Link>
                </h3>
                {/* The data holds the date in English only; isolated so it reads correctly on Arabic pages. */}
                <span className="home-news__date" dir="ltr" lang="en">{n.published_at}</span>
                <span className="home-link home-news__more" aria-hidden="true">
                  {isAr ? 'اقرأ المزيد ←' : 'Read more →'}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
