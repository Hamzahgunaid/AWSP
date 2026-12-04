# Brief 000: Repository setup (agent team, rules, hooks, docs)

Status: Approved (Product Owner, 2026-12-04)

## Goal
Set up the AWSP repository the way the Adaa Product Development Playbook requires (sections 4, 6, 11 and 13), so every later brief runs through the orchestrator, the core agent team, enforced rules and a fixed report format. No site code changes.

## Background and decisions made
- The Adaa kit (adaa-claude-kit plugin package) is not built yet. The files are created directly in this repository from the playbook templates (Product Owner, 2026-12-04).
- The Next.js app lives in the `awsp-website/` subdirectory. Configuration files go at the repository root, so a Claude Code session opened at the root loads them.
- Security level: L2 Sensitive, because the site shows Taskforce member profiles (Product Owner, 2026-12-03).
- Workflow: branch per brief, pull request, the Technical Reviewer merges. No direct commits to main (Product Owner, 2026-12-03).
- Gate 2 Design approved 2026-12-03, full page set 2026-12-04. Stage 1 (redesign) uses the live site's current content and stack (Product Owner, 2026-12-04).
- Brief 001 (Brand foundation) is approved and runs after this brief is merged.

## Scope

### In
1. Inspect first. List what already exists: CLAUDE.md, CONTEXT.md, .claude/, scripts/, docs/, .github/ (workflows, PR template), package.json scripts (lint, typecheck, test, build). Report it in the plan. Do not overwrite an existing file; merge into it and say what changed.
2. CLAUDE.md at the repository root, following playbook Annex C:
   - Summary (three lines): AWSP website for MoWE and LWSCA; bilingual Arabic (default, RTL) and English; Stage 1 redesign on current content.
   - Hard rules, numbered, each with how it is enforced:
     1. No direct commits to main. One branch per brief, one pull request, the Technical Reviewer merges. (enforced by: workflow, GitHub branch protection if enabled)
     2. No new npm dependencies unless the brief allows them. (code-reviewer)
     3. No wording changes in locale files unless the brief allows them. (code-reviewer)
     4. Protected areas are not edited unless the brief allows: CMS JSON content data, Taskforce profile data, /admin logic, auth configuration. (rule-check hook, code-reviewer)
     5. Secrets are never read, printed or committed; `.env*` and `secrets/` are denied. (settings.json permission, security-reviewer)
     6. No new hard-coded colour values in components; colours come from the design tokens in the global stylesheet. (rule-check hook on added lines)
     7. Every screen change works in Arabic (RTL) and English, with no horizontal overflow at 375 px. (ui-design-qa)
     8. WCAG 2.1 AA. White text on #1A8FD1 only at 24 px and above (or bold 19 px and above); buttons and small text on blue use #136FA8. (ui-design-qa)
     9. Lint and typecheck pass before a session ends. (Stop hook)
     10. High or critical review findings block the merge (L2). (code-reviewer, security-reviewer, Technical Reviewer)
   - Tech stack and folder map: Next.js 14 App Router (TypeScript), Tailwind CSS v4 with CSS custom properties, Leaflet and React-Leaflet, Recharts, next-auth, Resend, JSON file-based CMS with /admin, next-pwa, Vercel. Map the real folders found in step 1.
   - Models section matching the agent files exactly.
   - Workflow: read the approved brief in docs/briefs/; plan first and wait for approval on high-risk areas; delegate builder, then test-engineer, then code-reviewer and security-reviewer, then ui-design-qa for screen changes; report in the brief's format; update CONTEXT.md.
   - Active packs: Content and Brand (rules: no invented facts or figures; Arabic copy unchanged unless the brief allows; brand tokens from Gate 2).
   - Security: L2; data rules; protected areas as in rule 4.
3. CONTEXT.md at the root: current state (stack, routes found, content files, environment variable names only, never values), last completed task, next task (Brief 001).
4. .claude/settings.json: orchestrator model opus; `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` 1; deny `Read(./.env*)`, `Read(./**/.env*)`, `Read(./secrets/**)`; allow the project's lint, typecheck, test and build commands as found in step 1; PostToolUse hook on Edit|Write running `scripts/rule-check.sh`; Stop hook running `scripts/run-tests.sh`.
5. .claude/agents/, one file per agent (playbook Annex D format), model pinned as an alias, tools limited as in playbook section 4:
   - product-analyst (opus; Read, Grep, Glob; writes in docs/ only)
   - architect (opus; Read, Grep, Glob; writes in docs/ only)
   - ui-design-qa (sonnet; Read, Grep, Glob; writes in docs/design/ only)
   - builder (sonnet; Read, Edit, Write, Bash)
   - test-engineer (sonnet; Read; writes in tests/ only; Bash limited to test commands)
   - code-reviewer (opus; Read, Grep, Glob only)
   - security-reviewer (opus; Read, Grep, Glob only)
   - release-docs (sonnet; Read; writes in docs/ only; Bash limited to build and git status)
   - explorer (haiku; Read, Grep, Glob only)

   Each file states one job and a fixed, short report format.
6. .claude/skills/: pr-body (standard PR body), decision-note, arabic-rtl-check.
7. scripts/rule-check.sh: fast checks on the edited file: protected-area paths (rule 4), new hex colour values added outside the global stylesheet (rule 6), `.env` content. Exits non-zero with a clear message. Must not fail on existing old colours that brief 001 will replace; it checks added lines only.
   scripts/run-tests.sh: runs lint and typecheck in `awsp-website/`, and unit tests if a test script exists. Exits non-zero on failure.
