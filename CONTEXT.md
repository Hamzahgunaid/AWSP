# CONTEXT.md: AWSP website, current state

Last updated: 2026-12-04 (Brief 003)

## Current state

### Stack
- Next.js 16.4.5 (App Router, TypeScript), React 19.2.4. next-auth 4.24.15, zod 4.6.6, eslint-config-next 16.4.5 (Brief 000c).
- Tailwind CSS v4 with CSS custom properties. Gate 2 brand tokens in `awsp-website/src/app/globals.css`, mapped into the Tailwind theme. Legacy token names remain as aliases for the /admin screens (Brief 001, D1). `src/styles/tokens.css` removed.
- Leaflet 1.9.4 and React-Leaflet (dynamic import). Leaflet CSS imported from the leaflet package (Brief 000c).
- Recharts installed, not used by any file.
- next-auth v4 (credentials) protecting /admin through `src/proxy.ts`.
- JSON file-based CMS in `src/data/`, written by `/api/admin/*`.
- Contact by `mailto:` link. No email service on this branch.
- PWA: hand-written `public/sw.js`, `public/manifest.json`, install banner. No next-pwa.
- Vazirmatn (Arabic) and Public Sans (English) through `next/font/google`, as `--font-ar` and `--font-en` (Brief 001).
- Logo: Urban Drop mark and lockup (`public/brand/`, `BrandMark`, `BrandLockup`). Favicon, app icons and manifest colours from the new mark.
- External assets at runtime: CARTO basemap tiles, Unsplash photos (hot-linked).
- Hosting: Vercel (region fra1 in `awsp-website/vercel.json`).

### Routes found
Public (`/ar` default, `/en`):
- `/[locale]` home
- `/[locale]/about`
- `/[locale]/projects`
- `/[locale]/dashboard`
- `/[locale]/knowledge`
- `/[locale]/news`, `/[locale]/news/[slug]`
- `/[locale]/contact`
- `/[locale]/admin`
- `/` redirects to `/ar`; `/offline` (PWA offline page)

Admin (protected by next-auth):
- `/admin`, `/admin/login`, `/admin/projects`, `/admin/phases`, `/admin/partners`
- `/admin/news`, `/admin/news/new`, `/admin/news/[id]`
- `/admin/knowledge`, `/admin/knowledge/new`, `/admin/knowledge/[id]`

API:
- `/api/admin/news`, `/api/admin/news/[id]`
- `/api/admin/knowledge`, `/api/admin/knowledge/[id]`
- `/api/admin/phases/[id]`
- `/api/auth/[...nextauth]`

### Content files
- CMS data (`awsp-website/src/data/`): `projects.json`, `phases.json`, `news.json`, `documents.json`, `partners.json`, `stakeholders.json`, `taskforce.json` (currently an empty list).
- Locale files: `awsp-website/public/locales/ar/common.json`, `awsp-website/public/locales/en/common.json`. No source file imports them.
- Inline text: most visible Arabic and English text is written in components as `isAr ? '…' : '…'` (about 223 places).
- Map data: `awsp-website/public/data/aden-districts.geojson`.

