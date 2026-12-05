import projects from '@/data/projects.json';
import phases from '@/data/phases.json';
import news from '@/data/news.json';

// Home page figures (Brief 003). Everything here is read from the live JSON
// content files at build time; nothing is typed in.

type Project = (typeof projects)[number];
type Phase = (typeof phases)[number];

/** District values in the project data that are not districts (D1 counting rule). */
const NON_DISTRICT_VALUES = new Set(['Water Sources', 'Multi-district']);

/** Figures calculated from the data. Total investment is a published figure (src/config/publishedFigures.ts, D1); donors come from src/lib/figures.ts. */
export function keyFigures() {
  const districts = new Set(
    projects.map(p => p.district_en).filter(d => d && !NON_DISTRICT_VALUES.has(d)),
  );
  return {
    projects: projects.length,
    districts: districts.size,
    phases: phases.length,
  };
}

export type PhaseStatus = 'completed' | 'active' | 'planned';

export function phaseList() {
  return phases.map(p => ({
    id: p.id,
    name_en: p.name_en,
    name_ar: p.name_ar,
    status: p.status as PhaseStatus,
    start_date: p.start_date,
    end_date: p.end_date,
  }));
}

/**
 * Summary card: phases completed, and the next milestone. The data has no
 * milestone field, so the next milestone is the earliest end date, still in
 * the future, among the phases in progress (Product Owner, D2). When there is
 * none, the line is hidden. The Home page is regenerated on the first visit
 * after 24 hours, so the comparison is refreshed about once a day.
 */
export function phaseSummary(now: Date = new Date()) {
  const completed = phases.filter(p => p.status === 'completed').length;
  const active = phases
    .filter(p => p.status === 'active')
    .sort((a, b) => a.end_date.localeCompare(b.end_date));
  const today = now.toISOString().slice(0, 10);
  const next: Phase | undefined = active.find(p => p.end_date > today);
  return {
    completed,
    total: phases.length,
    nextMilestone: next
      ? { id: next.id, name_en: next.name_en, name_ar: next.name_ar, date: next.end_date }
      : null,
  };
}

/** Title as the Projects page shows it: English falls back to intervention, district and year (name_en is empty in the data; D4). */
export function projectTitle(p: Project, isAr: boolean): string {
  if (isAr) return p.name_ar || '';
  return p.name_en || `${p.intervention_en} — ${p.district_en} (${p.year})`;
}

/** The three highest-cost projects. */
export function featuredProjects(count = 3) {
  return [...projects].sort((a, b) => (b.cost_usd || 0) - (a.cost_usd || 0)).slice(0, count);
}

/** Map preview data: only the fields the Projects map reads, to keep the Home payload small. */
export function mapProjects() {
  return projects.map(p => ({
    id: p.id, lat: p.lat, lng: p.lng,
    name_ar: p.name_ar, name_en: p.name_en,
    district_ar: p.district_ar, district_en: p.district_en,
    intervention_ar: p.intervention_ar, intervention_en: p.intervention_en,
    donor_ar: p.donor_ar, donor_en: p.donor_en,
    implementer_ar: p.implementer_ar, implementer_en: p.implementer_en,
    year: p.year, cost_usd: p.cost_usd,
  }));
}

/** The latest news items by publication date. */
export function latestNews(count = 3) {
  return [...news]
    // published_at is stored as "28 April 2026"; an unreadable date sorts last.
    .sort((a, b) => (Date.parse(b.published_at) || 0) - (Date.parse(a.published_at) || 0))
    .slice(0, count);
}

/** Month and year in the page language, Western digits (as in the approved text). */
export function monthYear(iso: string, isAr: boolean): string {
  return new Intl.DateTimeFormat(isAr ? 'ar-u-nu-latn' : 'en-GB', {
    month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(iso));
}

/**
 * News date in the page language (Arabic month names on Arabic pages, Western
 * digits as elsewhere on Home). The data stores dates as "28 April 2026"; an
 * unreadable value is shown as stored.
 */
export function newsDate(raw: string, isAr: boolean): string {
  const t = Date.parse(raw);
  if (Number.isNaN(t)) return raw;
  return new Intl.DateTimeFormat(isAr ? 'ar-u-nu-latn' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  }).format(new Date(t));
}

/** Compact US dollar amount, for example $78.4M or $4M. */
export function usdCompact(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1,
  }).format(value);
}
