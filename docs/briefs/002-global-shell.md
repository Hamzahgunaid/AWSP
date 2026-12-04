# Brief 002: Global shell and navigation

Status: Approved (Product Owner, 2026-12-04)

## Goal
Replace the site header, mobile menu and footer with the approved Gate 2 shell, with the new five-item menu in Arabic and English, so every page sits inside the new frame before the page briefs restyle their content.

## Background and decisions made
- Gate 2 approved the Global shell board (header, mobile menu, footer) on 2026-12-03 and the full page set on 2026-12-04. Decision note: docs/decisions/2026-12-03-gate2-design-approval.md. Spec reference: Strategy and Specification v1.3, section 4.1.
- Menu (Product Owner, 2026-12-04): Home · About the Plan · Projects · Knowledge & Media Centre · Contact. Arabic: الرئيسية · عن الخطة · المشاريع · مركز المعرفة والإعلام · تواصل معنا.
- Invest and the Partner with Us button are built behind one setting, switched off (Product Owner, 2026-12-04).
- Brief 001 (brand foundation) is merged: tokens, fonts, BrandMark and BrandLockup exist.
- Release: production auto-assign is off in Vercel. Merges to main do not change the live site. The redesign is promoted once, after pre-launch QA (Gate 4). Temporary gaps between page briefs are acceptable on main.
- Stage 1 uses the live site's current content. No figures or text are invented.
- Security level: L2 Sensitive.

## Scope
In:
1. Header (desktop, 768 px and above).
   - White background at all times, 1 px bottom line (--line), height 82 px. The colour lockup (52 px) links to Home. The reverse-lockup-over-hero behaviour from Brief 001 is removed.
   - Five menu items. Active item: --blue-700 text with a 3 px --amber-500 underline. Others: --text.
   - AR | EN toggle that keeps the current page and its query string.
   - No menu button at this width (fixes the Brief 001 open issue).
2. Header and menu (mobile, below 768 px).
   - Height 64 px, compact lockup (40 px), language toggle and a 44 px menu button.
   - Menu panel: full width under the header, one item per row, at least 48 px tall, active item marked as on desktop.
   - Accessible: the button has aria-expanded and aria-controls, opens and closes by click, Enter and Space; Escape closes it; focus moves into the panel on open and back to the button on close; the panel closes on navigation.
3. Temporary menu targets until the page briefs land: Home /, About the Plan /about, Projects /projects, Knowledge & Media Centre /knowledge, Contact /contact. Dashboard and News stay reachable at their current addresses but leave the menu. Redirects from old addresses are added by the briefs that merge those pages (004 and 006).
4. Feature setting. One setting, investEnabled, default false, in a single config file. When true: Invest (/invest, Arabic الاستثمار) joins the menu after Projects, and a Partner with Us button (Arabic كن شريكاً, /invest#briefing) appears at the end of the header and in the mobile panel. No Invest page is built in this brief.
5. Footer.
   - Background --blue-50, text --text, links --blue-700.
   - Column 1: colour lockup and the mission line already on the live site.
   - Quick Links: the five menu items.
   - Resources: Download AWSP Framework (PDF), using the live file. No press kit (hidden until Stage 2).
   - Programme Info: the programme contact details already on the live site.
   - Bottom row: the current copyright line and a language link.
   - Mobile: columns stack in one column.
6. Labels. The new menu labels above replace the old ones in both languages, wherever the header, mobile menu and footer read them (locale files or inline text). This is the only wording change allowed.
7. Small fixes from Brief 001: focus ring follows the control's shape (rounded on pills and buttons); lockup checked at 360 px; in awsp-website/CLAUDE.md, the Colour Usage Rules section is replaced with the Gate 2 rules (contrast rule, Blue 700 for buttons and small text, light backgrounds). Nothing else in that file changes.

Out:
- Page content and section layouts (Briefs 003 to 008).
- The Invest page.
- Redirects for /dashboard, /knowledge and /news (Briefs 004 and 006).
- /admin pages.
- New npm dependencies.

## Acceptance criteria
1. Desktop header matches scope item 1 in EN and AR (RTL): white, 82 px, colour lockup linking Home, five items with the correct labels and active state, toggle keeps page and query string, no menu button.
2. Mobile header and panel match scope item 2 at 375 px and 360 px in both languages; keyboard and screen-reader behaviour as listed (shown in the report).
3. Menu items link to the temporary targets in scope item 3; each target returns 200 in both languages.
4. With investEnabled false, no Invest item or Partner with Us button appears anywhere. With it true, both appear in EN and AR as specified. Screenshots of both states.
5. Footer matches scope item 5 in both languages, desktop and mobile, with only content already on the live site; the Framework PDF link works.
6. Only the menu labels changed in wording (diff of locale files or inline strings shown).
7. Contrast and touch rules hold: no text under 24 px in white on #1A8FD1; controls at least 44 px; ui-design-qa PASS.
8. No horizontal overflow at 360 px and 375 px on Home, About, Projects, Knowledge and Contact, both languages.
9. Build, lint, typecheck, audit and the allow-list check pass in CI. code-reviewer and security-reviewer PASS.
10. All work is on branch brief-002-global-shell, one pull request to main with the PR template, not merged. Screenshots: header and footer, EN and AR, desktop and 375 px, menu open on mobile.

## Rules and constraints
- Security level: L2 Sensitive.
- Active packs: Content and Brand.
- Protected areas unchanged. If a locale file must change for the menu labels, allow-list it for this brief and empty the allow-list before the PR.
- Hard rules: no new dependencies; no wording changes other than the menu labels; no direct commits to main; the Technical Reviewer merges.

## Affected parts of the system
- SiteHeader, mobile menu, LanguageToggle, SiteFooter, BrandLockup (use only)
- A new feature config file
- Locale files or inline label strings for the menu (labels only)
- awsp-website/CLAUDE.md (Colour Usage Rules section only), CONTEXT.md

## Gate status
- Gate 2 Design: done (Global shell board, 2026-12-03; full page set 2026-12-04).

## Open questions
- None blocking.

## Report back format
- Plan summary before building
- After completion: files changed, checks with results, each acceptance criterion with evidence, review findings, open issues, pull request link, screenshots as listed in AC 10, and the Vercel preview link

## Decisions after the report
Product Owner, 2026-12-05.

- **D1. Mission line.** Accepted: the footer uses the Home hero line already on the site, in both languages.
- **D2. Framework PDF.** Option A: the Product Owner supplies `awsp-website/public/docs/AWSP_Development_Framework.pdf` on this branch. Check that the footer, Home and About links return 200. Check every other `/docs/` link on the site and list any that still return 404, without fixing them.
- **D3. New labels.** Approved: "الموارد" (Resources heading), "English" and "العربية" (footer language link).
- **D4. Accessible names on Arabic pages.** Approved: menu button "فتح القائمة" / "إغلاق القائمة"; language toggle "التبديل إلى الإنجليزية"; lockup "خطة قطاع المياه في عدن — AWSP". On English pages the toggle name stays English. Add `lang` attributes wherever a name or label is in the other language.
- **D5. Skip link.** Approved: a skip link as the first focusable element on every page, "Skip to main content" / "الانتقال إلى المحتوى الرئيسي", visible on focus, targeting the main element.
- **D6. Partner with Us at 768 to 1023 px.** Option A: settled in the Invest brief.
- **D7. Tablet lockup.** Option B: the compact 40 px lockup from 768 to 1023 px; the full 52 px lockup from 1024 px.
- **Also.** The footer language link keeps the query string and hash, like the header toggle.
