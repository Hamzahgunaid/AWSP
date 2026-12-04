# CONTEXT.md: AWSP website, current state

Last updated: 2026-12-04 (Brief 000c)

## Current state

### Stack
- Next.js 16.4.5 (App Router, TypeScript), React 19.2.4. next-auth 4.24.15, zod 4.6.6, eslint-config-next 16.4.5 (Brief 000c).
- Tailwind CSS v4 with CSS custom properties. Live tokens in `awsp-website/src/app/globals.css`. `src/styles/tokens.css` holds an older token set and is not imported.
- Leaflet 1.9.4 and React-Leaflet (dynamic import). Leaflet CSS imported from the leaflet package (Brief 000c).
- Recharts installed, not used by any file.
- next-auth v4 (credentials) protecting /admin through `src/proxy.ts`.
- JSON file-based CMS in `src/data/`, written by `/api/admin/*`.
- Contact by `mailto:` link. No email service on this branch.
- PWA: hand-written `public/sw.js`, `public/manifest.json`, install banner. No next-pwa.
- Google Fonts by CSS `@import`.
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

Remaining lint warnings: 6 x `@next/next/no-img-element` (offline page, PartnerCards, SiteFooter, SiteHeader, InstallPromptBanner, LogoImage). Left as they are: moving to `next/image` risks a visual change.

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
- **SiteHeader colour on resize (open, low):** the header reads the window height but updates on scroll only, not on resize.
- **InstallPromptBanner localStorage (open, low, existing):** reads localStorage during render. `awsp-website/CLAUDE.md` asks for no localStorage in components.
- **Authentication design (out of scope, open):** plain string comparison (not constant-time, username checked before password), password kept in plain text in an environment variable, no hashing, no rate limiting or lockout.
- **Middleware matcher (open):** `src/proxy.ts` excludes any `/admin/login*` path, not only `/admin/login`. `/api/admin/*` routes are outside the matcher and rely on a session check in each route.
- **Login page placeholder (open, low):** the admin username field shows a generic placeholder that hints at a conventional username. Use a non-obvious username in every environment.
- **Guardrail gaps (open, low):** `awsp-website/middleware.ts` and `awsp-website/src/middleware.ts` are not protected paths. rule-check does not normalise letter case (affects case-insensitive file systems). `awsp-website/.gitignore` ignores `.env*` without a `!.env.example` exception.

## Last completed task
Brief 000c: Baseline fixes. Branch `brief-000c-baseline-fixes`, stacked on Brief 000b. Pull request to `main` opened, awaiting Technical Reviewer merge after Brief 000b (PR #30). Brief 000 merged (PR #29).

## Next task
Brief 001: Brand foundation (approved), after Briefs 000b and 000c are merged.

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
