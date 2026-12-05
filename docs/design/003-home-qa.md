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

---

## Re-check after Product Owner decisions (2026-12-04)

Reviewer: ui-design-qa. Scope: the Product Owner decisions of 2026-12-05 in docs/briefs/003-home.md (D1, D2, D3b, map, news dates).

### Verdict: PASS (no critical or high findings; 1 new medium, 2 new low)

Method: code read for every changed component; screenshots read for Home 1440 EN and AR and About 1440 AR. Not read by eye: Home and About 375 px, and the 1024 and 768 QA shots. Those were judged from code and from the automated results given (no overflow, no control under 44 px). The 375 px footer and hero are single-column in CSS, so the removal of items cannot create overflow.

### Screens checked
| Route | AR | EN | Widths |
|---|---|---|---|
| /ar and /en (Home) | yes | yes | 1440 (screenshot), 375 / 360 / 768 / 1024 (code and automated) |
| /ar and /en/about (hero, framework box) | AR 1440 seen; EN by code | EN by code | 1440 (screenshot), 375 (code and automated) |

### What was checked and the result

| Item | Result | Evidence |
|---|---|---|
| Hero with one button | PASS | HeroSection.tsx:36-51. One primary "Explore the Plan" (Blue 700, 48 px, arrow uses `icon-dir`). `.home-actions` is a flex column on mobile (full width) and a row from 768 px; one button sits at the start edge in EN and AR with no gap or stray margin. Looks balanced against the At a glance card at 1440 |
| CTA band with one button | PASS | HomeCTA.tsx:22-31. Only "Contact Us" (light button on Blue 700). On desktop the title block and button stay on one row (home.css:243). On mobile the button is full width. No empty gap |
| Footer balance | PASS with note L11 | SiteFooter.tsx:27 and globals.css:526-529. From 1100 px the grid is 1.6fr 1fr 1.2fr (brand, Quick Links, Programme Info). At 1440 EN and AR the three columns look even and aligned with the bottom row. Mobile is one column |
| Summary card with one item | PASS with note L10 | PhaseTracker.tsx:72-83. "Completed 1 of 12" shows, no next-milestone row, no empty label or orphan dot. This also closes earlier L5 |
| Key figures ">$51M" and "20+" | PASS with note M4 | KeyFigures.tsx:29 keeps `dir="ltr"` on the value, so ">$51M" and "20+" keep their order in Arabic (confirmed in home-ar-1440). Five figures still fit one row at 1440 in both languages. Values are no wider than "$78.4M" was, so no overflow risk at 375 (two-column grid, fifth spans) |
| Arabic news dates | PASS | homeData.ts:105-111 uses `ar-u-nu-latn`, giving "15 مايو 2026", "28 أبريل 2026", "12 مايو 2026". Date is now inline RTL text, correctly ordered day, month, year in the AR screenshot, and sits at the start edge. No direction override left (the earlier `dir="ltr" lang="en"` is gone). Earlier L8 is closed |
| Home map name and wheel zoom | PASS | HomeMap.tsx:21-22 passes `label` and `wheelZoomOnFocus`. ProjectsMap.tsx:130 puts `role="region"` and `aria-label` on the Leaflet container, so the focusable container now has a name in both languages. Wheel zoom is off until click or focus (lines 55-64). Earlier M2 is resolved for the name. Marker keyboard access is still open (recorded for Brief 004 by the Product Owner) |
| Logical properties | PASS | No `left`, `right`, `margin-left` or `padding-left` in Home/*.tsx, home.css, SiteFooter.tsx, config files, AboutHero.tsx or FrameworkSection.tsx (grep) |
| No new hex | PASS | No hex values in the changed files (grep). Remaining colours are tokens. AboutHero.tsx uses `rgba(255,255,255,...)` in inline styles. This is existing code, not added this round, so not a new violation |
| Contrast and white-on-blue | PASS | Hero button and CTA unchanged in colour (white on Blue 700; Contact Us is Blue 700 text on white). The remaining footer and summary text colours are unchanged |
| About hero and framework box | PASS | AboutHero.tsx:61-78 and FrameworkSection.tsx:165-166. The download buttons are gone; "Contact" remains as the single hero button, and no empty box or leftover gap in the AR screenshot. The hero flex row wraps cleanly |
| Earlier passes | PASS | Section order, RTL mirroring, 44 px targets, focus rings, number isolation, tokens and mobile rules unchanged in code and visible in the 1440 shots. Earlier M1 (tile watermark) and M3 (small phase text) are unchanged and still open |

### New findings

M4. Source line now covers figures that do not come from the database. Medium (content, not layout).
- File: awsp-website/src/components/Home/KeyFigures.tsx (source line "Source: AWSP project database" / "المصدر: قاعدة بيانات مشاريع خطة قطاع المياه") beside ">$51M" and "20+" from config/publishedFigures.ts.
- Issue: the line says all five figures come from the project database. Two are published figures from Content Document v1.0 (D1). A reader will assume they are calculated.
- Fix: Product Owner to decide the wording (it is approved text, so not changed here), for example a second source line for the two published figures, or an accepted note until Stage 2.

L10. One-item summary card is two columns wide at 768 px and up.
- File: home.css:225 (`.home-phases__summary { grid-template-columns: repeat(2, ...) }`), PhaseTracker.tsx:72.
- Issue: the card spans the full width but holds one short item, so half the card is empty (visible in both 1440 shots). Not broken, only unbalanced.
- Fix: make the card one column, or auto-fit its width, while only one item shows.

L11. Footer at 768 to 1099 px: three items in a two-column grid.
- File: globals.css:523-525 (`.site-footer__grid` two columns), SiteFooter.tsx:27.
- Issue: with Resources hidden, the third item (Programme Info) sits alone in the second row, leaving an empty cell on the right (or left in RTL). Previously four items filled the 2 by 2 grid. Only the 1100 px and up layout was changed to three columns. Not checked by eye (1024 and 768 shots show the Home page body, and the footer is only seen at 1440).
- Fix: let the brand column span both columns at 768 to 1099 px so Quick Links and Programme Info sit side by side below it.

### Pass or fail per check (this round)

| Check | Result |
|---|---|
| AR and EN both work | PASS |
| Logical CSS only | PASS |
| No overflow at 375 px | PASS (automated results given; code gives no cause) |
| Tokens only, no new hex | PASS |
| WCAG 2.1 AA, white on Blue 600 rule | PASS |
| Keyboard access and map name | PASS (marker access remains open, Brief 004) |
| Directional icons flip, alt text | PASS (earlier L2 and L3 unchanged) |

### Still open from the first report
M1 (tile watermark, may be sandbox only), M3 (small phase text), L1 to L4, L6, L9. L5, L8 and M2 (name) are closed. L7 (digits) is accepted by the Product Owner.

### Files written
- /home/user/AWSP/docs/design/003-home-qa.md (this section appended)

---

## Re-check: PR #35 decisions (2026-12-05)

Reviewer: ui-design-qa. Scope: two text changes on Home. (1) Key figures source line on the Blue 700 band. (2) LWSCA partner card link label "Contact LWSCA" / "التواصل مع المؤسسة".

### Verdict: PASS (no critical, high or medium findings; 1 low). Closes M4.

Method: code read (KeyFigures.tsx, PartnerCards.tsx, home.css, globals.css tokens). Screenshots read: figures band EN and AR at 1440 and 375, full Home EN and AR at 1440. Overflow and 44 px targets taken from the measured results supplied.

### Source line on the Blue 700 band
| Check | Result | Evidence |
|---|---|---|
| Contrast | PASS | home.css:31-32: 13 px, `--surface` (#FFFFFF) on `--blue-700` (#136FA8), about 5.4:1. Above 4.5:1 for small text. Blue 700 is the permitted background for small white text |
| Wrapping EN 1440 / AR 1440 | PASS | One line in both, no clipping |
| Wrapping 375 | PASS | Two lines in EN and AR, within the padding, no orphan word or stray punctuation. AR breaks after the comma-led clause, readable |
| Alignment | PASS | Sits at the start edge: left in EN, right in AR, flush with the first card edge. Logical alignment, no directional CSS |
| RTL punctuation | PASS | Colon after "المصادر" and the Arabic comma render on the correct side in the AR shots |
| Figures "20+" and ">$51M" | PASS | `dir="ltr"` on the value keeps order in AR (seen at 1440 and 375) |
| M4 (source covers published figures) | CLOSED | New text names both the project database and the published investment and donor figures |

### LWSCA partner card
| Check | Result | Evidence |
|---|---|---|
| Label and wording | PASS | EN "Contact LWSCA", AR "التواصل مع المؤسسة" as specified (PartnerCards.tsx:11) |
| Arrow | PASS | Internal arrow with `icon-dir` (line 64-67, globals.css:276). Points right in EN, left in AR in the 1440 shots. The LWSCA link is internal, so the north-east external arrow is not used |
| Card balance | PASS | EN and AR 1440: all three links share one baseline (`.home-partner__text` has `flex:1`). Three equal columns, equal height. The LWSCA name wraps to two lines in EN and the role/name/text blocks stay aligned at the top of the card below the logo. Label is shorter than "Visit MWE" neighbour pair, no wrap |
| Touch target | PASS | `.home-link` min-height 44 (home.css:24); measured, none under 44 px |
| Contrast of link | PASS | Blue 700 on white, above 4.5:1 |
| Logical CSS and tokens | PASS | No left/right in the changed files; `--bar` uses tokens; no hex added |
| Overflow 375 | PASS | Measured, none. One column on mobile (home.css:167) |

### New finding
L12. Low (carried, not new). The LWSCA card link text "Contact LWSCA" is now a different action from the card's other content, but the whole card is one link and the logo is decorative (`alt=""`). Screen readers read the full card text as the link name, ending in "Contact LWSCA". Acceptable. Note only; no fix needed.

### Pass or fail per check (this round)
| Check | Result |
|---|---|
| AR and EN both work | PASS |
| Logical CSS only | PASS |
| No overflow at 375 px | PASS (measured) |
| Tokens only, no new hex | PASS |
| WCAG 2.1 AA, white on Blue 700 | PASS |
| Keyboard access | PASS (unchanged; link focus ring from globals.css) |
| Directional icons flip, alt text | PASS |

### Files written
- /home/user/AWSP/docs/design/003-home-qa.md (this section appended)

---

## Re-check: RTL figures fix (2026-12-05)

Reviewer: ui-design-qa. Branch: brief-003-rtl-figures. Scope: `LtrValue` (`<bdi dir="ltr" class="ltr-value">`) on Home key figures, Why invest values, featured project costs, Projects hero and Dashboard.

### Verdict: FAIL (1 high, 1 medium, 2 low). Symbol placement is fixed everywhere checked. Start-edge alignment regressed for two Why invest values.

Method: 10 Arabic screenshots read (Home figures, facts, featured; Projects hero; Dashboard top, at 1440 and 375). Code read: LtrValue.tsx, WhyInvest.tsx, home.css, globals.css:278-279. Overflow, 44 px targets and the reversed-symbol browser check are taken from the results supplied. Not checked by eye: any EN screenshot (none supplied; judged from code) and the Dashboard legend (below the supplied top-of-page shots; judged from code only).

### Screens checked
| Route | AR | EN | Widths |
|---|---|---|---|
| /ar and /en (Home: key figures, Why invest, featured projects) | screenshots | code only | 1440, 375 |
| /ar and /en/projects (hero figures) | screenshots | code only | 1440, 375 |
| /ar and /en/dashboard (top of page) | screenshot (page is English) | code only | 1440, 375 |

### Findings

H1. High. "42.4%" and "36%" sit at the left (end) edge of their cards on Arabic pages instead of the right (start) edge.
- File: awsp-website/src/app/[locale]/home.css:101 (`.home-fact__value`), applied through awsp-website/src/components/Home/WhyInvest.tsx:37.
- Evidence: rtl-home-facts-1440 and rtl-home-facts-375. "1.8 مليون" and "88 من 112" are flush right with their labels. "42.4%" and "36%" are flush left, so the four cards look inconsistent and the value is detached from its right-aligned label.
- Cause: `.home-fact` is a column flex container, so the `<bdi>` becomes a full-width block item. Its own `direction: ltr` makes `text-align: start` resolve to left. The key figures avoid this because `.home-figures__value` has `align-self: flex-start` (home.css:88), which follows the RTL parent.
- Fix: add `align-self: flex-start` to `.home-fact__value` (same as the key figures). Alternative: `text-align: end` is wrong in EN, so prefer `align-self`. Re-shoot AR 1440 and 375.

M5. Medium. Dashboard heading "12-Phase Programme Roadmap" renders as "PHASE PROGRAMME ROADMAP-12" on Arabic pages. The number and hyphen move to the wrong end, which is the same bidi fault the brief fixes.
- File: awsp-website/src/app/[locale]/dashboard/page.tsx:225 (English string `'12-Phase Programme Roadmap'` in an RTL context).
- Evidence: rtl-dashboard-1440, roadmap card title.
- Why the automated check missed it: it looks for symbol values, not a leading number with a hyphen.
- Fix: wrap the English string in `<bdi dir="ltr">` (or give the h3 `dir="ltr"` when the string is English), or resolve it in Brief 004 when the Dashboard locale is fixed. Product Owner to decide whether it is in scope here.

L13. Low. Dashboard text is English with RTL layout on Arabic pages: arrows in "→ All updates" and "→ View detailed roadmap" point right (toward the end), and the metric sub-lines such as "+2 this quarter ↑" are right-aligned English. Values and deltas themselves read correctly ("$51.9 M", "+$4.2M YTD", "28 %", "+12 vs last quarter"). Already recorded for Brief 004. Not a defect of this fix.

L14. Low (content, for the Product Owner). Home key figures say "20+" partners and donors; the Projects hero says "22+" donors; the Dashboard says 22 active donors. The labels differ, but readers may see a conflict. Locked or published text, so not changed here.

### What passed

| Item | Result | Evidence |
|---|---|---|
| ">$51M" and "20+" on Home (AR) | PASS | Correct order at 1440 and 375, flush right, aligned with labels |
| Key figures at 375 | PASS | Two-column grid, fifth card spans, no clipping. ">$51M" fits its card |
| "42.4%", "36%" symbol placement | PASS | "%" is on the right of the digits. The edge alignment fails (H1) |
| "1.8 مليون", "88 من 112" stay RTL | PASS | Read correctly, flush right |
| Featured project costs "$4.0M", "$3.9M", "$3.4M" | PASS | "$" first, "M" last, on the start side of the row with the year beside them, at 1440 and 375 |
| Projects hero ">$51M", "22+", "194", "8" | PASS | Correct order. Values share the right edge with their labels. At 375 the fourth figure wraps below, still right-aligned |
| Dashboard values and deltas (28 %, 22, $51.9 M, 194, "+2", "+$4.2M YTD", "+12") | PASS | Correct order and right-aligned with labels at 1440 and 375 |
| Dashboard legend | NOT SEEN | Code uses `LtrValue` (page.tsx:405, via `isLatinValue`). Needs a screenshot below the fold |
| No horizontal overflow | PASS | Measured 1440 to 360; no overflow visible in the 375 shots |
| 44 px targets | PASS | Measured |
| Logical CSS | PASS | `.ltr-value` uses `direction` and `unicode-bidi` only. No left or right added in LtrValue.tsx or globals.css:279 |
| No new hex | PASS | Fix adds none |
| Contrast | PASS | Colours unchanged. White on Blue 700 band and Blue 700 on Blue 50 as before |
| EN no visual regression | PASS (code only) | In an LTR parent, `dir="ltr"` and `direction: ltr` change nothing. `align-self: flex-start` on key figures is unchanged. In EN the Why invest values also start at the left. No EN screenshot was supplied; the Product Owner may want one EN shot of Why invest and Featured to confirm |

### Pass or fail per check (this round)
| Check | Result |
|---|---|
| AR and EN both work | FAIL (H1 on AR) |
| Logical CSS only | PASS |
| No overflow at 375 px | PASS (measured) |
| Tokens only, no new hex | PASS |
| WCAG 2.1 AA | PASS |
| Keyboard and targets | PASS (unchanged, 44 px measured) |
| Directional icons flip, alt text | PASS (not changed by this fix; L13 for Dashboard) |

### To re-pass
Fix H1 and re-shoot rtl-home-facts at 1440 and 375 in AR, plus one EN shot. Decide M5 (fix now or Brief 004). Capture the Dashboard legend.

### Files written
- /home/user/AWSP/docs/design/003-home-qa.md (this section appended)

---

## Re-check 2: RTL figures fix (2026-12-05)

Reviewer: ui-design-qa. Branch: brief-003-rtl-figures at commit 8476c3a. Scope: H1, M5 and the Dashboard legend from the previous re-check.

### Verdict: PASS (no critical, high or medium findings open). H1 and M5 are closed. The legend colon (L15, low) is acceptable to defer to Brief 004.

Method: code read (home.css:101, dashboard/page.tsx:225 and 405). Screenshots read: rtl-home-facts-ar-375, rtl-home-facts-ar-1440, rtl-home-facts-en-375, rtl-dashboard-heading, rtl-dashboard-legend. Not opened by eye: rtl-home-facts-en-1440 (judged from the EN 375 shot and the supplied measurement). The 0 px start-edge measurements are taken from the results supplied; the shots agree with them.

### Checks
| Item | Result | Evidence |
|---|---|---|
| H1: "42.4%" and "36%" start edge (AR) | CLOSED | home.css:101 now has `align-self: flex-start`. In AR 375 and AR 1440 all four values ("1.8 مليون", "42.4%", "88 من 112", "36%") sit flush right with their labels. "%" is on the right of the digits |
| EN no regression | PASS | EN 375: all four values flush left with their labels, same as before. Order "1.8 million", "42.4%", "88 of 112", "36%" is intact. No overflow or clipping |
| 375 layout | PASS | Two-column grid, no clipping in AR or EN |
| M5: roadmap heading | CLOSED | page.tsx:225 wraps the English string in `LtrValue`. The shot reads "12-PHASE PROGRAMME ROADMAP", in order |
| Dashboard legend | SEEN | "Under 20", "20-24", "25-29", "30+" and "Number of projects" read correctly. The size label reads ":SIZE BY" (see L15) |
| Logical CSS | PASS | `align-self: flex-start` is direction-aware. No left or right added |
| Tokens, no new hex | PASS | Only a layout property added. No colour change |
| Contrast, keyboard, targets, overflow | PASS | Unchanged by this fix; no overflow at 375 (measured) |

### Finding
L15. Low. Dashboard legend shows ":SIZE BY" with the colon at the wrong end on Arabic pages.
- File: awsp-website/src/app/[locale]/dashboard/page.tsx, legend block near line 403 (the "SIZE BY" label is English text in an RTL row, so the colon moves to the start).
- Judgement: acceptable to defer to Brief 004. The label is decorative-scale (uppercase small caption), the meaning is clear, and the whole Dashboard is English inside an RTL page, which Brief 004 resolves with a proper Arabic locale. Fixing only this label would leave the arrows and metric sub-lines (L13) in the same state, so a partial fix adds little. Condition: keep it recorded in CONTEXT.md for Brief 004 and make sure Brief 004 lists it as an acceptance check. If the Product Owner wants a quick fix first, wrapping the label in `LtrValue` is a one-line change.

### Pass or fail per check (this round)
| Check | Result |
|---|---|
| AR and EN both work | PASS |
| Logical CSS only | PASS |
| No overflow at 375 px | PASS (measured) |
| Tokens only, no new hex | PASS |
| WCAG 2.1 AA | PASS |
| Keyboard access | PASS (unchanged) |
| Directional icons flip, alt text | PASS (L13 for Dashboard stays with Brief 004) |

### Still open
M1, M3, L1 to L4, L6, L9, L13, L14, L15. None blocks this branch.

### Files written
- /home/user/AWSP/docs/design/003-home-qa.md (this section appended)

---

## Re-check 3: donor count (2026-12-05)

Reviewer: ui-design-qa. Branch: brief-003-rtl-figures, PR #37, commit 86aaf94. Scope: docs/briefs/003-home.md, "Donor count decision". Donors are now the calculated figure (35) with the label "Donors" / "المانحون" on Home key figures, the Projects hero KPI strip and the Dashboard KPI tile. The Home source line changed. The Dashboard donor tile has no change line.

### Verdict: PASS (no critical, high or medium findings; 3 low, 1 of them a content note for the Product Owner)

Method: code read (KeyFigures.tsx, ProjectsHero.tsx, DashboardView.tsx lines 176-220, home.css:31-32 and 76-89). Screenshots read by eye: donors-ar-home-375, donors-en-home-1440, donors-ar-projects-375, donors-en-dashboard-1440, donors-ar-dashboard-375. Not opened by eye: the other seven shots (AR Home 1440, EN Home 375, AR and EN Projects at the remaining widths, AR Dashboard 1440, EN Dashboard 375). Those are judged from the same code and from the measurements supplied (no horizontal overflow at 1440 or 375, no reversed symbol values, 0 px start-edge difference in Home cards).

### Screens checked
| Route | AR | EN | Widths |
|---|---|---|---|
| /ar and /en (Home, key figures band) | screenshot 375; 1440 by supplied measurement | screenshot 1440; 375 by code | 1440, 375 |
| /ar and /en/projects (hero KPI strip) | screenshot 375; 1440 by code | by code | 1440, 375 |
| /ar and /en/dashboard (KPI row) | screenshot 375 (page is English) | screenshot 1440; 375 by code | 1440, 375 |

### Checks
| Item | Result | Evidence |
|---|---|---|
| Labels match the decision (item 4) | PASS | KeyFigures.tsx:21 "Donors" / "المانحون"; ProjectsHero.tsx:60 "Donors" / "المانحون"; DashboardView.tsx:181 "Donors" / "المانحون". All three show 35, no "+" |
| Source line matches the decision (item 6) | PASS | KeyFigures.tsx:41-42 matches the approved EN and AR text exactly. Two lines at 375 in AR, inside the padding, start-aligned (right in AR). One line at 1440 EN |
| Source line contrast | PASS | home.css:31-32: 13 px `--surface` on `--blue-700`, about 5.4:1, above 4.5:1 |
| Home key figures, AR 375 | PASS | "35" and "المانحون" sit flush right in their card, same edge as "8" and "مديريات مشمولة". Fifth card ("12") spans full width. No clipping |
| Home key figures, EN 1440 | PASS | Five equal cards in one row. "35" and "Donors" flush left, same baseline as neighbours |
| Projects hero KPI strip, AR 375 | PASS | ">$51M", "8", "194" in one row, "35" wraps to a second row, flush right with its label. No overflow. Order of symbols correct |
| Projects hero KPI strip, labels | PASS | 12 px uppercase label in `--blue-100` on `--blue-700` (about 4.9:1, above 4.5:1). Value 32 px white on Blue 700 |
| Dashboard donor tile without delta (see L16) | PASS with note | EN 1440: tile is the same height as its neighbours (grid stretch). Value "35" lines up with the other three values. The note line "Bilateral · multilateral · INGO" sits where the delta row is on the others, so the tile ends with a gap of about one line at the bottom. It reads as a tile with one fewer row, not as a broken tile. At 375 the tiles stack, so the missing row only makes this card slightly shorter |
| Dashboard tile logic | PASS | DashboardView.tsx:202 skips the delta block when `deltaEn` is empty. The note row keeps its `marginTop: 6px`, so there is no collapsed or doubled gap. The Phase Completion tile (flat trend) still shows its delta, so the skip applies only to the donor tile |
| Dashboard AR page | PASS (known limit) | Renders in English with RTL alignment (`useState('en')`, Brief 004). "35" and "DONORS" are flush right. Not a defect of this change |
| Logical CSS only | PASS | No left or right added. `marginInlineStart` on the unit span is unchanged. `align-self: flex-start` still carries the Home values |
| Tokens, no new hex | PASS | Changed lines use `var(--blue-700)`, `var(--surface)`, `var(--blue-100)`, `var(--text-muted)` only |
| Overflow at 375 | PASS | Measured, none on Home, Projects or Dashboard. Screenshots agree |
| Keyboard, targets | PASS (unchanged) | Home figure cards remain links (min-height 44, focus ring from globals.css). The Donors card links to /dashboard as before |
| Directional icons, alt text | PASS | No icon or image changed |

### Findings

#### Critical / High / Medium
None.

#### Low

L16. Low. Dashboard donor tile is one row shorter inside its card.
- File: awsp-website/src/components/Dashboard/DashboardView.tsx:201-214.
- Issue: at 1440 the Donors tile has a blank band at the bottom where the other tiles have a note row after the delta row. It is a mild imbalance, visible only when the four tiles sit side by side.
- Judgement: acceptable. The label, value and note line up with the other tiles, and an empty delta row would only add a blank line. No fix needed. If the Product Owner wants it tidier, a sourced delta can be added later (the code already supports it), or the tile can be given the same bottom note row.

L17. Low (content, for the Product Owner). The Donors tile note "Bilateral · multilateral · INGO" (DashboardView.tsx:181) groups donors into types that the donor count does not use. The count is distinct names from the project data, with five local and government sources excluded. A reader may take the note as a breakdown of the 35. The note was not part of this decision, so it is not changed here.
- Suggested action: confirm the note is still wanted beside an exact calculated figure, or replace it in Brief 004 with a sourced line such as the counting rule.

L18. Low (carried, for Brief 004). Two Dashboard items near the donor tile still look wrong on Arabic pages. They were not touched by this change.
- In the AR 375 shot the Phase Completion note reads "of 12 phases done or active 3" (words in the wrong order, English text in an RTL row). Same family as L13.
- The Dashboard "Top Donors & Partners" list is typed in and contradicts the project data (already first on the Brief 004 CONTEXT.md notes, decision item 8).

### Earlier findings touched by this change
- L14 (conflicting donor figures "20+", "22+" and 22 across Home, Projects hero and Dashboard): CLOSED for the three figures. All three now show 35 from `donorCount()`. The typed "Top Donors & Partners" list remains a separate conflict (L18).
- M4 (source line): stays closed. The new wording still names both sources and no longer mentions donors as a published figure, which matches the decision.

### Pass or fail per check (this round)
| Check | Result |
|---|---|
| AR and EN both work | PASS |
| Logical CSS only | PASS |
| No overflow at 375 px | PASS (measured) |
| Tokens only, no new hex | PASS |
| WCAG 2.1 AA, white on Blue 700 rule | PASS |
| Keyboard access | PASS (unchanged) |
| Directional icons flip, alt text | PASS (no change) |
| Labels match the decision | PASS |

### Still open
M1, M3, L1 to L4, L6, L9, L13, L15, L16, L17, L18. None blocks this branch.

### Files written
- /home/user/AWSP/docs/design/003-home-qa.md (this section appended)
