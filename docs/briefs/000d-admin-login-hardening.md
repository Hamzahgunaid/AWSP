# Brief 000d: Admin login hardening

Status: Approved (Product Owner, 2026-12-10)

## Goal
Harden the /admin sign-in and the repository guardrails before more page work, because the repository is public. Prepare the switch to new admin credentials, which the Product Owner sets in Vercel when this brief is merged.

## Background and decisions made
- The repository is public (Product Owner decision, 2026-12-05). The read-only security scan on 2026-12-05 found no committed secrets except old default admin values in git history. Those are handled by credential rotation, not by rewriting history.
- Product Owner decisions, 2026-12-10:
  - Failed-attempt lockout is kept in server memory, at no cost. A lasting lockout comes in Stage 2 with the database.
  - Credential rotation (register item SEC-01) is combined with this brief. The Product Owner creates new values and sets them in Vercel. Claude Code never sees, creates or prints them.
  - This brief runs before Brief 004.
  - Generic error wording: EN "Sign-in failed. Check your details or try again later." / AR "تعذّر تسجيل الدخول. تحقّق من البيانات أو حاول لاحقاً."
  - Lockout: 5 failures within 15 minutes, then a 15-minute lockout.
- Security items are named by Product Lead register ID only. Do not add detailed descriptions of unfixed issues to repository files.
- Security level: L2 Sensitive.
- Merges to main do not go live before Gate 4.

## Scope
In:
1. Password hashing (SEC-02). Replace the plain-text ADMIN_PASSWORD check with a hash check using Node's built-in crypto.scrypt (no new dependency). New variable ADMIN_PASSWORD_HASH, in a self-describing format that includes the salt and cost settings. ADMIN_PASSWORD is no longer read. Admin login fails closed when ADMIN_USERNAME, ADMIN_PASSWORD_HASH or NEXTAUTH_SECRET is missing; the log names missing variables only.
2. Hash tool. Add scripts/hash-password.mjs and an npm script "hash-password". Hidden password input; never a command-line argument; never written to disk; prints only the hash. Document it in docs/runbook-admin-credentials.md, with the Vercel steps written for the Product Owner.
3. Constant-time checks (SEC-02). Compare username and password hash with crypto.timingSafeEqual, always checking both.
4. One generic error (SEC-02). Wrong username, wrong password and locked-out sign-ins show the same approved message, following the page language.
5. Lockout in memory (SEC-02). Count failed sign-ins per client IP and per username. After 5 failures within 15 minutes, refuse sign-in for 15 minutes. Add a short fixed delay to every failed attempt. Document that the counter resets when the server instance restarts (accepted for Stage 1).
6. Route protection (SEC-03). Every /admin path except exactly /admin/login requires a session in the middleware/proxy matcher. Every /api/admin/* route is also covered by the matcher. Keep the per-route session checks as a second layer. Do not change /api/auth/*.
7. Login page placeholder (SEC-05). Remove the username placeholder that hints at a value.
8. Guardrails (SEC-06). Add the middleware/proxy file to the protected paths in scripts/rule-check.sh and CLAUDE.md rule 4. Make rule-check path matching case-insensitive. Add !.env.example to awsp-website/.gitignore.
9. Branch list (SEC-08). Report every remote branch: merged into main (yes/no), last commit date, open PR (yes/no), delete recommendation. Delete nothing.
10. Public wording (SEC-09). In CONTEXT.md and docs/briefs/*.md, replace detailed descriptions of unfixed security issues with the register ID and a neutral name, for example "SEC-04, map tooltip item, see Product Lead register". Items fixed by this brief are recorded as fixed, with no exploit detail.

Out:
- Any lasting store for lockouts (Stage 2).
- Creating, reading or printing credential values. Changing Vercel settings.
- Multi-user accounts, roles, two-factor sign-in.
- New npm dependencies.
- Site pages, styles, content, locale files or CMS data.
- Map tooltip escaping (SEC-04, Brief 004).

## Acceptance criteria
1. No plain-text password comparison remains. ADMIN_PASSWORD is not read anywhere (search shown).
2. Demo with test values set only in the session's local shell (never committed, never printed): correct details sign in; wrong username and wrong password each show the identical generic message.
3. Missing ADMIN_USERNAME, ADMIN_PASSWORD_HASH or NEXTAUTH_SECRET refuses sign-in; the log names the missing variable only.
4. Lockout: the 6th failed attempt within 15 minutes from the same IP or for the same username is refused even with correct details; accepted again after the lockout ends (demo with a shortened test window).
5. The hash tool takes hidden input, prints only a hash, and that hash signs in successfully.
6. Unauthenticated requests to /admin, /admin/anything, /admin/login-test and /api/admin/* are redirected or get 401; /admin/login loads. Table of paths and results.
7. The login page shows no username placeholder hint.
8. rule-check blocks an edit to the middleware/proxy file and to a protected path in different letter case (demo). git check-ignore shows .env.example is not ignored.
9. Branch report delivered. No branch deleted.
10. CONTEXT.md and docs/briefs/*.md hold no detailed description of an unfixed security issue; register IDs used instead (diff shown).
11. docs/runbook-admin-credentials.md exists with the Product Owner steps.
12. Typecheck, lint, build and audit pass. security-reviewer and code-reviewer report PASS, or findings are accepted in writing by the Product Owner.
13. The allow-list is empty in the final PR. Branch brief-000d-admin-login-hardening, one PR to main with the PR template, not merged. Branch protection shows merge blocked until CI passes.

## Rules and constraints
- Security level: L2 Sensitive. Active packs: Content and Brand.
- Protected areas as in CLAUDE.md. Exceptions for this brief, through .claude/rule-check-allow, emptied before the PR: awsp-website/src/lib/auth.ts, the middleware/proxy file, the admin login page file, scripts/rule-check.sh, awsp-website/.gitignore.
- Hard rules: no new dependencies; never read, create or print secret values; no direct commits to main; the Technical Reviewer merges.

## Affected parts of the system
- awsp-website/src/lib/auth.ts, awsp-website/src/proxy.ts (or the current middleware file), the admin login page, /api/admin/* route matching
- scripts/hash-password.mjs, awsp-website/package.json (script entry only), scripts/rule-check.sh, awsp-website/.gitignore, CLAUDE.md, CONTEXT.md, docs/briefs/*.md, docs/runbook-admin-credentials.md

## Gate status
- Gate 2 Design: not applicable.

## Open questions
- None blocking.

## Report back format
- Plan summary before building.
- After completion: files changed, a demo for each criterion, CI result, review findings, branch report, open issues, PR link.

## Decisions on the plan
Product Owner, 2026-12-11. Plan approved with these answers:
1. /admin/login shows the English message only. The Arabic text stays in the code for a future Arabic admin.
2. Register IDs: SEC-07 is the branch protection item (in place; recorded as fixed). SEC-11 is the dependency advisories item (monitor).
3. /ar/admin and /en/admin stay as they are in this brief. They move to pre-launch QA.
4. Branch protection is a repository ruleset, "Protect main", on main. Verified read-only; no repository setting is changed.
5. docs/stack.md names ADMIN_PASSWORD_HASH.
6. The hash tool requires at least 16 characters.
7. The end of the lockout may be shown with a temporary, uncommitted local build with a shortened window; git diff shows it was reverted.
8. The lockout client IP does not come from the client's own x-forwarded-for. It comes from the client IP header that Vercel documents as set by Vercel (x-vercel-forwarded-for, https://vercel.com/docs/headers/request-headers).
