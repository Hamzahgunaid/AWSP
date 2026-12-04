# UI design QA: Brief 002, Global shell and navigation

Date: 2026-12-04
Reviewer: ui-design-qa
Scope: brief scope items 1, 2, 5, 7 and acceptance criteria 1, 2, 4, 5, 7, 8.
Method: code read (SiteHeader, LanguageToggle, SiteFooter, navigation.ts, features.ts, Brief 002 CSS blocks) plus the supplied production-build screenshots and Playwright measurements. No code was changed. Contrast ratios below are computed from the token values.

## Verdict: PASS with conditions

No critical findings. One high finding applies only when `investEnabled` is switched on (F1). It does not block the merge with the setting off, but it must be fixed or accepted by the Product Owner before the setting is turned on. Three medium findings need a decision or a follow-up.

## 1. Screens checked

| Screen | Route | AR | EN | Source |
|---|---|---|---|---|
| Header, desktop 1440 (About, active "About the Plan") | /ar/about, /en/about | yes | yes | screenshots, setting off and on |
| Header, tablet 1024 and 768 (Knowledge) | /ar/knowledge, /en/knowledge | yes | yes | screenshots, off and on |
| Header and menu open, 375 and 360 | /ar/about, /en/about | yes | yes | screenshots, off and on |
| Footer, desktop 1440 | /ar/about, /en/about | yes | yes | screenshots |
| Footer, 375 | /ar/about, /en/about | yes | yes | screenshots |
| Overflow at 360 and 375 (Home, About, Projects, Knowledge, Contact) | all five | yes | yes | Playwright facts supplied (not re-run) |

Not seen: keyboard focus on panel links and desktop nav links (no screenshot). Hover states. Menu open on tablet (hidden by design).

## 2. Findings

### F1. High (only with investEnabled on): Partner with Us is unreachable from 768 to 1023 px
- Files: `awsp-website/src/app/globals.css:441` (panel hidden from 768 px), `:454-457` (header CTA shown from 1024 px only); `awsp-website/src/components/Layout/SiteHeader.tsx:93-101, 141-152`.
- Issue: below 768 px the CTA is in the mobile panel. From 1024 px it is in the header. Between 768 and 1023 px the panel is hidden and the header CTA is `display: none`, so the button does not exist at all. Acceptance criterion 4 says it appears at the end of the header and in the mobile panel. Confirmed in `on/tablet768-*` (no button). Invest itself is still in the menu, so this is a gap, not a dead end.
- Fix: show a compact CTA in the header from 768 px (reduce nav padding or drop the lockup subtitle to make room), or keep the menu button up to 1023 px. The second option conflicts with scope item 1 ("no menu button at 768 px and above"), so it needs a Product Owner decision.

### F2. Medium: menu labels wrap to two or three lines at 768 to about 960 px
- Files: `globals.css:352-362` (`text-wrap: balance`), `:444-451` (13 to 14 px, 6 to 8 px padding).
- Issue: confirmed in `off/tablet768-ar-header.png` (three labels wrap to two lines) and `on/tablet768-en-header.png` ("About the Plan" wraps to three lines, "Knowledge & Media Centre" to two). The Gate 2 board shows one row. Text is also reduced to 13 px. Nothing overflows, but the result looks broken and the active underline sits under a stacked label. At 1024 px the English labels still wrap to two lines with the setting on.
- Fix: at 768 to 1023 px use the compact lockup (mark plus name only) or a smaller lockup, and let the nav take the freed width. Or raise the menu-button breakpoint (needs Product Owner approval, see F1). Re-shoot 768, 900 and 1024 px in both states.

### F3. Medium: accessible names are in English on Arabic pages, without a language attribute
- Files: `SiteHeader.tsx:108` (`aria-label` "Open menu" / "Close menu" in both languages); `LanguageToggle.tsx:26` ("Switch to English" on the Arabic page, Arabic text on the English page, no `lang`); `BrandLockup.tsx:32` and `BrandMark.tsx:5` (`BRAND_ALT` is English only, no `lang`).
- Issue: on /ar a screen reader reads "Open menu" with an Arabic voice, or the lockup name in English. WCAG 3.1.2 (Language of Parts, AA) and the project rule on descriptive alt text. The menu button label has no Arabic version at all.
- Fix: add `lang="en"` / `lang="ar"` to the toggle label target, or give the toggle a visible-language child with `lang`. For the menu button, the Product Owner must supply Arabic wording (for example for "Open menu" / "Close menu"). Do not invent it. Out of the label-only wording allowance of Brief 002, so it needs explicit approval.

