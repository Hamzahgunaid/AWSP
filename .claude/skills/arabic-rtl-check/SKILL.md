---
name: arabic-rtl-check
description: Checks a screen or component change for Arabic (RTL, default) and English (LTR) correctness. Use for every change that affects what users see.
---

# Arabic RTL check

Run these checks on each changed component and route. Report each as pass or fail with file:line.

1. Direction: the page renders with `dir="rtl" lang="ar"` for Arabic and `dir="ltr" lang="en"` for English.
2. Logical CSS only: no `margin-left/right`, `padding-left/right`, `left:`/`right:`, `text-align: left/right`, or Tailwind `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right` in new code. Use `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end` and the CSS logical properties.
3. Directional icons (arrows, chevrons) flip in RTL.
4. No hard-coded Arabic or English text in components. Text comes from the locale files through the translation function.
5. Locale wording unchanged unless the brief allows it. Both `ar` and `en` locale files have the same keys for any new key.
6. Numbers, dates and mixed Arabic/English strings read in the correct order.
7. Vazirmatn (`--font-ar`) applies to Arabic text. Public Sans (`--font-en`) applies to English text.
8. No horizontal overflow at 375 px in either language.

Report format:
1. Components and routes checked
2. Results per check (pass / fail, file:line)
3. Fixes needed (for the builder)
