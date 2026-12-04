# Brief 001: Brand foundation (tokens, font, logo assets)

Status: Approved (Product Owner, 2026-12-03), revised 2026-12-04

## Goal
Apply the approved AWSP visual identity foundation (colour tokens, Vazirmatn and Public Sans typefaces, Urban Drop logo lockup, favicon and app icons) across the site in English and Arabic, so later briefs can restyle each page on top of it.

## Background and decisions made
- Gate 2 Design approved by the Product Owner on 2026-12-03, full page set approved 2026-12-04. Decision note: docs/decisions/2026-12-03-gate2-design-approval.md.
- The previous design system (--paper, --ink-800, --teal-500, --sand-400; Cairo, Noto Naskh Arabic, Source Serif 4, Source Sans 3) and the HTML prototype are superseded.
- Light backgrounds only. No dark brand colours.
- White text on #1A8FD1 only at 24 px and above (or bold 19 px and above). Buttons and small text on blue use #136FA8.
- Workflow: branch, pull request, the Technical Reviewer merges. No direct commits to main.
- Security level: L2 Sensitive (Taskforce member profiles).
- No MWE or LWSCA sign-off is needed for the new logo.
- Typefaces: Vazirmatn (Arabic) and Public Sans (English). Changa is not used.
- Logo lockup has a thin vertical divider between the mark and the name.
- The Invest page and the Partner with Us button are turned off for now. Not part of this brief.

## Scope
In:
- Design tokens as CSS custom properties in the global stylesheet, mapped into the Tailwind v4 theme:
  - --blue-600 #1A8FD1, --blue-700 #136FA8, --blue-500 #3BA7E3, --blue-300 #8FD0F2, --blue-100 #E3F3FC, --blue-50 #F2F9FD
  - --amber-500 #FFB703, --amber-100 #FFF3D1, --amber-text #7A5200
  - --sky #BDEBFF, --text #2E3A46, --text-muted #5B6670, --line #E3E8EC, --surface #FFFFFF, --page #F7FAFC
  - --radius-sm 12px, --radius-md 16px, --radius-lg 24px, --radius-pill 999px
