# CONTEXT.md: AWSP website, current state

Last updated: 2026-12-04 (Brief 000b)

## Current state

### Stack
- Next.js 16.2.6 (App Router, TypeScript), React 19.2.4.
- Tailwind CSS v4 with CSS custom properties. Live tokens in `awsp-website/src/app/globals.css`. `src/styles/tokens.css` holds an older token set and is not imported.
- Leaflet 1.9.4 and React-Leaflet (dynamic import). Leaflet CSS loaded from unpkg.com.
- Recharts installed, not used by any file.
- next-auth v4 (credentials) protecting /admin through `src/proxy.ts`.
- JSON file-based CMS in `src/data/`, written by `/api/admin/*`.
- Contact by `mailto:` link. No email service on this branch.
- PWA: hand-written `public/sw.js`, `public/manifest.json`, install banner. No next-pwa.
- Google Fonts by CSS `@import`.
- External assets at runtime: CARTO basemap tiles, Unsplash photos (hot-linked), Leaflet CSS from unpkg.com.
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

### Baseline check results (2026-12-04, before any change)
| Check | Result | Blocking |
|---|---|---|
| Typecheck `npx tsc --noEmit` | Pass | Yes (CI, Stop hook) |
| Build `npm run build` | Pass | Yes (CI) |
| Full lint `npm run lint` | **Fail: 4 errors, 10 warnings** | Not yet (CI reports only). Stop hook lints changed files only. |
| `npm audit --audit-level=high` | **Fail: 3 critical, 9 high, 10 moderate, 1 low** | Not yet (CI reports only) |

Lint errors:
- `src/components/About/AboutSubNav.tsx:19` setState called synchronously in an effect
- `src/components/Dashboard/DistrictMap.tsx:107` variable accessed before it is declared
- `src/components/Layout/SiteHeader.tsx:27` setState called synchronously in an effect
- `src/components/PWA/InstallPromptBanner.tsx:48` setState called synchronously in an effect

High and critical audit findings:
- Critical, direct: `next`, `next-auth` (fix available)
- High, direct: `zod` (fix available), `xlsx` (no fix available)
- Critical, transitive: `cross-spawn`
- High, transitive: `brace-expansion`, `browserslist`, `js-yaml`, `nanoid`, `postcss`, `sharp`, `source-map-js`

Brief 000c will fix both and make full lint and audit blocking (Product Owner, 2026-12-04).

### Repository and workflow
- Agent team, rules and hooks: see root `CLAUDE.md`.
- `main` has no branch protection yet. The GitHub default branch is `claude/awsp-programme-website-2bmXP`. `main` was synced with it on 2026-12-04 (PR #28, including the PR #27 PWA merge).
- Resend email integration exists only on the unmerged branch `claude/upbeat-fermi-X9YvM`. It is not part of the current site.

### Known risks and open issues
- **Admin credential fallback removed (Brief 000b).** `auth.ts` now refuses admin login when `ADMIN_USERNAME`, `ADMIN_PASSWORD` or `NEXTAUTH_SECRET` is missing or blank, and logs the missing names only. The old fallback values remain in public git history: treat them as known. If any environment ever ran on them, rotate `NEXTAUTH_SECRET` and the admin password.
- **Critical advisories in `next` and `next-auth`.** next-auth guards /admin. Brief 000c should treat these as high priority.
- **Authentication design (out of scope, open):** plain string comparison (not constant-time, username checked before password), password kept in plain text in an environment variable, no hashing, no rate limiting or lockout.
- **Middleware matcher (open):** `src/proxy.ts` excludes any `/admin/login*` path, not only `/admin/login`. `/api/admin/*` routes are outside the matcher and rely on a session check in each route.
- **Login page placeholder (open, low):** the admin username field shows a generic placeholder that hints at a conventional username. Use a non-obvious username in every environment.
- **Guardrail gaps (open, low):** `awsp-website/middleware.ts` and `awsp-website/src/middleware.ts` are not protected paths. rule-check does not normalise letter case (affects case-insensitive file systems). `awsp-website/.gitignore` ignores `.env*` without a `!.env.example` exception.

## Last completed task
Brief 000b: Security hardening. Branch `brief-000b-security-hardening`. Pull request to `main` opened, awaiting Technical Reviewer merge. Brief 000 merged (PR #29).

## Next task
Brief 001: Brand foundation (approved). Brief 000c (baseline lint and audit fixes) to be scheduled by the Product Owner.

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
- Fix the 4 baseline lint errors and the audit findings, then make full lint and audit blocking in CI.
