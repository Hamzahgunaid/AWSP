# CLAUDE.md: AWSP website

## 1. Summary
- AWSP (Aden Water Sector Plan) programme website for the Ministry of Water and Environment (MoWE) and LWSCA, Aden.
- Bilingual: Arabic (default, RTL) and English (LTR).
- Stage 1 is a redesign on the live site's current content and stack.

This file applies to the whole repository. It takes precedence over `awsp-website/CLAUDE.md` on workflow and Git.

## 2. Hard rules
Each rule names how it is enforced. A brief may relax rules 2, 3 and 4 only where it says so explicitly.

1. **No direct commits to main.** One branch per brief, one pull request, the Technical Reviewer merges.
   Enforced by: workflow; GitHub branch protection if the Product Owner enables it.
2. **No new npm dependencies** unless the brief allows them.
   Enforced by: code-reviewer.
3. **No wording changes in locale files** (`awsp-website/public/locales/`) unless the brief allows them. The same applies to inline Arabic and English text in components (Content pack).
   Enforced by: rule-check hook (locale files), code-reviewer (locale files and inline text).
4. **Protected areas are not edited** unless the brief allows: CMS JSON content data, Taskforce profile data, /admin logic, auth configuration (including the middleware/proxy file), deployment and build configuration (`vercel.json`, `awsp-website/vercel.json`, `awsp-website/next.config.ts` and any other `next.config.*`). Paths are listed in section 7.
   Enforced by: rule-check hook, code-reviewer.
5. **Secrets are never read, printed or committed.** `.env*` and `secrets/` are denied.
   Enforced by: `.claude/settings.json` permissions (Read and Edit tools, root and nested paths), rule-check hook (Edit and Write tools), security-reviewer. Limit: these do not cover Bash commands (for example `cat .env`). Never use Bash to open these files.
6. **No new hard-coded colour values in components.** Colours come from the design tokens in `awsp-website/src/app/globals.css`.
   Enforced by: rule-check hook on added lines.
7. **Every screen change works in Arabic (RTL) and English,** with no horizontal overflow at 375 px.
   Enforced by: ui-design-qa.
8. **WCAG 2.1 AA.** White text on #1A8FD1 only at 24 px and above (or bold 19 px and above). Buttons and small text on blue use #136FA8.
   Enforced by: ui-design-qa.
9. **Lint and typecheck pass before a session ends.**
   Enforced by: Stop hook (`scripts/run-tests.sh`: full typecheck, lint on files changed on the branch).
10. **High or critical review findings block the merge (L2).**
    Enforced by: code-reviewer, security-reviewer, Technical Reviewer.

Allowing a protected area for one brief: add its path prefix to `.claude/rule-check-allow`, only when the approved brief names it. Empty the file before the pull request is opened. CI fails any pull request to main while the file has entries (`scripts/check-allowlist.sh`). code-reviewer checks it.

The rule-check hook is a guardrail, not a hard control. It runs after an Edit, Write, MultiEdit or NotebookEdit call and tells the agent to revert. Path matching ignores letter case, and the hook needs bash 4 or later (it blocks on an older bash). It does not see changes made through Bash. Review and the pull request diff remain the final control.

The Stop hook blocks once. If the checks still fail on the retry, the session may end, and the failure must be reported in the brief's report.

Agent folder limits ("writes in docs/ only", "tests/ only", "Bash limited to ...") are instructions in each agent file. Claude Code cannot restrict Write to a folder per agent. code-reviewer checks them.

## 3. Tech stack and folder map

### Stack (as found on 2026-12-04)
- Next.js 16.4.5, App Router, TypeScript. React 19.2.4. Read `awsp-website/AGENTS.md`: this Next.js version differs from older documentation.
- Tailwind CSS v4 (`@tailwindcss/postcss`) with CSS custom properties in `src/app/globals.css`.
- Maps: Leaflet 1.9.4 and React-Leaflet. Leaflet is loaded with dynamic `import('leaflet')`. Leaflet CSS is imported from the leaflet package (`leaflet/dist/leaflet.css`).
- External runtime assets: CARTO basemap tiles, Unsplash photos (hot-linked). See `docs/stack.md`.
- Charts: Recharts is installed but not imported by any file.
- Auth: next-auth v4 (credentials provider) for /admin. The admin password is checked against an scrypt hash (`ADMIN_PASSWORD_HASH`, made with `npm run --silent hash-password`; see `docs/runbook-admin-credentials.md`). Route protection in `src/proxy.ts`.
- CMS: JSON files in `src/data/`, edited through /admin and the `/api/admin/*` routes, which write to those files.
- Contact: `mailto:` link. No email service (Resend is not in use on this branch).
- PWA: hand-written `public/sw.js` and `public/manifest.json`. No next-pwa.
- Fonts: Vazirmatn (Arabic) and Public Sans (English) through `next/font/google` (`src/app/fonts.ts`), exposed as `--font-ar` and `--font-en`. Files are downloaded at build time and served by the site.
- Brand: Gate 2 tokens in `globals.css`. Logo files in `public/brand/`; the mark and lockup are drawn by `src/components/Shared/BrandMark.tsx` and `BrandLockup.tsx`.
- Text: most visible text is inline in components (`isAr ? '…' : '…'`). The locale files exist but no source file imports them.
- Hosting: Vercel (`vercel.json` at the root and in `awsp-website/`).
- Package manager: npm (`awsp-website/package-lock.json`). Node 22 in CI.