### F4. Medium: no skip link, no evidence of a labelled main landmark
- Files: whole shell. Grep for skip links in `awsp-website/src` returns nothing.
- Issue: WCAG 2.4.1 Bypass Blocks (level A). A keyboard user tabs through the lockup, five links, the toggle and the button on every page. A fixed 64 to 82 px header makes this worse. Pre-existing gap, but the shell is the right place to fix it.
- Fix: add a visually hidden "skip to content" link that becomes visible on focus, pointing at the page `<main>`. It needs approved wording in both languages.

### F5. Medium (unverified): focus ring may be clipped on the mobile panel links
- Files: `globals.css:278-285` (outline offset 2 px plus 4 px halo), `:412-419` (panel `overflow-y: auto`, links full width), `:421-427`.
- Issue: the panel links touch both viewport edges. A scrolling container clips the outline and halo on the inline sides, so the ring would show only top and bottom. There is no keyboard-focus screenshot of a panel row (the supplied menu-open shots were opened by pointer, so no ring shows). The focus ring on the menu button is correct: rounded, 2 px Blue 700, visible in `off/mobile375-ar-footer.png`.
- Fix: for panel links use `outline-offset: -2px` (inset ring), or add inline padding to the panel. Provide a keyboard screenshot (Tab, Enter on the button, first link focused) in EN and AR. Check the desktop nav links the same way: the ring is full height and overlaps the amber underline and the header border.

### F6. Low: the language toggle is a button, not a link
- File: `LanguageToggle.tsx:23-32`.
- Issue: it uses `router.push`, so no middle-click, no copy link, and no `hreflang`. Behaviour is correct (keeps path, query and hash). The footer language link is a real link. Also the pair reads "AR | EN" in English and "EN | AR" in Arabic (RTL flip). This is acceptable mirroring, but it differs from the brief's wording "AR | EN toggle".
- Fix: optional. Render a link with the computed href, updated on query change. Confirm the visual order with the Product Owner.

### F7. Low: the amber underline is below 3:1 against white
- Files: `globals.css:366-369`, `:429-433`.
- Issue: Amber 500 on white is about 1.7:1 (non-text contrast, WCAG 1.4.11). The active state is also carried by Blue 700 text (5.4:1), semibold weight and `aria-current`, so the state is not conveyed by the amber alone. Advisory only. The amber is a Gate 2 decision.
- Fix: none needed. Keep the weight change and `aria-current`.

### F8. Low: two unlabelled `<nav>` landmarks in the header, and no scroll offset for anchors
- Files: `SiteHeader.tsx:69, 121`; `globals.css` (no `scroll-padding-top`).
- Issue: only one nav is exposed at a time (the other is `display: none` or `hidden`), so there is no duplicate. They have no accessible name, while the footer nav is named. When the setting is on, `/invest#briefing` will land under the fixed header, because there is no `scroll-padding-top: var(--header-h)`.
- Fix: add a name to the header navs (needs approved wording) and `html { scroll-padding-top: var(--header-h); }`.

### F9. Low: `overflow-x: hidden` on html and body can hide overflow
- File: `globals.css:106-109` (pre-existing).
- Issue: if the Playwright check used `scrollWidth` of the document, it can report no overflow when an element is clipped. Header contents were reported inside the 16 px margins at 360 px, which is the reliable measure. Screenshots at 360 and 375 show no clipping.
- Fix: for later page briefs, also check element bounding boxes against the viewport.

## 3. Pass or fail per check

