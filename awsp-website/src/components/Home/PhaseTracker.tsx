import Link from 'next/link';
import { monthYear, phaseList, phaseSummary, type PhaseStatus } from './homeData';

// Plan progress (Brief 003 section 4). Statuses and the summary come from the
// live phase data. Status labels are the existing live labels.

const STATUS: Record<PhaseStatus, { en: string; ar: string }> = {
  completed: { en: 'Completed',   ar: 'مكتملة' },
  active:    { en: 'In Progress', ar: 'جارية' },
  planned:   { en: 'Planned',     ar: 'مخططة' },
};

export default function PhaseTracker({ locale }: { locale: string }) {
  const isAr = locale === 'ar';
  const phases = phaseList();
  const summary = phaseSummary();
  const inProgress = phases.filter(p => p.status === 'active');
  const name = (p: { name_en: string; name_ar: string }) => (isAr ? p.name_ar : p.name_en);
  const currentBadge = isAr ? 'المرحلة الحالية' : 'Current Phase';

  return (
    <section className="home-section home-section--tint" aria-labelledby="home-phases-title">
      <div className="wrap">
        <div className="home-head">
          <div>
            <h2 id="home-phases-title" className="home-h2">
              {isAr ? 'تقدّم الخطة' : 'The AWSP Planning Journey'}
            </h2>
            <p className="home-lead">
              {isAr
                ? '12 مرحلة متسلسلة من اعتماد الإطار حتى الإطلاق العام، يوليو 2025 إلى يناير 2029.'
                : '12 sequenced phases from framework adoption to public endorsement, July 2025 to January 2029.'}
            </p>
          </div>
          <Link href={`/${locale}/about#phases`} className="home-link">
            {isAr ? 'عرض خارطة الطريق كاملة ←' : 'View Full Roadmap →'}
          </Link>
        </div>

        <div className="home-phases">
          {/* Desktop and tablet: twelve compact nodes */}
          <ol className="home-phases__nodes">
            {phases.map(p => (
              <li key={p.id} className="home-phase" data-status={p.status}>
                <span className="home-phase__node">{p.id}</span>
                <span className="home-phase__name">{name(p)}</span>
                <span className="home-phase__status">{isAr ? STATUS[p.status].ar : STATUS[p.status].en}</span>
                {p.status === 'active' && <span className="home-badge">{currentBadge}</span>}
              </li>
            ))}
          </ol>

          {/* Mobile: 12-segment bar plus the phases in progress */}
          <div className="home-phases__mobile">
            <ol className="home-phases__bar" aria-hidden="true">
              {phases.map(p => <li key={p.id} data-status={p.status} />)}
            </ol>
            <ul className="home-phases__current">
              {inProgress.map(p => (
                <li key={p.id}>
                  <span className="home-phase__node" data-status="active" aria-hidden="true">{p.id}</span>
                  <span>
                    <span className="home-phase__name">{name(p)}</span>
                    <span className="home-badge">{currentBadge}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Live summary */}
          <dl className="home-card home-phases__summary">
            <div>
              <dt>{isAr ? 'مكتملة' : 'Completed'}</dt>
              <dd>{isAr ? `${summary.completed} من ${summary.total}` : `${summary.completed} of ${summary.total}`}</dd>
            </div>
            {summary.nextMilestone && (
              <div>
                <dt>{isAr ? 'المعلم القادم' : 'Next milestone'}</dt>
                <dd>{name(summary.nextMilestone)} <span className="home-nowrap">{`· ${monthYear(summary.nextMilestone.date, isAr)}`}</span></dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}
