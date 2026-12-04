# UI design QA: Brief 001 Brand foundation

Date: 2026-12-04. Reviewer: ui-design-qa. Method: code reading (BrandLockup, BrandMark, SiteHeader, SiteFooter, globals.css, LanguageToggle, HeroSection greps) and the 2x screenshots in the session scratchpad (shots001). Contrast ratios are calculated from the token values. No code was changed.

Overall result: FAIL (1 high finding, blocks merge at L2).

## 1. Screens checked
| Route | EN | AR | Views |
|---|---|---|---|
| /en, /ar (Home) | yes | yes | header over blue hero, header after scroll (light), full page, desktop 1440 and mobile 375 |
| Footer (all pages) | yes | yes | seen in the home full-page shots, code read |
| Other routes | not checked | not checked | Brief 001 changes only tokens and the logo. Header and footer are shared. |

Limits: the 375 px full-page AR and EN shots are downscaled to about 78 px wide in my viewer, so I judged the mobile body from code and the header crops only. I could not test widths below 375 px or the 768 to 1024 px range.

## 2. Findings

### High
H1. `awsp-website/src/components/Layout/SiteFooter.tsx:54`. Footer nav links fall to white at 70% on #136FA8 after any hover. Contrast is about 3.5:1 for 13.5 px text, below the 4.5:1 AA minimum. The resting colour is --blue-100 (4.8:1), so the link changes colour after the pointer leaves and stays low. Likely introduced by D2: on the old navy the same value passed. Also a hard-coded colour value (rule 6).
Fix: reset to `var(--blue-100)`.

