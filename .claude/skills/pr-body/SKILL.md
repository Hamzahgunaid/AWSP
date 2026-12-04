---
name: pr-body
description: Writes the standard AWSP pull request body for a brief, following .github/pull_request_template.md. Use when opening or updating a pull request.
---

# PR body

Write the pull request body in this exact structure. Fill every section. Write "none" or "not applicable" rather than leaving a section empty. Never include secret values.

## Brief
Brief NNN: <title> (`docs/briefs/NNN-<slug>.md`)

## Summary
Two to four short lines: what changed and why.

## Acceptance criteria
One checkbox per criterion from the brief, in the brief's order. Tick only criteria with evidence. Add the evidence after a colon.

## Tests run
Commands and results: `scripts/run-tests.sh`, `npx tsc --noEmit`, `npm run lint`, `npm run build`, CI.

## Review results
- code-reviewer: verdict, count of findings by severity
- security-reviewer: verdict, count of findings by severity
- ui-design-qa: verdict (screen changes only)
High or critical findings block the merge.

## Screenshots
Screen changes only: Arabic and English, desktop and 375 px.

## Rollback
How to undo the change (normally: revert the merge commit) and any data or configuration to restore.
