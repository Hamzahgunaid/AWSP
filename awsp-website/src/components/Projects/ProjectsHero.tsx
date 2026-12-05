import LtrValue from '@/components/Shared/LtrValue';
import { donorCount } from '@/lib/figures';

export default function ProjectsHero({ locale }: { locale: string }) {
  const isAr = locale === 'ar';
  const ff = isAr ? 'var(--font-ar)' : 'var(--font-en)';
  const serif = isAr ? 'var(--font-ar)' : 'var(--font-en)';

  return (
    <div style={{
      background: 'var(--blue-700)', color: 'var(--surface)',
      padding: 'calc(74px + 64px) 0 80px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(circle at 85% 30%, color-mix(in srgb, var(--blue-500) 18%, transparent), transparent 50%),
          radial-gradient(circle at 15% 80%, color-mix(in srgb, var(--sky) 12%, transparent), transparent 50%)
        `,
      }} />
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.7,
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'><g fill='none' stroke='%23ffffff' stroke-width='0.6' opacity='0.08'><path d='M-50 200 Q 100 160 250 220 T 550 200'/><path d='M-50 240 Q 120 200 280 260 T 580 240'/><path d='M-50 160 Q 80 130 220 180 T 520 160'/></g></svg>")`,
        backgroundSize: 'cover',
      }} />
      <div className="wrap" style={{ position: 'relative' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px',
          fontSize: '12px', fontWeight: '600', letterSpacing: '0.14em',
          textTransform: 'uppercase', color: 'var(--amber-100)', fontFamily: ff,
        }}>
          <span style={{ width: '24px', height: '1.5px', background: 'var(--amber-500)', display: 'inline-block' }} />
          {isAr ? 'قاعدة بيانات المشاريع' : 'Project Database'}
        </span>
        <h1 style={{
          fontFamily: serif, color: 'var(--surface)',
          marginTop: '16px', marginBottom: '24px',
          fontSize: 'clamp(2.4rem, 4.2vw, 4.4rem)',
          lineHeight: 1.04, letterSpacing: '-0.022em', fontWeight: 400,
        }}>
          {isAr ? 'مشاريعنا' : 'Our Projects'}
        </h1>
        <p style={{
          fontFamily: isAr ? 'var(--font-ar)' : 'var(--font-en)',
          fontSize: 'clamp(1.1rem, 1.4vw, 1.35rem)',
          color: 'var(--blue-100)',
          maxWidth: '60ch', lineHeight: 1.45, marginBottom: '32px',
        }}>
          {isAr
            ? '١٩٤ مشروعاً للبنية التحتية تم تنفيذها عبر المديريات الثماني لمدينة عدن — تصفح حسب الموقع أو نوع التدخل أو الجهة المانحة أو القطاع.'
            : '194 infrastructure projects delivered across Aden\'s eight urban districts — browse by location, intervention type, donor, or sector.'}
        </p>
        {/* KPI strip */}
        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
          {[
            { val: '194',   labelEn: 'Total Projects',    labelAr: 'إجمالي المشاريع' },
            { val: '8',     labelEn: 'Districts',          labelAr: 'المديريات' },
            { val: '>$51M', labelEn: 'Total Investment',  labelAr: 'إجمالي الاستثمار' },
            { val: String(donorCount()), labelEn: 'Donors', labelAr: 'المانحون' },
          ].map((k, i) => (
            <div key={i}>
              <div style={{ fontFamily: serif, fontSize: '2rem', fontWeight: '400', color: 'var(--surface)', lineHeight: 1 }}><LtrValue>{k.val}</LtrValue></div>
              <div style={{ fontFamily: ff, fontSize: '12px', color: 'var(--blue-100)', marginTop: '4px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {isAr ? k.labelAr : k.labelEn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
