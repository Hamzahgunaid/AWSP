import { investEnabled } from './features';

// Main menu (Product Owner, 2026-12-04). Read by the header, the mobile menu
// panel and the footer. `href` is the path after the locale prefix.
// Temporary targets until the page briefs land (Brief 002, scope item 3).

export type NavItem = { ar: string; en: string; href: string };

const HOME: NavItem     = { ar: 'الرئيسية',             en: 'Home',                     href: '' };
const ABOUT: NavItem    = { ar: 'عن الخطة',             en: 'About the Plan',           href: '/about' };
const PROJECTS: NavItem = { ar: 'المشاريع',             en: 'Projects',                 href: '/projects' };
const INVEST: NavItem   = { ar: 'الاستثمار',            en: 'Invest',                   href: '/invest' };
const KNOWLEDGE: NavItem= { ar: 'مركز المعرفة والإعلام', en: 'Knowledge & Media Centre', href: '/knowledge' };
const CONTACT: NavItem  = { ar: 'تواصل معنا',           en: 'Contact',                  href: '/contact' };

export const MAIN_NAV: NavItem[] = investEnabled
  ? [HOME, ABOUT, PROJECTS, INVEST, KNOWLEDGE, CONTACT]
  : [HOME, ABOUT, PROJECTS, KNOWLEDGE, CONTACT];

/** Partner with Us button; null while the setting is off. */
export const PARTNER_CTA: NavItem | null = investEnabled
  ? { ar: 'كن شريكاً', en: 'Partner with Us', href: '/invest#briefing' }
  : null;

/** True when `pathname` is the page for `href` (or one of its sub-pages). */
export function isNavActive(pathname: string, locale: string, href: string): boolean {
  const base = `/${locale}`;
  if (href === '') return pathname === base || pathname === `${base}/`;
  const full = `${base}${href}`;
  return pathname === full || pathname.startsWith(`${full}/`);
}
