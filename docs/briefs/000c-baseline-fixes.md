# Brief 000c: Baseline fixes (lint errors and dependency audit)

Status: Approved (Product Owner, 2026-12-04)

## Goal
Clear the known baseline failures so full lint and the dependency audit can block merges in CI, and remove known high and critical vulnerabilities from the live site, before the redesign starts.

## Background and decisions made
- Brief 000 found 4 lint errors (AboutSubNav, DistrictMap, SiteHeader, InstallPromptBanner) and 10 warnings, and npm audit --audit-level=high findings (3 critical, 9 high) including production dependencies next, next-auth, zod and xlsx. xlsx has no fix available on npm.
- Decision D3 (2026-12-04): lint and audit run in CI but do not block until this brief fixes them.
- Leaflet CSS is loaded from unpkg.com, a third-party CDN. The leaflet package already ships the same CSS.
- Security level: L2 Sensitive.

## Scope

### In
1. Lint errors. Fix the 4 lint errors with the smallest code change. No visual change. Fix warnings only where the fix is trivial and safe.
2. Dependency fixes. Upgrade next, next-auth, zod and any other package flagged high or critical to the lowest version that clears the finding, within the current major version. If a fix needs a new major version, stop and report it with the options.
3. xlsx: decide before changing. In the plan, report where xlsx is used (files, features, import or export) and propose options with evidence, for example: SheetJS's own maintained distribution, a different library, or CSV export with no library. Do not change xlsx until the Product Owner decides. Build the other items meanwhile.
4. Leaflet CSS. Load Leaflet's CSS from the installed leaflet package instead of unpkg.com. No visual change.
5. CI. Once items 1, 2 and 4 pass, make full lint and npm audit --audit-level=high blocking in CI. If the xlsx decision is still open, the audit may allow only the xlsx advisory, listed by its advisory ID, with a comment pointing to this brief.
6. Smoke check. After the upgrades, open these pages in Arabic and English on a production build and confirm they render with no console errors: Home, About, Projects (including the map), Dashboard, Knowledge Products, News, Contact, /admin login.

### Out
- Visual or layout changes (later briefs).
- New npm dependencies, except a replacement for xlsx if the Product Owner chooses one.
- Major version upgrades without a Product Owner decision.
- Authentication redesign (Brief 000d).
- Content, locale wording, CMS data.

## Acceptance criteria
1. npm run lint reports 0 errors. Remaining warnings are listed in the report.
2. npm audit --audit-level=high reports no high or critical finding, except the xlsx advisory while its decision is open.
3. Every changed package is listed with its version before and after; none crosses a major version.
4. Leaflet's CSS comes from the leaflet package; no source file references unpkg.com.
5. The smoke check passes for every listed page in both languages, with no console errors. Results in the report.
6. CI runs full lint and the audit as blocking steps, and passes on the PR.
7. Typecheck and build pass. code-reviewer and security-reviewer report PASS, or findings are accepted in writing.
8. All work is on branch brief-000c-baseline-fixes, one pull request to main with the PR template, not merged.

## Rules and constraints
- Security level: L2 Sensitive.
- Active packs: Content and Brand.
- Exception to hard rule 2 for this brief: version changes to existing dependencies as in scope item 2; a replacement for xlsx only after the Product Owner decides.
- Protected areas unchanged. If a fix needs next.config.*, stop and report.
- Hard rules: no direct commits to main; the Technical Reviewer merges; never read or print secrets.

## Affected parts of the system
- awsp-website/package.json, package-lock.json
- The four components with lint errors
- The map component (Leaflet CSS import)
- .github/workflows/ci.yml, CONTEXT.md

## Gate status
- Gate 2 Design: not applicable (no visual change).

## Open questions
- xlsx replacement: decided by the Product Owner from the options in the plan.

## Report back format
- Plan summary before building, including the xlsx usage and options
- After completion: files changed, package versions before and after, lint and audit results, smoke check results, CI result, review findings, open issues, pull request link

## Decisions after the plan report
Product Owner, 2026-12-04.

- **D1. xlsx.** Option A. Remove xlsx from package.json and the lockfile. Remove both xlsx exceptions from `scripts/audit-check.mjs`, so the gate allows no advisories. The Projects "Export to Excel" feature chooses its method in a later brief.
- **D2. Acceptance criterion 3.** Accepted. uuid 8 to 11 and sharp 0.34 to 0.35 are approved as transitive changes required by the fixing versions.
- **D3. Transitive versions.** Accepted. npm chose the latest version within each parent's range, not always the lowest fixing version.
- **D4. PR template.** Update the CI line in this pull request. Lint and audit are now blocking.
- **D5. eslint-config-next.** Align to 16.4.5, the same as next. The SiteHeader resize and InstallPromptBanner localStorage findings stay as recorded open issues.