### Commands (run in `awsp-website/`)
| Purpose | Command |
|---|---|
| Install | `npm ci` |
| Lint | `npm run lint` |
| Typecheck | `npx tsc --noEmit` (no script in package.json) |
| Build | `npm run build` |
| Unit tests | none yet (no test script) |
| Dependency audit | `node scripts/audit-check.mjs` (from the root; any high or critical advisory blocks) |
| All session checks | `scripts/run-tests.sh` (from the root) |

### Folder map
```
/                          repository root (this file, CONTEXT.md)
├── .claude/               settings.json, agents/, skills/, rule-check-allow
├── .github/               pull_request_template.md, workflows/ci.yml
├── docs/                  briefs/, decisions/, design/, incidents/, stack.md
├── scripts/               rule-check.sh, run-tests.sh, check-allowlist.sh,
│                          audit-check.mjs, hash-password.mjs
└── awsp-website/          Next.js app
    ├── public/            brand/, icons/, images/, data/aden-districts.geojson,
    │                      locales/{ar,en}/common.json, manifest.json, sw.js
    └── src/
        ├── app/
        │   ├── [locale]/  public pages: home, about, projects, dashboard,
        │   │              knowledge, news, news/[slug], contact, admin
        │   ├── admin/     CMS screens: login, projects, phases, news,
        │   │              knowledge, partners
        │   ├── api/       admin/ (news, knowledge, phases), auth/[...nextauth]
        │   ├── offline/   PWA offline page
        │   ├── globals.css   brand tokens and global styles
        │   ├── fonts.ts   Vazirmatn and Public Sans (next/font)
        │   └── page.tsx   redirects / to /ar
        ├── components/    About, Admin, Contact, Dashboard, Home, Layout,
        │                  Projects, PWA, Shared
        ├── data/          CMS JSON: projects, phases, news, documents,
        │                  partners, stakeholders, taskforce
        ├── lib/           auth.ts, auth-lockout.ts, utils.ts
        ├── types/         index.ts
        └── proxy.ts       next-auth middleware for /admin
```

## 4. Models
The orchestrator (main session) runs on **opus**. Subagents cannot spawn further subagents (spawn depth 1).

| Agent | Model | Tools | Writes in |
|---|---|---|---|
| product-analyst | opus | Read, Grep, Glob, Write | docs/ only |
| architect | opus | Read, Grep, Glob, Write | docs/ only |
| ui-design-qa | sonnet | Read, Grep, Glob, Write | docs/design/ only |
| builder | sonnet | Read, Edit, Write, Bash | brief scope |
| test-engineer | sonnet | Read, Write, Bash (test commands only) | tests/ only |
| code-reviewer | opus | Read, Grep, Glob | nothing |
| security-reviewer | opus | Read, Grep, Glob | nothing |
| release-docs | sonnet | Read, Write, Bash (build, git status only) | docs/ and CONTEXT.md only |
| explorer | haiku | Read, Grep, Glob | nothing |

Agent files: `.claude/agents/<name>.md`. Keep this table and the files identical.

## 5. Workflow
1. Read the approved brief in `docs/briefs/`. Work only on its branch (`brief-NNN-<slug>`).
2. Plan first. For high-risk areas (protected areas, auth, /admin, data, dependencies, deployment), wait for Product Owner approval before building.
3. Delegate in order: builder, then test-engineer, then code-reviewer and security-reviewer, then ui-design-qa for screen changes.
4. Fix high and critical findings before opening the pull request.
5. Open one pull request to main using `.github/pull_request_template.md` (skill: `pr-body`). Do not merge.
6. Report in the brief's "Report back format".
7. Update `CONTEXT.md` (last completed task, next task). Record decisions with the `decision-note` skill.

## 6. Active packs

### Content
- No invented facts, figures, names or dates. Write "to confirm" when unknown.
- Arabic copy is unchanged unless the brief allows it. This covers locale files and inline text in components.

### Brand
- Brand tokens come from the Gate 2 design approval (`docs/decisions/`), applied through `globals.css`.
- Brief 001 (Brand foundation) introduced the Gate 2 tokens. Use them in new code. The legacy token names in `globals.css` are aliases for /admin only. Do not add new colours.

## 7. Security
- **Level: L2 Sensitive.** The site shows Taskforce member profiles.
- **Data rules:**
  - Personal data (Taskforce profiles) is shown only as approved by the Product Owner.
  - Environment variables are referred to by name only: `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`.
  - New external services or CDNs are added to `docs/stack.md` before use.
- **Protected areas (rule 4).** At the repository root: `vercel.json` (deployment configuration). Under `awsp-website/`:
  - CMS JSON content data and Taskforce profile data: `src/data/`
  - /admin logic: `src/app/admin/`, `src/app/[locale]/admin/`, `src/app/api/admin/`, `src/components/Admin/`
  - Auth configuration: `src/lib/auth.ts`, `src/lib/auth-lockout.ts`, `src/app/api/auth/`
  - Middleware/proxy file, in every name and extension Next.js accepts: `src/proxy.*`, `proxy.*`, `src/middleware.*`, `middleware.*`
  - Locale files (rule 3): `public/locales/`
  - Deployment and build configuration: `vercel.json`, `next.config.*`
  - Always denied: `.env*`, `secrets/`
