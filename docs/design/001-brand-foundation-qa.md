# UI design QA: Brief 001 Brand foundation

Date: 2026-12-04. Reviewer: ui-design-qa. Method: code reading (BrandLockup, BrandMark, SiteHeader, SiteFooter, globals.css, LanguageToggle, HeroSection greps) and 2x screenshots in the session scratchpad. Contrast ratios are calculated from the token values. No code was changed by QA.

Initial verdict: FAIL (1 high). Re-check verdict (head 68b9f5d): PASS, with open items listed in the re-check section.

## Re-check (head 68b9f5d)

| Finding | Status | Evidence |
|---|---|---|
| H1 footer links reset to white 70% (3.5:1) | FIXED | SiteFooter.tsx:50-54: rest and mouse-leave use var(--blue-100) (4.8:1). |
| M1 footer hover --blue-300 (3.2:1) | FIXED | SiteFooter.tsx:53: hover is var(--surface) (5.4:1). |
| M3 focus ring invisible on blue-700 | FIXED (with notes) | globals.css:278-283: 2 px --blue-700 outline plus `box-shadow: 0 0 0 4px var(--surface)`. On blue areas the white halo shows as a band between the element and the outline (white on blue 5.4:1, above the 3:1 needed for UI components). On light areas the blue ring still shows. Notes below. |
| Menu button on desktop | OPEN, accepted | Coordinator states it is in the 000c baseline screenshot, so not introduced by this brief. I could not check git. Cause remains the inline `display` at SiteHeader.tsx:107 overriding `md:hidden`. Recorded as an open issue for a header brief. Medium. |
| rgba white borders and backgrounds | ACCEPTED | White tints, not palette colours. Reasonable under rule 6 as written (hex). Low, token-based color-mix is still preferred later. |
| Footer left/right (L1) | ACCEPTED | Symmetric, pre-existing. Low. |
| 375 px AR | PASS | Menu button at x 16 to 56 per the coordinator. The final001 mobile-ar-header shot shows the lockup (mark on the right, divider, AR name over AWSP), language toggle and menu button all inside the viewport. No unclipped overflow measured. |