### Medium
M1. `SiteFooter.tsx:53`. Hover colour --blue-300 (#8FD0F2) on #136FA8 is about 3.2:1 for 13.5 px text. Fails AA in the hover state.
Fix: hover to `var(--surface)` (5.4:1), or use underline instead of a colour change. Prefer a CSS :hover rule over JS handlers.

M2. `SiteFooter.tsx:38` and `Home/HeroSection.tsx:112,128,161,169,170,179`, `Home/KPIBand.tsx:61`, `About/AboutHero.tsx:65,81`. Hard-coded `rgba(...)` colours in components. Rule 6 targets hex values, but the intent is tokens. The codebase already uses `color-mix(in srgb, var(--surface) N%, transparent)` in the header.
Fix: replace with color-mix on tokens. Not caused by this brief for the Home and About files (they are outside its scope). Confirm which lines are new with the diff.

### Low
L1. `SiteFooter.tsx:29`. `left: 0, right: 0` in the footer top line. Physical properties. Symmetric, so no visual bug, but it breaks the logical-properties rule. Fix: `insetInline: 0`. The gradient (90deg) also runs the same way in RTL, so the amber end is on the right in both locales. Use `to inline-end`-style handling or accept it as decorative.

L2. `BrandLockup.tsx:48,58`. Secondary text is 11 to 13 px. Contrast passes (blue-100 on blue-700 4.8:1; text-muted on page about 5.6:1) but 11 px is small for a header. Design decision for the Product Owner.

L3. `SiteHeader.tsx:101-111`. Hamburger button border is white at 35% on blue (below 3:1). The icon is clear, so this is acceptable. Note only.

L4. Below 375 px (for example 320 px) the mobile lockup (about 195 px), language toggle (about 85 px) and menu button (40 px) need more than the 288 px of content width. Not tested; likely tight or overflowing. Outside the 375 px requirement.

L5. `Shared/Badge.tsx:13-16`. Hex colours (#E5E7EB, #059669, #DC2626, #2563EB). Pre-existing and outside this brief, as far as I can tell (not verified against git). White on #059669 is about 3.8:1; check the text size if the component is used.

### Pre-existing issues
- Menu button shows on desktop: CONFIRMED in desktop-en-header.png and desktop-ar-header.png. Cause: `SiteHeader.tsx:107` sets `display: 'inline-flex'` inline, which overrides the `md:hidden` class on line 102. Fix: move the display into class names (`inline-flex md:hidden`) and remove it from the inline style. Severity medium. I could not check git history, so "pre-existing" is based on the code being unrelated to the brief's logo and token work.
- Home hero has no side padding at 375 px: NOT CONFIRMED. The downscaled mobile shots are too small to judge. Needs a zoomed 375 px crop or a DOM measurement.
- Phase tracker markers 6 px outside the viewport: NOT CONFIRMED, same reason. No page-level overflow is consistent with `overflow-x: hidden` on html and body (globals.css:103-106), which would hide the clipping. Note that this rule can mask real overflow, so the "no overflow" measurement is weaker evidence than it looks.

## 3. Pass or fail per check

| Check | Result | Evidence |
|---|---|---|
| Lockup divider 1 px #C9E6F7 (white 55% on blue) | PASS | BrandLockup.tsx:39-43, token --lockup-divider #C9E6F7 |
| Divider 70% of mark height | PASS | `Math.round(size*0.7)`: 36 px at 52, 28 px at 40, 31 px at 44 |
| Spacing 27% each side | PASS | `gap = round(size*0.27)`: 14 px at 52, 11 px at 40, 12 px at 44. Same gap both sides. |
| EN mark left, AR mark right, not mirrored | PASS | DOM order mark, divider, text. Follows RTL flow. Screenshots confirm. No scaleX on the mark. |
| Text order | PASS | EN "AWSP / Aden Water Sector Plan". AR "خطة قطاع المياه في عدن / AWSP". |
| Mark only below 40 px | PASS (by code) | `size < 40`. Header uses 40, so the lockup shows on mobile. That matches "below 40", not "40 and above". Confirm that is intended. |
| Alt text | PASS | `BRAND_ALT` "AWSP — Aden Water Sector Plan" on the lockup (role img) with children hidden. Reverse and colour marks use the same name. |
| Arabic and English both work | PASS for header, footer and lockup | Both locales render with the right fonts and order. |
| Logical CSS only | FAIL (low) | SiteFooter.tsx:29 uses left and right. Header uses insetInlineStart and borderInlineStart. |
| No horizontal overflow at 375 px | PASS with a caveat | Measured clean by the caller. Header fits in both locales (16 px side padding, about 10 px between lockup and toggle). `overflow-x: hidden` can mask overflow. Hero and tracker issues unverified. |
| Colours from tokens, no new hex | PASS for hex in files read; FAIL (medium) on rgba | globals.css and the three layout files use tokens. See M2 and L5. |
| globals.css tokens | PASS | All brief tokens present with exact values and mapped in `@theme inline`. Legacy aliases carry no old hex. |
| WCAG 2.1 AA contrast | FAIL | H1 and M1 in the footer. |
| No small white text on #1A8FD1 | PASS | White text sits on --blue-700 (5.4:1). No white text on --blue-600 in the files read. |
| Directional icons flip in RTL | PASS (limited) | `.icon-dir` rule exists (globals.css:273). Home shows arrows in buttons. I did not audit every icon. |
| Keyboard access | PARTIAL | `:focus-visible` outline 2px --blue-700 (globals.css:275). On blue-700 backgrounds (header over hero, footer, hero) this outline is invisible (same colour). Medium, see below. |

M3 (keyboard focus). `globals.css:275-278`. Focus outline is --blue-700 on a --blue-700 header, hero and footer, so keyboard focus is invisible there (WCAG 2.4.7, 1.4.11). Fix: add a rule for blue areas, for example `.page-hero :focus-visible, footer :focus-visible, header :focus-visible` with `outline-color: var(--surface)` (or use the header state to pick the colour). Introduced by D2, since the old navy areas used a teal outline.

## Contrast table (calculated)
| Foreground on #136FA8 | Ratio | AA small text |
|---|---|---|
| White #FFFFFF | 5.4:1 | pass |
| --blue-100 #E3F3FC | 4.8:1 | pass |
| --amber-100 #FFF3D1 (hero eyebrow, toggle active) | about 4.9:1 | pass |
| --blue-300 #8FD0F2 (footer hover) | 3.2:1 | fail |
| White at 70% (footer after hover) | about 3.5:1 | fail |
| --amber-500 #FFB703 (active underline, non-text) | about 3.0:1 | borderline, acceptable for a decorative line next to a text label |

Header background is blue-700 at 88% over the hero, so values shift slightly. The shift is small and the pass results hold.

## Visual changes outside the brief's scope
- Home hero, KPI band, ticker and CTA band now render as flat blue-700 with white text. This is D2 (interim), expected.
- Footer top gradient line and active nav underline now use amber. Part of the token swap, no layout change. Acceptable.
- No layout changes found in the header or footer beyond the lockup. Nav items still include Dashboard, Knowledge and News: the Gate 2 menu (Home, About the Plan, Projects, Knowledge & Media Centre, Contact) is a later brief, not this one.
- Footer shows a 44 px lockup, whereas the header uses 52 px (desktop) and 40 px (mobile). Fine.

## 4. Files written
- /home/user/AWSP/docs/design/001-brand-foundation-qa.md