- Replace every use of the old tokens and their hex values with the new tokens.
- Typefaces through next/font/google, weights 400, 500, 600, 700: Vazirmatn (arabic subset) for the Arabic locale and Arabic text; Public Sans (latin subset) for the English locale and Latin text. Expose them as --font-ar and --font-en. Remove Cairo, Noto Naskh Arabic, Source Serif 4, Source Sans 3 and Changa.
- Logo assets from the SVG source below:
  - public/brand/awsp-mark.svg (colour) and public/brand/awsp-mark-reverse.svg (drop #FFFFFF, buildings and windows #1A8FD1, wave #8FD0F2, main line and valves unchanged)
  - Header logo lockup: mark, then a 1 px vertical divider (#C9E6F7, 70% of the mark height, spacing 27% of the mark height each side, 14 px at 52 px), then the name. EN: "AWSP / Aden Water Sector Plan", mark on the left. AR: "خطة قطاع المياه في عدن / AWSP", mark on the right, not mirrored. On blue backgrounds the divider is white at 55%. Below 40 px the mark stands alone. Alt text: "AWSP — Aden Water Sector Plan".
  - favicon.ico (16, 32, 48), apple-touch-icon 180, PWA icons 192 and 512, maskable 512 on white with safe padding.
  - manifest: theme_color #1A8FD1, background_color #FFFFFF.
  - Offline page and install banner use the new mark.
- Remove all references to project_logo.png.

Out:
- Redesign of page sections (hero, KPI band, phase tracker, partners, cards, footer layout). Separate briefs.
- Any change to locale text or page content.
- New npm dependencies (next/font is already part of Next.js).
- Dark mode.
- Taskforce profile data and the /admin area.

## Logo SVG source (colour)
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 0 120 120" role="img" aria-label="AWSP — Aden Water Sector Plan">
  <path d="M50 4 C 64 26 88 50 88 76 A38 38 0 0 1 12 76 C 12 50 36 26 50 4 Z" fill="#1A8FD1"/>
  <rect x="27" y="66" width="8" height="18" rx="1" fill="#FFFFFF"/>
  <path d="M36.5 84 V58 L40.5 53 L44.5 58 V84 Z" fill="#FFFFFF"/>
  <path d="M46 84 V47 A4 4 0 0 1 54 47 V84 Z" fill="#FFFFFF"/>
  <path d="M55.5 84 V58 L59.5 53 L63.5 58 V84 Z" fill="#FFFFFF"/>
  <rect x="65" y="66" width="8" height="18" rx="1" fill="#FFFFFF"/>
  <rect x="48.6" y="56" width="2.8" height="4" rx="0.6" fill="#1A8FD1"/>
  <rect x="48.6" y="65" width="2.8" height="4" rx="0.6" fill="#1A8FD1"/>
  <rect x="48.6" y="74" width="2.8" height="4" rx="0.6" fill="#1A8FD1"/>
  <path d="M22 86 H78" stroke="#FFB703" stroke-width="4" stroke-linecap="round"/>
  <circle cx="35" cy="86" r="3.2" fill="#FFB703"/>
  <circle cx="65" cy="86" r="3.2" fill="#FFB703"/>
  <path d="M32 97 Q 41 92 50 97 T 68 97" fill="none" stroke="#BDEBFF" stroke-width="4" stroke-linecap="round"/>
</svg>
```

## Acceptance criteria
1. The global stylesheet defines every token listed in Scope with the exact values, and the Tailwind theme exposes them.
2. A repository search for #0E2A47, #FAF7F0, #2A8A8A and #E8B14A (case-insensitive) in app and component source returns no results.
3. Vazirmatn and Public Sans are the only typefaces loaded, Vazirmatn applied in the Arabic locale and Public Sans in the English locale. Cairo, Noto Naskh Arabic, Source Serif 4, Source Sans 3 and Changa are not referenced anywhere.
4. public/brand/awsp-mark.svg matches the SVG source above. The reverse file follows the colour rules in Scope.
5. The header shows the new lockup with the divider in EN and in AR (RTL), linking to Home, matching the divider rules in Scope.
6. favicon.ico, apple-touch-icon, PWA icons (192, 512, maskable 512) and manifest colours are generated as listed. No file references project_logo.png.
7. No text under 24 px (or bold under 19 px) is set in white on #1A8FD1. Buttons use #136FA8.
8. Build, lint, typecheck and audit pass. EN and AR home pages render with no horizontal overflow at 375 px width.
9. All work is on branch brief-001-brand-foundation with one pull request to main, opened with the PR template and not merged.

## Rules and constraints
- Security level: L2 Sensitive. This brief does not touch profile data.
- Active packs: Content and Brand.
- Protected areas: locale files (no wording changes), CMS JSON data, Taskforce profile data, /admin logic, auth configuration, vercel.json, next.config.*.
- Hard rules: no new dependencies; no locale wording changes; no direct commits to main; the Technical Reviewer merges; high or critical review findings block the merge (L2).

## Affected parts of the system
- Global stylesheet and Tailwind theme
- Root layout (font loading, metadata icons)
- Header and footer components (logo only)
- public/ icons, manifest, offline page, install banner component

## Gate status
- Gate 1 Requirements: to confirm (Specification v1.2, Content Document v1.0 and Strategy and Specification v1.3 exist)
- Gate 2 Design: done (Product Owner, 2026-12-03; full page set 2026-12-04)

## Open questions
- None blocking.

## Report back format
- Plan summary before building
- After completion: files changed, tests and checks run with results, each acceptance criterion pass or fail with evidence, review findings, open issues, pull request link, and screenshots of the EN and AR header and home page

## Decisions after the plan report
Product Owner, 2026-12-04.

- **D1. /admin and acceptance criterion 2.** Option A. Acceptance criterion 2 applies to public app and component source. /admin files (`src/app/admin/`, `src/app/[locale]/admin/`, `src/components/Admin/`) are excluded. Old token names stay in `globals.css` as aliases to the new tokens, with no old hex values left. No /admin file is edited.
- **D2. Dark navy areas.** Option A. Dark navy areas become `--blue-700` (#136FA8) with white text. Over the Home hero the header uses the reverse mark and the white 55% divider. Dark buttons use `--blue-700`. Later page briefs set the final backgrounds from the Gate 2 boards.
- **D3. `awsp-website/CLAUDE.md`.** Option A. Replace only the Design Tokens and Typography sections with a pointer to `globals.css` and the Gate 2 tokens and typefaces.
- **Extra. Taskforce partner card.** Allow-list `src/data/partners.json` for one change only: the Taskforce card image path, from `/images/awsp-logo-emblem.png` to `/brand/awsp-mark.svg`. No other change to that file. The allow-list is emptied before the pull request is opened.
- **Accepted as planned:** `--lockup-divider` token (#C9E6F7); `sw.js` cache name `awsp-shell-v2`; new radii; Public Sans for English headings; regenerated 192 maskable icon; `src/styles/tokens.css` removed.