Code-review visual fixes:
- District map (shots001/dash-map.png): bubbles are opaque. Labels: white on blue-700 bubbles (5.4:1), dark --text on the light blue-300 bubble (28), on the amber bubble (21) and on the pale blue-100 bubbles (12, 15, 19). All readable. PASS. Note: the screenshot shows the CARTO "API KEY REQUIRED" watermark on the tiles. That is an environment or tile-provider issue in the test run, not a design finding, but confirm the production tile URL.
- News category labels, partner role labels (--blue-700 and --amber-text) and active filter chips (--blue-700): code and token values consistent with the rules (--amber-text #7A5200 on white or amber-100 is above 4.5:1; blue-700 on white is 5.4:1). I did not view these screens, so this is a token-level check only.

Notes on the new focus rule (low, not blocking):
- N1. `border-radius: 4px` in the same rule turns round and pill elements (menu button, language toggle) square while focused. Pre-existing rule, but now more visible with the halo. Suggest `border-radius: inherit` or no radius override.
- N2. The `box-shadow` on every :focus-visible replaces any shadow on the focused element (for example elevated cards or buttons). Check cards with hover shadows if they take focus.
- N3. On blue areas the blue 2 px outline itself is invisible and the white band does the work. Acceptable for 2.4.7. A white outline-color via a blue-area selector would be cleaner.

Remaining open items (none block merge):
- Menu button shows on desktop (medium, header brief).
- Hero side padding at 375 px and phase tracker markers 6 px outside the viewport: not verified by me in either round. The coordinator reports no unclipped element past the viewport at 375 px AR. `overflow-x: hidden` on html and body can hide clipped content, so keep these on the later page briefs.
- rgba tints in HeroSection, KPIBand, AboutHero, footer (low).
- Badge.tsx hex colours, apparently pre-existing (low).
- Header behaviour below 375 px and between 768 and 1024 px not tested (low).

Re-check verdict: PASS. The high and the contrast and focus findings are resolved. Remaining items are medium or low and out of the brief's scope or accepted by the coordinator.

## 1. Screens checked (initial pass)
| Route | EN | AR | Views |
|---|---|---|---|
| /en, /ar (Home) | yes | yes | header over blue hero, header after scroll (light), full page, desktop 1440 and mobile 375 |
| Footer (all pages) | yes | yes | seen in the home full-page shots, code read |
| Other routes | not checked | not checked | Brief 001 changes only tokens and the logo. Header and footer are shared. |

Re-check added: district map (dash-map.png) and mobile AR header (final001). Limits: the 375 px full-page shots are downscaled in my viewer, so mobile body judgements come from code.

## 2. Findings (initial pass, status after re-check in the table above)

### High
H1. SiteFooter.tsx:54. Footer links reset to white at 70% on #136FA8 after hover (about 3.5:1 at 13.5 px, fails AA). Introduced by D2. Fix: reset to var(--blue-100). FIXED.

### Medium
M1. SiteFooter.tsx:53. Hover --blue-300 on blue-700 about 3.2:1. FIXED (hover is --surface).
M2. Hard-coded rgba() colours in SiteFooter, HeroSection, KPIBand, AboutHero. Fix: color-mix on tokens. ACCEPTED as white tints.
M3. globals.css focus outline --blue-700 invisible on blue-700 areas. FIXED with white halo.
M4. SiteHeader.tsx:107. Menu button shows on desktop: inline `display:'inline-flex'` overrides `md:hidden` (line 102). Confirmed in desktop shots. OPEN.

### Low
L1. SiteFooter.tsx:29 uses left and right. ACCEPTED.
L2. BrandLockup.tsx:48,58: secondary text 11 to 13 px. Passes contrast. Design call.
L3. SiteHeader.tsx:101-111: hamburger border white 35% on blue. Icon is clear. Note only.
L4. Below 375 px the mobile header is likely tight. Not tested.
L5. Shared/Badge.tsx:13-16 hex colours, apparently pre-existing.

## 3. Pass or fail per check

| Check | Result | Evidence |
|---|---|---|
| Lockup divider 1 px #C9E6F7 (white 55% on blue) | PASS | BrandLockup.tsx:39-43, --lockup-divider |
| Divider 70% of mark height | PASS | 36 px at 52, 28 px at 40 |
| Spacing 27% each side | PASS | 14 px at 52, 11 px at 40, same on both sides |
| EN mark left, AR mark right, not mirrored | PASS | DOM order follows RTL flow, screenshots confirm |
| Text order | PASS | EN "AWSP / Aden Water Sector Plan", AR "خطة قطاع المياه في عدن / AWSP" |
| Mark only below 40 px | PASS | `size < 40`; header uses 40, so the lockup shows on mobile. Confirm intended. |
| Alt text | PASS | BRAND_ALT "AWSP — Aden Water Sector Plan" |
| Arabic and English both work | PASS | header, footer, lockup in both locales |
| Logical CSS only | PASS with a low exception | SiteFooter.tsx:29 left and right, accepted |
| No horizontal overflow at 375 px | PASS | header fits in EN and AR; coordinator measurement clean; caveat on overflow-x hidden |
| Colours from tokens, no new hex | PASS | rgba white tints remain (accepted), Badge hex pre-existing |
| WCAG 2.1 AA contrast | PASS after re-check | footer fixed; map labels checked |
| No small white text on #1A8FD1 | PASS | white text sits on --blue-700 (5.4:1) |
| Directional icons flip in RTL, alt text | PASS (limited audit) | `.icon-dir` rule, globals.css |
| Keyboard focus visible | PASS after re-check | halo rule, notes N1 to N3 |

## Contrast table (calculated)
| Foreground on #136FA8 | Ratio | AA small text |
|---|---|---|
| White | 5.4:1 | pass |
| --blue-100 | 4.8:1 | pass |
| --amber-100 | about 4.9:1 | pass |
| --blue-300 (old footer hover) | 3.2:1 | fail, removed |
| White at 70% (old footer rest) | about 3.5:1 | fail, removed |
| --amber-500 (active underline, non-text) | about 3.0:1 | acceptable beside a text label |

## Visual changes outside the brief's scope
- Home hero, KPI band, ticker and CTA band are flat blue-700 with white text (D2, expected).
- Footer gradient line and active nav underline use amber (token swap).
- Nav still lists Dashboard, Knowledge and News. The Gate 2 menu is a later brief.

## 4. Files written
- /home/user/AWSP/docs/design/001-brand-foundation-qa.md
