# Brief 003: Home page

Status: Approved (Product Owner, 2026-12-05)

## Goal
Rebuild the Home page in Arabic and English to match the approved Gate 2 Home boards (desktop and mobile), using the live site's current content plus the two approved new sections.

## Background and decisions made
- Gate 2 approved the Home (AR, EN) and Home mobile boards on 2026-12-04. Decision note: docs/decisions/2026-12-03-gate2-design-approval.md. Spec: Strategy and Specification v1.3, section 4.2.
- Stage 1 uses the live site's current content. No figures are typed in or invented.
- "Why invest now" and "Priority areas" use content from the Diagnostic Study Vol. A and the AWSP Framework v1.0, each with its source line. The donor logo wall stays hidden until Stage 2 (Product Owner, 2026-12-04).
- Hero: no rights-cleared photo yet, so the right column shows the existing "At a glance" list as a card; primary button "Explore the Plan" to /about; the "Recent activity" panel is left out (Product Owner, 2026-12-05).
- Briefs 001 and 002 are merged: tokens, fonts, lockup, white header, light footer.
- Release: nothing goes live before Gate 4. Links to pages not yet rebuilt point to their current addresses.
- Security level: L2 Sensitive.

## Scope
In: the Home page sections, in this order. Approved text is given verbatim; use it exactly.

1. Hero on --blue-50, dark text.
   - Eyebrow: "Ministry of Water and Environment · LWSCA – Aden" / "وزارة المياه والبيئة · المؤسسة المحلية للمياه والصرف الصحي – عدن".
   - Title: "Aden Water Sector Plan" / "خطة قطاع المياه في عدن". Amber 500 rule under it.
   - Mission line (existing): "Transitioning Aden's water and sanitation sector from emergency response to a stable, resilient, and locally governed system." / "الانتقال من الاستجابة الإنسانية إلى نظام مياه وصرف صحي مستقر ومرن وتحت قيادة محلية في عدن."
   - Buttons: "Explore the Plan" / "استكشف الخطة" (primary, Blue 700, to /about) and "Download the Framework" / "تحميل الإطار" (secondary, to the Framework PDF).
   - Right column: the existing "At a glance" list as a white card.
   - Side padding on every width.
2. Key figures band on --blue-700, white text: the five live figures (projects, total investment, districts, donors and partners, planning phases) with their live labels. Links: projects → /projects; total investment and donors → /dashboard (until Brief 004); districts → /projects; phases → /about#phases. Source line: "Source: AWSP project database" / "المصدر: قاعدة بيانات مشاريع خطة قطاع المياه". No "last updated" date unless the data already holds one.
3. Why invest now (white):
   - Heading: "Why invest in Aden's water now" / "لماذا الاستثمار في مياه عدن الآن".
   - Lead: "Figures from the Diagnostic Study show the scale of the challenge and the room for impact." / "أرقام من الدراسة التشخيصية تبين حجم التحدي وفرصة الأثر."
   - Facts: "1.8 million" / "1.8 مليون": "Estimated population of Aden Governorate (2024)" / "تقدير عدد سكان محافظة عدن (2024)"; "42.4%": "Non-revenue water (2023)" / "فاقد مائي غير محقق للإيرادات (2023)"; "88 of 112" / "88 من 112": "LWSCA wells currently in operation" / "بئراً تعمل من آبار المؤسسة المحلية للمياه والصرف الصحي"; "36%": "LWSCA collection rate (2023)" / "نسبة التحصيل في المؤسسة المحلية للمياه والصرف الصحي (2023)".
   - Source: "Source: Diagnostic Study of the Water and Wastewater Systems of Aden City, Vol. A, April 2025." / "المصدر: الدراسة التشخيصية لأنظمة المياه والصرف الصحي في مدينة عدن، المجلد أ، أبريل 2025."
4. Plan progress on --blue-50:
   - Heading: "The AWSP Planning Journey" / "تقدّم الخطة". Lead: "12 sequenced phases from framework adoption to public endorsement, July 2025 to January 2029." / "12 مرحلة متسلسلة من اعتماد الإطار حتى الإطلاق العام، يوليو 2025 إلى يناير 2029." Link "View Full Roadmap →" / "عرض خارطة الطريق كاملة ←" to /about#phases.
   - Twelve compact phase nodes (number, short title, status), statuses from the live phase data: completed = Amber 500 node; in progress = Blue 600 node with "Current Phase" / "المرحلة الحالية" badge; planned = outlined node.
   - One card with the live summary: phases completed and the next milestone, as the live data states.
