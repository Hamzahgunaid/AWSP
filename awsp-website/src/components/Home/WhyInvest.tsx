import LtrValue, { isLatinValue } from '@/components/Shared/LtrValue';

// Why invest now (Brief 003 section 3). Approved text, verbatim.

const FACTS = [
  { valueEn: '1.8 million', valueAr: '1.8 مليون', en: 'Estimated population of Aden Governorate (2024)', ar: 'تقدير عدد سكان محافظة عدن (2024)' },
  { valueEn: '42.4%',       valueAr: '42.4%',     en: 'Non-revenue water (2023)',                         ar: 'فاقد مائي غير محقق للإيرادات (2023)' },
  { valueEn: '88 of 112',   valueAr: '88 من 112', en: 'LWSCA wells currently in operation',               ar: 'بئراً تعمل من آبار المؤسسة المحلية للمياه والصرف الصحي' },
  { valueEn: '36%',         valueAr: '36%',       en: 'LWSCA collection rate (2023)',                     ar: 'نسبة التحصيل في المؤسسة المحلية للمياه والصرف الصحي (2023)' },
];

export default function WhyInvest({ locale }: { locale: string }) {
  const isAr = locale === 'ar';

  return (
    <section className="home-section home-section--white" aria-labelledby="home-why-title">
      <div className="wrap">
        <div className="home-head">
          <div>
            <h2 id="home-why-title" className="home-h2">
              {isAr ? 'لماذا الاستثمار في مياه عدن الآن' : "Why invest in Aden's water now"}
            </h2>
            <p className="home-lead">
              {isAr
                ? 'أرقام من الدراسة التشخيصية تبين حجم التحدي وفرصة الأثر.'
                : 'Figures from the Diagnostic Study show the scale of the challenge and the room for impact.'}
            </p>
          </div>
        </div>
        <ul className="home-facts">
          {FACTS.map(f => (
            <li key={f.en} className="home-fact">
              {(() => {
                const v = isAr ? f.valueAr : f.valueEn;
                // "42.4%" and "36%" read left to right; "1.8 مليون" and "88 من 112" stay Arabic.
                return isLatinValue(v)
                  ? <LtrValue className="home-fact__value">{v}</LtrValue>
                  : <span className="home-fact__value">{v}</span>;
              })()}
              <span className="home-fact__label">{isAr ? f.ar : f.en}</span>
            </li>
          ))}
        </ul>
        <p className="home-source">
          {isAr
            ? 'المصدر: الدراسة التشخيصية لأنظمة المياه والصرف الصحي في مدينة عدن، المجلد أ، أبريل 2025.'
            : 'Source: Diagnostic Study of the Water and Wastewater Systems of Aden City, Vol. A, April 2025.'}
        </p>
      </div>
    </section>
  );
}