### Environment variable names (names only)
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`

### Check results (Brief 000c, 2026-12-04)
| Check | Before (baseline) | After Brief 000c | Blocking |
|---|---|---|---|
| Typecheck `npx tsc --noEmit` | Pass | Pass | Yes (CI, Stop hook) |
| Build `npm run build` | Pass | Pass | Yes (CI) |
| Full lint `npm run lint` | 4 errors, 10 warnings | 0 errors, 6 warnings | Yes (CI). Stop hook lints changed files only. |
| Audit, high and above (`scripts/audit-check.mjs`) | 3 critical, 9 high, 10 moderate, 1 low | 0 critical, 0 high, 8 moderate, 1 low | Yes (CI), no exceptions |

Remaining lint warnings: 2 x `@next/next/no-img-element` (PartnerCards, LogoImage: partner logos). Brief 000c left 6; Brief 001 removed 4 by drawing the new mark inline (header, footer, offline page, install banner).

xlsx removed (Product Owner decision, option A, 2026-12-04). It was installed but not imported by any file. The audit gate has no exceptions. The Projects "Export to Excel" feature will choose its method (library or CSV) in a later brief. No export feature exists in the current code.

Transitive major changes required by the minimum fixing versions: `uuid` 8.3.2 to 11.1.1 (required by next-auth 4.24.15; not imported in src) and `sharp` 0.34.5 to 0.35.6 (required by next 16.4.5; 0.x line). Accepted by the Product Owner (2026-12-04).

Remaining moderate and low advisories are out of Brief 000c scope (for example i18next, the @typescript-eslint chain, @babel/core).

### Repository and workflow
- Agent team, rules and hooks: see root `CLAUDE.md`.
- `main` has no branch protection yet. The GitHub default branch is `claude/awsp-programme-website-2bmXP`. `main` was synced with it on 2026-12-04 (PR #28, including the PR #27 PWA merge).
- Resend email integration exists only on the unmerged branch `claude/upbeat-fermi-X9YvM`. It is not part of the current site.

### Known risks and open issues
- **Admin credential fallback removed (Brief 000b).** `auth.ts` now refuses admin login when `ADMIN_USERNAME`, `ADMIN_PASSWORD` or `NEXTAUTH_SECRET` is missing or blank, and logs the missing names only. The old fallback values remain in public git history: treat them as known. If any environment ever ran on them, rotate `NEXTAUTH_SECRET` and the admin password.
- **Critical advisories in `next` and `next-auth` (fixed in Brief 000c).** Upgraded within the current major versions. xlsx removed.
- **SiteHeader colour on resize (closed, Brief 002):** the header is white at all times; the scroll logic is removed.
- **InstallPromptBanner localStorage (open, low, existing):** reads localStorage during render. `awsp-website/CLAUDE.md` asks for no localStorage in components.
- **Authentication design (out of scope, open):** plain string comparison (not constant-time, username checked before password), password kept in plain text in an environment variable, no hashing, no rate limiting or lockout.
- **Middleware matcher (open):** `src/proxy.ts` excludes any `/admin/login*` path, not only `/admin/login`. `/api/admin/*` routes are outside the matcher and rely on a session check in each route.
- **Login page placeholder (open, low):** the admin username field shows a generic placeholder that hints at a conventional username. Use a non-obvious username in every environment.
- **Guardrail gaps (open, low):** `awsp-website/middleware.ts` and `awsp-website/src/middleware.ts` are not protected paths. rule-check does not normalise letter case (affects case-insensitive file systems). `awsp-website/.gitignore` ignores `.env*` without a `!.env.example` exception.

## Last completed task
Brief 003: Home. Merged to `main` in PR #34 (Briefs 001 and 002 merged in PR #32 and PR #33). The Product Owner decisions of 2026-12-05 were merged in PR #35. The decisions on PR #35 (source line, LWSCA label, 24-hour revalidation, Brief 004 and 006 notes) are in a follow-up pull request from branch `brief-003-home-pr35-decisions`, awaiting Technical Reviewer merge.

## Next task
Brief 004 onwards: page briefs inside the new shell (to be issued by the Product Owner). Brief 003 decisions are recorded in its brief.

## Next steps (Product Owner decisions, 2026-12-04)

### Brief 000b: security hardening (built, pull request open)
- Done: credential fallback removed (fail closed); CI allow-list check; root `.gitignore`; `vercel.json`, `awsp-website/vercel.json` and `awsp-website/next.config.*` protected; actions pinned by SHA (`actions/checkout` v7.0.1, `actions/setup-node` v7.2.0, node24).

### Product Owner actions
- Branch protection on `main` (item 4): the Product Owner sets it in GitHub. Make the CI check a required status so the allow-list check cannot be skipped.

### Deferred (not scheduled)
- CODEOWNERS for `.claude/`, `scripts/`, `.github/`, `vercel.json`, `awsp-website/next.config.ts` (item 5).
- PreToolUse Bash hook or Claude Code sandboxing to block Bash access to `.env*` and `secrets/` (item 8).
- Extend the rule 6 check to `rgb()`, `hsl()` and named colours (item 11).

### Brief 000c: baseline lint and audit fixes
- Built, pull request open. Done: 4 lint errors fixed with no visual change; next, next-auth, zod and transitive high and critical packages upgraded within their major versions; Leaflet CSS from the leaflet package; full lint and audit blocking in CI; smoke check on a production build passed (Arabic and English).
- Product Owner decisions (2026-12-04): xlsx removed (option A); uuid and sharp transitive changes accepted; eslint-config-next aligned to 16.4.5.
- Later brief: method for the Projects "Export to Excel" feature.

### Brief 001: brand foundation (built, pull request open)
- Done: Gate 2 tokens in `globals.css` and the Tailwind theme; Vazirmatn and Public Sans through `next/font`; Urban Drop mark (colour and reverse) and header lockup; favicon, app icons and manifest colours; offline page and install banner use the new mark; Taskforce partner card uses `/brand/awsp-mark.svg` (one-line change in `partners.json`, Product Owner Extra); service worker cache `awsp-shell-v2`; `src/styles/tokens.css` removed.
- Product Owner decisions D1 to D3 and the Extra are recorded in the brief.
- Interim: dark navy areas use `--blue-700` (D2). Page briefs set the final backgrounds from the Gate 2 boards.
- Open (to later briefs):
  - /admin keeps its own hard-coded old colours and font names (`Source Serif 4`, `Source Sans 3`, `Cairo`). Old token names stay as aliases for it (D1).
  - `awsp-website/CLAUDE.md` "Colour Usage Rules": replaced with the Gate 2 rules in Brief 002.
  - Map category colours keep three non-brand hex values (purple, orange, grey). Contact form error red and Badge green, red and blue have no brand token.
  - Home hero text has no side padding at 375 px (inline padding overrides `.wrap`), and the phase tracker markers sit 6 px outside the viewport on mobile. Both were already there before Brief 001.
  - The header menu button shows on desktop as well as mobile: fixed in Brief 002.
  - The reverse mark puts the windows in the same blue as the buildings, as the brief specifies, so they do not show.

### Brief 002: global shell and navigation (built, pull request open)
- Done: white header (82 px desktop, 64 px mobile) with the colour lockup; five-item menu in Arabic and English (Home, About the Plan, Projects, Knowledge & Media Centre, Contact); accessible mobile menu panel; language toggle keeps page, query string and hash; light footer (`--blue-50`) with mission line, Quick Links, Resources, Programme Info, copyright and language link; focus ring follows each control's shape; `awsp-website/CLAUDE.md` Colour Usage Rules replaced with the Gate 2 rules.
- Menu and setting: `src/config/navigation.ts` (one list for header, panel and footer) and `src/config/features.ts` (`investEnabled`, default false).
- Dashboard and News are out of the menu but still reachable at their addresses. Redirects come with Briefs 004 and 006.
- `--header-h` is 64 px on mobile and 82 px from 768 px. `AboutSubNav` follows it. Page hero paddings still use a fixed 74 px (page briefs).
- Product Owner decisions D1 to D7 (2026-12-05) are recorded in the brief: Arabic accessible names on Arabic pages with `lang` attributes; skip link on every page; compact 40 px lockup from 768 to 1023 px, 52 px from 1024 px; footer language link keeps the query string and hash.
- Open:
  - `/docs/` files are not in the repository, so these links return 404: `AWSP_Development_Framework.pdf` (Knowledge; footer, Home and About hide it while `frameworkPdfAvailable` is false, Brief 003), `2025_04_30_Vol_A_Diagnostic_Study_Summary_Report_and_Roadmap_Arabic_Final.pdf` and `AWSP_Website_Specification_v1_2.pdf` (Knowledge, from `src/data/documents.json`). The Product Owner supplies the Framework PDF (D2).
  - With `investEnabled` on, the header Partner with Us button shows from 1024 px; between 768 and 1023 px it has no room. Settled in the Invest brief (D6).
  - English-page toggle name: closed in Brief 003 ("Switch to Arabic").
  - Install banner name on Arabic pages: closed in Brief 003 ("خطة قطاع المياه في عدن", `lang="ar"`).

### Brief 003: Home (merged in PR #34 and PR #35; final decisions in a follow-up pull request)
- Done: Home rebuilt with nine sections in board order (hero, key figures, why invest now, plan progress, priority areas, where we work, partners, latest news, call to action). Ticker, scroll indicator, snapshot cards and old news section removed (`KPIBand`, `NewsStrip`, `SnapshotCards` deleted). Styles in `src/app/[locale]/home.css`; live figures in `src/components/Home/homeData.ts`.
- Carried over from Brief 002: English toggle "Switch to Arabic"; header and mobile panel menus named "Main navigation" / "التنقل الرئيسي"; footer menu named "Footer navigation" / "روابط التذييل"; install banner mark named in Arabic with `lang="ar"` on Arabic pages (`BrandMark` takes `label` and `lang`).
- Product Owner decisions D1 to D4, follow-ups and the PR #35 decisions (2026-12-05) are recorded in the brief:
  - Total investment ">$51M" comes from `src/config/publishedFigures.ts` (published figure; replace with a calculated value in Stage 2). Projects, districts and phases are calculated.
  - Donors are calculated by `donorCount()` in `src/lib/figures.ts` (donor count decision): distinct `donor_en` values, trimmed, blanks and five local and government sources excluded (35 on 2026-12-05). One label, "Donors" / "المانحون", and the exact number on Home, the Projects hero and the Dashboard. "Majour" stays counted until the Taskforce confirms it.
  - The next milestone is the earliest future end date among the phases in progress; with none, the line is hidden. Home is regenerated on the first visit after 24 hours (`revalidate = 86400`), so a passed date hides about a day later without a new deploy. The JSON in `src/data/` is read at build time, so content edits (including phase statuses) still need a new deploy to show.
  - AC3 closed by the Product Lead's check against the Diagnostic Study Vol. A (all four figures match).
  - `frameworkPdfAvailable` in `src/config/features.ts` (default false) hides every Framework download: Home hero, Home call-to-action band, footer Resources (column hidden), About hero and About framework section.
  - LWSCA partner link changed in `partners.json` to `/contact`; Home adds the page language. Card label "Contact LWSCA" / "التواصل مع المؤسسة".
  - Key figures source line: "Sources: AWSP project database; investment figure as published by the programme".
  - Home map has an accessible name, and scroll-wheel zoom starts only after a click or focus.
  - News dates on Home are formatted in the page language.
- Open:
  - Framework PDF not yet supplied (set `frameworkPdfAvailable` to true once it is in `public/docs/`).
  - "At a glance" keeps Eastern Arabic digits (Product Owner decision).

### For Brief 004 (Product Owner, 2026-12-05)
- **Dashboard "Top Donors & Partners" list:** typed in (`DONORS` in `src/components/Dashboard/DashboardView.tsx`) and contradicts the project data. ICRC is not in the data. UNICEF is about $22K in the data but $11.6M on the Dashboard.
- **Possible duplicate donor names (Stage 2 data clean-up in /admin):** European Union / European Commission; French Government Grant / French MFA; UK FCDO (DFID) / UK Government Grant; Kuwait / Kuwait Government; US Government Grant / US State Dept – Yemen Unit / USAID; the joint entry "KfW / UNDP" (KfW and UNDP are also listed on their own). The donor count follows the corrected data.
- **Map legend language:** the map legend (intervention types) is in English on Arabic pages.
- **Dashboard language:** the Dashboard page fixes its language to English (`useState('en')` in `src/components/Dashboard/DashboardView.tsx`, rendered by `src/app/[locale]/dashboard/page.tsx`), so Arabic pages show English text and English links inside a right-to-left page. Punctuation in that English text lands on the wrong side (for example the map legend reads ":SIZE BY"). Brief 003 isolated the Dashboard figures and the roadmap heading only. This is also the cause of the Framework link note below.
- **Dashboard Framework link:** on Arabic pages the Dashboard "Framework" link points to the English About page (`/en/about#framework`).
- **Security:** map tooltips build HTML from project text without escaping (`src/components/Projects/ProjectsMap.tsx`). Escape the values or pass a DOM node.
- **Map tiles failing:** CARTO basemap tiles show "API KEY REQUIRED" watermarks (Home, Projects and Dashboard maps). They also fail on the live site.
- **Keyboard access to markers:** map markers cannot be reached or opened by keyboard.

### For Brief 006 (Product Owner, 2026-12-05)
- **Knowledge page PDF links return 404.** Apply `frameworkPdfAvailable` to the Framework document, and hide any other document whose file is missing (documents listed in `src/data/documents.json`).

