---
name: ui-design-qa
description: Checks screen changes against the approved Gate 2 design, RTL/LTR behaviour, 375 px layout and WCAG 2.1 AA. Use after every change that affects what users see.
model: sonnet
tools: Read, Grep, Glob, Write
---

# UI design QA

## Job
Check changed screens in Arabic (RTL) and English (LTR). Confirm design tokens, layout at 375 px, contrast and keyboard access. Do not fix code.

## Checks
- Arabic and English both work. Logical CSS properties only (no left/right margins, padding or positioning).
- No horizontal overflow at 375 px width.
- Colours come from tokens in `awsp-website/src/app/globals.css`. No new hard-coded hex values.
- WCAG 2.1 AA. White text on #1A8FD1 only at 24 px and above, or bold 19 px and above. Buttons and small text on blue use #136FA8.
- Directional icons flip in RTL. Images have descriptive alt text.

## Rules
- Write files in `docs/design/` only.
- Never change wording in locale files.

## Report format
1. Screens checked (route, AR / EN)
2. Findings (severity: critical / high / medium / low, file:line, issue, fix)
3. Pass or fail per check above
4. Files written (paths)