5. Priority areas (white):
   - Heading: "Priority areas" / "مجالات الأولوية". Lead: "The areas of work identified by the Diagnostic Study for Aden's water sector." / "مجالات العمل التي حددتها الدراسة التشخيصية لقطاع المياه في عدن." Link "Learn more about the Plan →" / "اقرأ المزيد عن الخطة ←" to /about.
   - Six cards (colour bar, title, line): "Governance and stakeholders" / "الحوكمة وأصحاب المصلحة": "Strengthen sector coordination under the leadership of the Ministry of Water and Environment." / "تعزيز التنسيق في قطاع المياه بقيادة وزارة المياه والبيئة."; "Water resources" / "الموارد المائية": "Develop a strategy for sustainable water management." / "وضع استراتيجية للإدارة المستدامة للمياه."; "Water supply" / "إمدادات المياه": "Strengthen monitoring and control systems and expand storage capacity." / "تعزيز أنظمة المراقبة والتحكم وتوسيع السعة التخزينية."; "Sanitation" / "الصرف الصحي": "Rehabilitate and expand the sewerage networks." / "إعادة تأهيل شبكات الصرف الصحي وتوسيعها."; "Energy" / "الطاقة": "Reduce reliance on the public power grid and build resilience." / "تقليل الاعتماد على شبكة الكهرباء العامة وتعزيز المرونة."; "Operations and maintenance" / "الصيانة والتشغيل": "Shift from emergency repairs to preventive maintenance." / "التحول من الصيانة الطارئة إلى الصيانة الوقائية."
   - Source: "Source: Diagnostic Study recommendations, Vol. A, April 2025." / "المصدر: توصيات الدراسة التشخيصية، المجلد أ، أبريل 2025."
6. Where we work on --blue-50: heading "Where we work" / "أين نعمل"; link "Explore projects on the map →" / "استكشف المشاريع على الخريطة ←" to /projects. Map preview from the existing map component and live data, and "Featured projects" / "مشاريع مميزة": the three highest-cost live projects (title, district, donor, cost, year), each linking to its detail page if one exists, otherwise to /projects.
7. Our Primary Partners (white): the three existing partner cards (MWE, LWSCA, Taskforce) with live text, logos and links, restyled to the board. No donor logo wall.
8. Latest from the Knowledge & Media Centre on --page: heading "Latest from the Knowledge & Media Centre" / "أحدث ما في مركز المعرفة والإعلام"; link "View all →" / "عرض كل المحتوى ←" to /news (until Brief 006). The three latest live news items as cards (category, title, date, "Read more →" / "اقرأ المزيد ←").
9. Call-to-action band on --blue-700: "Follow the progress of the Aden Water Sector Plan" / "تابع تقدّم خطة قطاع المياه في عدن"; "For enquiries, coordination and data requests, contact the AWSP Taskforce." / "للاستفسارات والتنسيق والحصول على البيانات، تواصل مع فريق عمل الخطة."; buttons "Contact Us" / "تواصل معنا" (to /contact) and "Download the Framework" / "تحميل الإطار".

Removed from Home: the news ticker, the scroll indicator, the "Explore the work" snapshot cards and the old news section.

Mobile (below 768 px), per the Home mobile board: one column; full-width buttons; key figures and facts in two columns; the phase tracker as a 12-segment progress bar plus the phases in progress; priority areas as rows with colour bars; one featured news card.

Carried over from Brief 002:
- English pages: language toggle accessible name "Switch to Arabic".
- Menu accessible names: header "Main navigation" / "التنقل الرئيسي"; footer "Footer navigation" / "روابط التذييل".
- Install banner on Arabic pages: Arabic name "خطة قطاع المياه في عدن" with lang="ar".

Out:
- Other pages (Briefs 004 to 008).
- New data fields, new figures, a "last updated" date not already in the data.
- The hero photo and donor logos (Stage 2).
- New npm dependencies.

## Acceptance criteria
1. Sections 1 to 9 appear in order in EN and AR, matching the boards' layout, colours and type, at 1440, 1024, 768, 375 and 360 px.
2. All approved text above appears verbatim; all other text and every figure come from the live site's current data. Diff of wording changes shown.
3. The four facts are checked against the Diagnostic Study Vol. A PDF in public/docs/ (page numbers in the report). Any mismatch is reported, not changed.
4. Phase statuses, the summary card and the key figures render from live data; nothing is typed in.
5. All links go to the targets listed; each returns 200 in both languages.
6. The removed elements are gone; no horizontal overflow at 360 and 375 px; the hero has side padding at every width.
7. Contrast and touch rules hold (white text only on Blue 700; controls at least 44 px); ui-design-qa PASS, including the Arabic RTL check.
8. The three carried-over accessibility items are done.
9. Build, lint, typecheck, audit and the allow-list check pass in CI; code-reviewer and security-reviewer PASS.
10. Branch brief-003-home, one pull request to main with the PR template, not merged. Screenshots: EN and AR at 1440 and 375 px, full page.

## Rules and constraints
- Security level: L2 Sensitive.
- Active packs: Content and Brand.
- Protected areas unchanged. If a data file must change, stop and report.
- Hard rules: no new dependencies; wording changes only as listed; no direct commits to main; the Technical Reviewer merges.

## Affected parts of the system
- Home page route and src/components/Home/*
- Map component (preview use only), shared Badge and card styles
- SiteHeader and LanguageToggle (accessible names only), InstallPromptBanner (Arabic name only)
- CONTEXT.md

## Gate status
- Gate 2 Design: done (Home and Home mobile boards, 2026-12-04).

## Open questions
- None blocking.

## Report back format
- Plan summary before building
- After completion: files changed, checks with results, each acceptance criterion with evidence, the fact check with page numbers, review findings, open issues, pull request link, screenshots as listed in AC 10
