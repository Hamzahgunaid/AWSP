# Brief 000b: Security hardening

Status: Approved (Product Owner, 2026-12-04)

## Goal
Close the security gaps found in Brief 000: remove the hard-coded admin credential fallback, and tighten the repository guardrails, before any page work starts.

## Background and decisions made
- Brief 000 (repository setup) is merged (PR #29). Its reviews found these items; the Product Owner approved them for this brief on 2026-12-04 (hardening items 6, 7, 9, 10 and the auth.ts fallback).
- awsp-website/src/lib/auth.ts falls back to hard-coded admin credentials when ADMIN_USERNAME or ADMIN_PASSWORD is not set. The repository is public. The Product Owner confirmed ADMIN_USERNAME, ADMIN_PASSWORD and NEXTAUTH_SECRET are set in Vercel for Production and Preview (2026-12-04).
- The fallback values stay visible in the public git history. Treat them as known to anyone.
- Security level: L2 Sensitive.
- Baseline lint errors and dependency upgrades are Brief 000c, not this brief.

## Scope

### In
1. Auth fallback. In awsp-website/src/lib/auth.ts, remove the hard-coded credentials. If ADMIN_USERNAME, ADMIN_PASSWORD or NEXTAUTH_SECRET is missing, admin login is refused (fail closed) and the server logs the names of the missing variables, never values. No other change to the login flow. Add awsp-website/src/lib/auth.ts to .claude/rule-check-allow for this brief only, and empty the allow-list before the PR is opened.
2. Allow-list check in CI. Add a CI step that fails a pull request to main when .claude/rule-check-allow has any entry.
3. Root .gitignore. Ignore .env* and secrets/ at every level. Keep an .env.example file tracked if one exists.
4. Protected configuration. Add vercel.json, awsp-website/vercel.json (if present) and awsp-website/next.config.ts to the protected areas, in scripts/rule-check.sh and in CLAUDE.md hard rule 4.
5. Pin GitHub Actions. Pin actions/checkout and actions/setup-node by full commit SHA, at the current major version that runs on a supported Node.js release, with the version tag in a comment. This also clears the Node.js 20 deprecation warning.

### Out
- Dependency upgrades and lint fixes (Brief 000c).
- New npm dependencies.
- Redesign of authentication (for example password hashing or a user store). Note it as an open issue if review recommends it.
- Any change to site pages, styles, content, locale files or CMS data.
- Branch protection (the Product Owner sets it in GitHub).

## Acceptance criteria
1. No hard-coded credential value remains in auth.ts or anywhere in the source (search shown in the report, values not printed).
2. Demonstration: with the variables unset, admin login is refused; with them set, login works. The server log names missing variables only.
3. CI allow-list check: fails with a test entry, passes with an empty file. The allow-list is empty in the final PR.
4. Root .gitignore exists; git check-ignore shows .env.local, awsp-website/.env.production and secrets/x are ignored.
5. scripts/rule-check.sh blocks edits to vercel.json and awsp-website/next.config.ts, and CLAUDE.md rule 4 lists them (demo in the report).
6. Both actions are pinned by 40-character SHA with a version comment. CI on the PR shows no Node.js deprecation warning, and its blocking steps pass.
7. Typecheck and build pass. security-reviewer and code-reviewer report PASS, or findings are accepted in writing.
8. All work is on branch brief-000b-security-hardening, one pull request to main with the PR template, not merged.

## Rules and constraints
- Security level: L2 Sensitive.
- Active packs: Content and Brand.
- Protected areas: as in CLAUDE.md. Exception for this brief: awsp-website/src/lib/auth.ts (scope item 1 only).
- Hard rules: no new dependencies; never read or print secret values; no direct commits to main; the Technical Reviewer merges.

## Affected parts of the system
- awsp-website/src/lib/auth.ts
- .github/workflows/ci.yml, root .gitignore, scripts/rule-check.sh, .claude/rule-check-allow, CLAUDE.md, CONTEXT.md

## Gate status
- Gate 2 Design: not applicable (no screen change).

## Open questions
- None blocking.

## Report back format
- Plan summary before building
- After completion: files changed, demonstrations for each criterion, CI result, review findings, open issues, pull request link
