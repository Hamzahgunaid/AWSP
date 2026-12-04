# CONTEXT.md: AWSP website, current state

Last updated: 2026-12-04 (Brief 000)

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

A follow-up brief will fix both and make full lint and audit blocking (Product Owner, 2026-12-04).

### Repository and workflow
- Agent team, rules and hooks: see root `CLAUDE.md`.
- `main` has no branch protection yet. The GitHub default branch is `claude/awsp-programme-website-2bmXP`. The Product Owner is bringing `main` up to date with it (including the PR #27 PWA merge).
- Resend email integration exists only on the unmerged branch `claude/upbeat-fermi-X9YvM`. It is not part of the current site.

### Known risks (pre-existing, out of scope for Brief 000)
- **Hard-coded fallback admin credentials.** `awsp-website/src/lib/auth.ts` uses fallback values for the admin username and password when `ADMIN_USERNAME` or `ADMIN_PASSWORD` is not set. The repository is public, so these values are visible to anyone. Confirm the variables are set in every Vercel environment. Removing the fallback needs a brief that allows editing auth configuration. Priority: high.
- **Critical advisories in `next` and `next-auth`.** next-auth guards /admin. The follow-up fix brief should treat these as high priority.
- **No root `.gitignore`.** Only `awsp-website/.env*` is ignored. A root `.env` or a `secrets/` folder would not be ignored.
- **Stop hook before the `main` sync.** Until `main` includes the PR #27 merge, the Stop hook lints the PR #27 files and fails on the baseline error in `InstallPromptBanner.tsx`. It blocks once, then reports.

## Last completed task
Brief 000: Repository setup (agent team, rules, hooks, docs). Branch `brief-000-repository-setup`. Pull request pending until `main` is updated.

## Next task
Brief 001: Brand foundation (approved). Runs after Brief 000 is merged.

## Next steps (Product Owner decisions, 2026-12-04)

### Brief 000 (open items)
- The Product Owner syncs `main` with `claude/awsp-programme-website-2bmXP` and confirms.
- Then open the pull request with the template and report the CI result (acceptance criteria 10 and 11).

### Brief 000b: repository hardening (approved, follow-up brief)
- Remove the hard-coded admin credential fallback in `awsp-website/src/lib/auth.ts`. Do not change it before 000b. The Product Owner is checking the Vercel environment variables.
- CI step that fails if `.claude/rule-check-allow` has entries on a pull request to `main` (completion report item 6).
- Root `.gitignore` with `.env*` and `secrets/` (item 7).
- Add `vercel.json`, `awsp-website/vercel.json` and `awsp-website/next.config.ts` to the protected areas (item 9).
- Pin `actions/checkout` and `actions/setup-node` by commit SHA (item 10).

### Product Owner actions
- Branch protection on `main` (item 4): the Product Owner sets it in GitHub.

### Deferred (not scheduled)
- CODEOWNERS for `.claude/`, `scripts/`, `.github/`, `vercel.json`, `awsp-website/next.config.ts` (item 5).
- PreToolUse Bash hook or Claude Code sandboxing to block Bash access to `.env*` and `secrets/` (item 8).
- Extend the rule 6 check to `rgb()`, `hsl()` and named colours (item 11).

### Follow-up brief: baseline fixes
- Fix the 4 baseline lint errors and the audit findings, then make full lint and audit blocking in CI.
