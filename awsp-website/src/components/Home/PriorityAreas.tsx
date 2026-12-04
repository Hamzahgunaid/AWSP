import Link from 'next/link';

// Priority areas (Brief 003 section 5). Approved text, verbatim.

const AREAS = [
  { colour: 'var(--blue-700)',  en: 'Governance and stakeholders', ar: 'الحوكمة وأصحاب المصلحة',
    lineEn: 'Strengthen sector coordination under the leadership of the Ministry of Water and Environment.',
    lineAr: 'تعزيز التنسيق في قطاع المياه بقيادة وزارة المياه والبيئة.' },
  { colour: 'var(--blue-600)',  en: 'Water resources', ar: 'الموارد المائية',
    lineEn: 'Develop a strategy for sustainable water management.',
    lineAr: 'وضع استراتيجية للإدارة المستدامة للمياه.' },
  { colour: 'var(--blue-500)',  en: 'Water supply', ar: 'إمدادات المياه',
    lineEn: 'Strengthen monitoring and control systems and expand storage capacity.',
    lineAr: 'تعزيز أنظمة المراقبة والتحكم وتوسيع السعة التخزينية.' },
  { colour: 'var(--blue-300)',  en: 'Sanitation', ar: 'الصرف الصحي',
    lineEn: 'Rehabilitate and expand the sewerage networks.',
    lineAr: 'إعادة تأهيل شبكات الصرف الصحي وتوسيعها.' },
  { colour: 'var(--amber-500)', en: 'Energy', ar: 'الطاقة',
    lineEn: 'Reduce reliance on the public power grid and build resilience.',
    lineAr: 'تقليل الاعتماد على شبكة الكهرباء العامة وتعزيز المرونة.' },
  { colour: 'var(--sky)',       en: 'Operations and maintenance', ar: 'الصيانة والتشغيل',
    lineEn: 'Shift from emergency repairs to preventive maintenance.',
    lineAr: 'التحول من الصيانة الطارئة إلى الصيانة الوقائية.' },
];

export default function PriorityAreas({ locale }: { locale: string }) {
  const isAr = locale === 'ar';

  return (
    <section className="home-section home-section--white" aria-labelledby="home-priority-title">
      <div className="wrap">
        <div className="home-head">
          <div>
            <h2 id="home-priority-title" className="home-h2">
              {isAr ? 'مجالات الأولوية' : 'Priority areas'}
            </h2>
            <p className="home-lead">
              {isAr
                ? 'مجالات العمل التي حددتها الدراسة التشخيصية لقطاع المياه في عدن.'
                : "The areas of work identified by the Diagnostic Study for Aden's water sector."}
            </p>
          </div>
          <Link href={`/${locale}/about`} className="home-link">
            {isAr ? 'اقرأ المزيد عن الخطة ←' : 'Learn more about the Plan →'}
          </Link>
        </div>
        <ul className="home-priorities">
          {AREAS.map(a => (
            <li key={a.en} className="home-priority" style={{ ['--bar' as string]: a.colour }}>
              <h3 className="home-h3">{isAr ? a.ar : a.en}</h3>
              <p>{isAr ? a.lineAr : a.lineEn}</p>
            </li>
          ))}
        </ul>
        <p className="home-source">
          {isAr
            ? 'المصدر: توصيات الدراسة التشخيصية، المجلد أ، أبريل 2025.'
            : 'Source: Diagnostic Study recommendations, Vol. A, April 2025.'}
        </p>
      </div>
    </section>
  );
}
