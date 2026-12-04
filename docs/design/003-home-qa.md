# UI design QA: Brief 003 Home rebuild

Date: 2026-12-04. Reviewer: ui-design-qa. Brief: docs/briefs/003-home.md. Gate 2: docs/decisions/2026-12-03-gate2-design-approval.md.

## Verdict: PASS (no critical or high findings; 3 medium and 7 low to note)

Limits of this review:
- No Home board file exists in docs/design/ (only README and the Brief 001/002 QA files). AC1 "per board" was judged against the brief text, the Gate 2 tokens and the mobile rules, not against the board images. The Product Owner or Technical Reviewer should confirm the visual match against the Gate 2 board.
- Screenshots predate two fixes (key-figure value alignment, news date isolation). Both were judged from code and pass.
- Checked from screenshots: EN and AR at 1440, 1024, 768 and 375, plus AR 375 split files. Not checked by eye: 360 px (relied on automated results). Focus rings were judged from CSS, not from a live keyboard pass.

## 1. Screens checked

| Route | AR | EN | Widths |
|---|---|---|---|
| /ar and /en (Home, all 9 sections) | yes | yes | 1440, 1024, 768, 375 (screenshots); 360 (automated only) |

## 2. Findings

### Critical / High
None.

### Medium

M1. Map preview shows "API KEY REQUIRED" watermark across the tiles (all screenshots, EN and AR).
- File: awsp-website/src/components/Home/HomeMap.tsx:8-17 (uses the unchanged Projects map; tile source is the CARTO basemap).
- Issue: the preview looks broken. It may be a sandbox effect (tiles fetched without a key through the proxy). It could also be a real CARTO policy change that affects production.
- Fix: load the production build on a normal network and confirm tiles render clean. If the watermark is real, decide on a tile source in a separate brief (new CDNs go in docs/stack.md first). Not a Brief 003 code defect until confirmed.

M2. Map has no accessible name or text alternative wrapper, and map markers are not keyboard reachable.
- File: HomeMap.tsx:16 (`<div className="home-map">` has no role or label); components/Projects/ProjectsMap.tsx has no aria-label or tabIndex (grep found none).
- Issue: screen reader users hear an unnamed region. The Leaflet container itself is focusable and takes arrow keys, which is a long tab stop with no label. The "Featured projects" list and the "Explore projects on the map" link give an alternative route, so this is not a blocker.
- Fix: wrap with `role="region"` and an `aria-label` ("Map of AWSP projects" / Arabic equivalent, wording to be approved), or mark it `aria-hidden` with the list as the accessible equivalent.

M3. Phase node text is very small at 1024 px and up, worst in Arabic.
- File: awsp-website/src/app/[locale]/home.css:254-256 (name 13 px, status 12 px, badge 11 px; badge wraps to two lines at 1024).
- Issue: 12 columns in about 72 px each force small type. Contrast passes (white on Blue 700 about 5.5:1), but 11 to 12 px Arabic is hard to read, and badges make nodes uneven in height (visible at 1024 EN and 1440 AR).
- Fix: raise to 13/13/12 minimum, or switch to 6 columns (two rows) up to 1280 px as at 768. Check against the board.

### Low

L1. Arabic letter-spacing on the eyebrow lines. `home.css:58` (`letter-spacing: 0.02em` on `.home-hero__eyebrow`) and globals.css:160 (`.eyebrow` 0.14em, used at Home/PartnerCards.tsx:22). Letter-spacing can break Arabic joining. It looks acceptable in screenshots. Fix: `html[dir='rtl'] ... { letter-spacing: 0 }`.

L2. Partner logo alt repeats the adjacent name. PartnerCards.tsx:46 (`alt` = organisation name, followed by the same name as text inside the same link), so screen readers read it twice. Fix: `alt=""` since the name is adjacent, or "Logo of ..." wording (needs approval).

L3. External-link arrow does not mirror. PartnerCards.tsx:53-56 uses a north-east arrow without `icon-dir` for external links. Acceptable, but RTL practice is a north-west arrow. Internal arrows flip correctly.