| Check | Result | Notes |
|---|---|---|
| Arabic and English both work | PASS | Menu, footer and toggle correct in both. Lockup mark on the right in AR, not mirrored. See F3 for screen-reader language. |
| Logical CSS only | PASS | Brief 002 CSS uses `inset-inline`, `border-inline-start`, `inset-inline-start/end`. No left/right in the reviewed blocks or components. |
| RTL mirroring | PASS | Header order, panel active strip (on the right in AR), footer columns, email `dir="ltr"`, bottom row all mirror correctly. |
| No horizontal overflow at 360 and 375 px | PASS | Measured on the five pages in both languages. Screenshots agree. See F9. |
| Colours from tokens, no new hex | PASS | No hex in the Brief 002 blocks or components. Only `var(--…)` and `color-mix` of tokens. |
| WCAG 2.1 AA contrast | PASS | Blue 700 on white 5.4:1, on Blue 50 5.1:1. Text #2E3A46 well above 4.5:1. Muted #5B6670 on white and on Blue 50 about 5.3 to 5.9:1. Partner button white on Blue 700 5.4:1 at 14 px semibold. |
| No white text under 24 px on #1A8FD1 | PASS | The shell has no white-on-Blue-600 text. The only white text is on Blue 700. |
| Blue 700 for buttons and small text | PASS | CTA, menu button icon, active item, footer links, toggle state. |
| Touch targets at least 44 px | PASS | Menu button 44 x 44, toggle min 44, CTA min 44, panel rows 48, footer links min 44. Desktop nav links are 82 px tall. |
| Focus ring visibility and shape | PASS with conditions | Rounded on pills and buttons, 2 px Blue 700 with white halo (about 5.4:1 against white). Not confirmed on panel links and desktop nav links (F5). |
| Keyboard access | PASS | Per measured facts: Enter, Space, click, Escape, focus in and back, close on navigation, `aria-expanded`, `aria-controls`. Missing skip link (F4). |
| Directional icons flip in RTL | PASS (n/a) | The shell has only symmetric icons (menu, close). The footer has no arrows. |
| Images have descriptive alt text | PASS with note | Lockup is `role="img"` with an `aria-label`. English only (F3). |
| Layout at 375 and 360 | PASS | Single row header, panel full width, footer one column. |
| Layout at 768 to 1023 | FAIL (medium) | Label wrapping (F2). Partner button missing when the setting is on (F1). |

## Acceptance criteria summary

| AC | Result |
|---|---|
| 1 Desktop header EN and AR | PASS at 1100 px and above. Wrapping from 768 to about 960 px (F2). |
| 2 Mobile header and panel, 375 and 360 | PASS. Focus-ring clipping on panel links is unverified (F5). |
| 4 Setting off and on | PASS with setting off (no Invest, no button). With setting on, Invest shows in EN and AR, and the button shows at 1024 px and above and in the panel, but not from 768 to 1023 px (F1). |
| 5 Footer | PASS. Blue 50, Text, Blue 700 links, one column at 375, four columns from 1100 px, two from 768 px. |
| 7 Contrast and touch rules | PASS |
| 8 No overflow at 360 and 375 | PASS |

## Open items for the Product Owner
- F1 and F2: choose between a compact header layout at 768 to 1023 px and a later menu-button breakpoint. The brief currently says no menu button at 768 px and above.
- F3 and F4: approved Arabic and English wording for "Open menu", "Close menu", the skip link and nav names.

## 4. Files written
- /home/user/AWSP/docs/design/002-global-shell-qa.md

## Re-check (2026-12-05)

Reviewer: ui-design-qa
Scope: Product Owner decisions D4, D5, D7 and the footer language link (commit 2eb991c). Findings F2, F3 and F4.
Method: code read of `[locale]/layout.tsx`, `globals.css` (.skip-link, lockup query at 1024 px), `SiteHeader.tsx`, `LanguageToggle.tsx`, `SiteFooter.tsx`, plus the new screenshots `final/header768-en.png` and `final/desktop-ar-skiplink.png`. The Playwright figures (tab order, accessible names, 40 and 52 px lockup, overflow, console) are the ones supplied with the request. I did not re-run them. I did not open `header768-ar`, `header1024-*` or `desktop-en-skiplink`.