8. docs/: `docs/briefs/` with this brief saved as `000-repository-setup.md`; `docs/decisions/` with the Gate 2 decision note supplied with this brief, saved as `2026-12-03-gate2-design-approval.md`; `docs/design/` (empty, with a README); `docs/incidents/` (empty, with a README); `docs/stack.md` listing the services found in step 1 with purpose, plan, monthly cost, owner and security level. Write "to confirm" where the plan or cost is unknown; do not guess.
9. .github/pull_request_template.md: brief number, summary, acceptance criteria checklist, tests run, review results, screenshots for screen changes, rollback note.
10. .github/workflows/ci.yml: on pull request to main, install with the lockfile, then lint, typecheck and build in `awsp-website/`, and `npm audit --audit-level=high`. Use only GitHub's own actions (checkout, setup-node). No third-party services.

### Out
- Any change to site code, styles, content, locale files, CMS data, /admin or auth.
- New npm dependencies.
- Building the Adaa kit itself (plugins, marketplace).
- Paid services, external secret scanners, branch protection settings (the Product Owner sets those in GitHub).

## Acceptance criteria
1. The plan lists what already existed before any file was created, and no existing file was overwritten without merging.
2. CLAUDE.md exists at the root with all seven Annex C sections and the ten hard rules above, each with its enforcement.
3. The models listed in CLAUDE.md match the nine agent files exactly (name and model).
4. Each agent file pins its model and limits tools as listed; code-reviewer, security-reviewer and explorer have only Read, Grep and Glob.
5. .claude/settings.json sets opus, spawn depth 1, the deny rules for `.env*` and `secrets/`, and both hooks.
6. scripts/rule-check.sh blocks an edit that adds a hex colour to a component or touches a protected path, and passes on a normal edit. Show both test runs in the report.
7. scripts/run-tests.sh runs lint and typecheck and fails when either fails.
8. CONTEXT.md, docs/stack.md, the PR template, the CI workflow, docs/briefs/000-repository-setup.md and docs/decisions/2026-12-03-gate2-design-approval.md exist. docs/stack.md has no invented plans or costs.
9. No file under `awsp-website/` other than configuration read for the folder map has changed (`git diff --stat` in the report).
10. CI runs on the pull request; its result is in the report.
11. All work is on branch `brief-000-repository-setup` with one pull request to main, opened with the new PR template and not merged.

## Rules and constraints
- Security level: L2 Sensitive (Taskforce member profiles).
- Active packs: Content and Brand.
- Protected areas: all site code and content under awsp-website/ (read only), CMS JSON data, Taskforce profile data, /admin, auth configuration, .env files.
- Hard rules that apply: no new dependencies; no direct commits to main; the Technical Reviewer merges; never read or print secrets.

## Affected parts of the system
- Repository root: CLAUDE.md, CONTEXT.md, .claude/, scripts/, docs/, .github/
- Nothing under awsp-website/ changes.

## Gate status
- Gate 1 Requirements: to confirm (Specification v1.2, Content Document v1.0 and Strategy and Specification v1.3 exist)
- Gate 2 Design: done (Product Owner, 2026-12-03; full page set 2026-12-04)

## Open questions
- GitHub Actions usage: CI runs on every pull request. The Product Owner confirms the repository's plan covers the minutes used. Not blocking; CI can be switched off if needed.
- Branch protection on main: the Product Owner may switch it on in GitHub after this brief. Not blocking.

## Report back format
- Plan summary before building, including what already existed
- After completion: files created or changed, rule-check and run-tests demo results, CI result, each acceptance criterion pass or fail with evidence, review findings, open issues, pull request link

## Decisions after the inspection report
Product Owner, 2026-12-04.

- **Q1. Branch and base.** Create and push branch `brief-000-repository-setup`. The pull request will target `main`, but is not opened yet. The Product Owner first brings `main` up to date with `claude/awsp-programme-website-2bmXP` (including the PR #27 PWA merge) and confirms. Until then, the branch is pushed only.
- **Q2. Conflicting `awsp-website/CLAUDE.md`.** Option (a). Exception to acceptance criterion 9: in `awsp-website/CLAUDE.md`, replace the Git Workflow section with a pointer to the root CLAUDE.md, and correct the framework version to Next.js 16. Change nothing else in that file.
- **Q3. Baseline failures.** Option (a). Stop hook: full typecheck plus lint on files changed on the branch. CI: typecheck and build blocking; full lint and `npm audit --audit-level=high` reported but not blocking. Both baseline failures are recorded in CONTEXT.md. A follow-up brief will fix them and make them blocking.
- **Q4. Gate 2 decision note.** Save the note supplied by the Product Owner as `docs/decisions/2026-12-03-gate2-design-approval.md`, exactly as given.
- **Actual stack.** Record the stack found in step 1 in CLAUDE.md, CONTEXT.md and docs/stack.md: Next.js 16.2.6, React 19, `mailto:` contact, hand-written PWA, Recharts unused, Leaflet CSS from unpkg.
- **Other plan points accepted:** per-agent folder limits stated as instructions checked by code-reviewer; rule-check also blocks locale-file edits; no typecheck script added to package.json.
