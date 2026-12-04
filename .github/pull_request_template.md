## Brief
Brief NNN: <title> (`docs/briefs/NNN-<slug>.md`)

## Summary
<!-- Two to four short lines: what changed and why. -->

## Acceptance criteria
<!-- One checkbox per criterion from the brief, in order. Tick only with evidence. -->
- [ ] 1. 
- [ ] 2. 

## Tests run
<!-- Commands and results. -->
- [ ] `scripts/run-tests.sh` (typecheck + lint on changed files):
- [ ] `npm run build` in `awsp-website/`:
- [ ] CI (allow-list, typecheck, build, full lint, audit; all blocking):

## Review results
<!-- High or critical findings block the merge (L2). -->
- code-reviewer: 
- security-reviewer: 
- ui-design-qa (screen changes only): 

## Screenshots
<!-- Screen changes only: Arabic and English, desktop and 375 px. Otherwise write "not applicable". -->

## Rollback
<!-- How to undo: normally revert the merge commit. Note any data or configuration to restore. -->

## Checklist
- [ ] Branch is `brief-NNN-<slug>`; no direct commits to main
- [ ] No new npm dependencies (or allowed by the brief)
- [ ] No locale or inline wording changes (or allowed by the brief)
- [ ] No protected areas touched (or allowed by the brief); `.claude/rule-check-allow` emptied
- [ ] No secrets in code, docs or commits
- [ ] `CONTEXT.md` updated