### Result: PASS

F3 and F4 are resolved. F2 is resolved, with one low residual. F1, F5 to F9 are outside this re-check and keep their earlier status.

### Status of the three findings

| Finding | Status | Evidence |
|---|---|---|
| F4 Skip link | Resolved | `layout.tsx:55-57`: first element in `<body>`, `href="#main-content"`, text "الانتقال إلى المحتوى الرئيسي" / "Skip to main content" (D5 wording). `<main id="main-content" tabIndex={-1}>` at `:59`, so focus lands on it. `globals.css:398-408`: hidden by `translateY(-200%)`, shown on `:focus` and `:focus-visible`, `inset-inline-start` (logical), 44 px min height, Blue 700 background, token colours only, 15 px semibold. White on Blue 700 is 5.4:1, which passes at this size. `main:focus { outline: none }` is acceptable because `main` is a programmatic target, not a control. Screenshot `desktop-ar-skiplink.png` shows the link fully visible with a visible focus ring, at the inline start (right) in Arabic. |
| F3 Accessible names and `lang` | Resolved | Menu button: `SiteHeader.tsx:113` gives "فتح القائمة" / "إغلاق القائمة" on Arabic pages (D4 wording). Toggle: `LanguageToggle.tsx:31-32` gives "التبديل إلى الإنجليزية" with `lang="ar"` on Arabic pages, and the visible EN label has `lang="en"`. Footer link: `SiteFooter.tsx:97` sets `lang={otherLang.lang}`. Lockup names match the page language per the measured facts, so no extra `lang` is needed. |
| F2 Label wrapping at 768 to 1023 px | Resolved, low residual | `header768-en.png`: the compact lockup now leaves room. "About the Plan" and "Knowledge & Media Centre" wrap to two lines (previously three and two). The row is aligned, the active amber underline sits under the stacked label, nothing overflows. Per the measured facts the labels are one line from 900 px, and in Arabic at 768 px. Residual (low): English wraps at 768 to about 899 px. This is a readability point, not a defect, and it is not blocking. |

### New observations (all low, none blocking)
- L1. The English-page toggle name is the existing Arabic string "التبديل إلى العربية" with `lang="ar"`. This is correct for screen readers. D4 says "On English pages the toggle name stays English", which can be read as "keep what is there" or as "use English wording". The Product Owner should confirm which was meant. I did not invent wording.
- L2. When the skip link is focused it overlaps the start of the lockup (`desktop-ar-skiplink.png`, `top: 8px`). This is normal skip link behaviour. It disappears on blur. No action.
- L3. Still outstanding from the first report and not part of this commit: F5 keyboard focus on panel links, F8 `scroll-padding-top` and unnamed header navs. F8 is now more relevant because the skip link and any `#` anchor land under the fixed header. `main` has no scroll offset issue for the skip link itself, since `main` starts below the header padding.

### Checks after the commit

| Check | Result | Notes |
|---|---|---|
| Arabic and English both work | PASS | Skip link, menu label, toggle and footer link all localised. |
| Logical CSS only | PASS | `.skip-link` uses `inset-inline-start`. No left or right. |
| No horizontal overflow at 375 px | PASS | Supplied: none at 360 and 375 on five pages in both languages, 0 console errors. |
| Colours from tokens, no new hex | PASS | `.skip-link` uses `var(--blue-700)`, `var(--surface)`, `var(--radius-sm)`. No hex. |
| WCAG 2.1 AA contrast | PASS | Skip link white on Blue 700, 5.4:1. |
| White on #1A8FD1 only at 24 px or larger | PASS | None added. |
| Keyboard access | PASS | Skip link is the first Tab stop, Enter moves focus to `main#main-content` (supplied). WCAG 2.4.1 now met. |
| Directional icons flip in RTL | PASS (n/a) | No new icons. |
| Alt text and language of parts | PASS | WCAG 3.1.2 now met for the shell. |

Brief 002 acceptance criteria are unchanged except for the points above. F1 stays an open item for the Invest brief (D6, option A).

### Files written
- /home/user/AWSP/docs/design/002-global-shell-qa.md