L4. Mixed-script data strings. WhereWeWork.tsx:37-40: the donor "البنك الدولي(W.B.)" has its bracketed Latin part misplaced in the AR screenshot (data string, not changed). Fix: wrap district and donor in `<bdi>`.

L5. Orphan separator in the next-milestone line. PhaseTracker.tsx:80: at 375 AR the line breaks before "· ديسمبر 2025", leaving a leading dot. Fix: put the date in a nowrap span, or use two lines.

L6. Sky and Blue 300 priority bars are faint on white. PriorityAreas.tsx:15,21 (`--blue-300`, `--sky`), drawn by home.css:143-146. Decorative (titles carry the meaning), so not a 1.4.11 failure. Note only.

L7. Mixed digit systems in Arabic. HeroSection.tsx:10-13 (existing live text) uses Eastern Arabic digits (٢٠٢٥, ٨), while the rest of the page uses Western digits (2025, 12). Wording is locked, so only report it. Product Owner to decide.

L8. News date stays English on Arabic pages ("12 May 2026"), LatestNews.tsx:34. Correctly isolated (`dir="ltr" lang="en"`, `align-self:flex-start` at home.css:197 puts it on the start side). A data limitation, not a CSS fault.

L9. Mobile phase bar is `aria-hidden` (PhaseTracker.tsx:55) and the list shows only in-progress phases, so on mobile screen readers get "Completed 1 of 12" and the in-progress phases but not the planned ones. Per brief; consider an sr-only summary.

## 3. Pass or fail per check

| Check | Result | Evidence |
|---|---|---|
| AR and EN both work | PASS | All 9 sections render in both; sections in brief order; RTL mirrors grids (hero card, key figures order, map and featured column swap, partner and news order, CTA buttons) |
| Logical CSS only | PASS | No left/right/margin-left/padding-left/text-align:left in home.css or Home/*.tsx; uses inset-inline, padding-inline-start, border-block-start; `align-self:flex-start` respects direction |
| No overflow at 375 | PASS | Automated at 1440/1024/768/375/360; screenshots show none |
| Tokens only, no new hex | PASS | No hex or rgb values in home.css or Home/*.tsx; colours via var(--...) and color-mix of tokens. Partner and priority `--bar` inline styles pass tokens (dynamic value, allowed) |
| WCAG 2.1 AA contrast | PASS | White text only on Blue 700 (bands, primary button, badges, 13 px source line about 5.5:1). Exception: in-progress node numbers white on Blue 600 at 19 px bold (home.css:112, 117-118), allowed. Blue 700 and muted text on white and Blue 50 above 4.5:1. Completed node dark text on Amber about 7:1 |
| 44 px targets | PASS | `.home-link` min-height 44, buttons 48, whole news and partner cards are links; Leaflet zoom controls excluded by caller |
| Keyboard and focus visible | PASS | Global `:focus-visible` 2 px Blue 700 with white halo (globals.css:278); amber 3 px ring on Blue 700 bands (home.css:52); news card uses `:focus-within` 3 px Blue 600 ring (home.css:191, about 3.2:1 on page colour). Map issue M2 |
| Directional icons flip | PASS | Hero primary arrow and internal partner arrows use `icon-dir`; text arrows swap per locale (→ EN, ← AR). Low note L3 |
| Image alt text | PASS with note | Logos have alt (name); see L2. Map and decorative SVGs are `aria-hidden` |
| Number isolation in RTL | PASS | Key figures and costs `dir="ltr"`; news date `dir="ltr" lang="en"`; "88 من 112", "42.4%", "1 من 12" read correctly in screenshots. L4 for the bracketed donor |
| Mobile rules (brief) | PASS | One column; full-width buttons; key figures and facts in two columns (fifth figure spans); 12-segment bar plus in-progress phases; priorities as rows with colour bars; one news card; removed elements absent |
| AC1 against boards | PARTIAL | No board file to compare; see limits. Medium M3 may differ from the board |
| AC6 and AC7 | PASS | Removed elements gone; no overflow; hero has side padding at every width (32/32/30.7/16/16); white-on-blue rule holds |

## 4. Files written
- /home/user/AWSP/docs/design/003-home-qa.md
