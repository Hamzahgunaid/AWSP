# Decision note: Gate 2 Design approved

- Date: 2026-12-03, revised 2026-12-04 (full page set approved 2026-12-04)
- Approved by: Product Owner (Hamzah ALGUNAID)
- Gate: Gate 2, Design
- Reference: Design canvas "AWSP Website Style" (page "Website v1.3") and "AWSP Style Options", in the AWSP claude.ai Project

## What was approved
- New visual identity for the AWSP website, not linked to any previous design.
- Logo: "Urban Drop". Water-blue drop holding five centred buildings on an amber water main, with one pale wave. Colour and reverse (white on blue) versions.
- Lockup (2026-12-04): mark, a thin vertical divider, then the name. Divider 1 px #C9E6F7, 70% of the mark height, spacing 27% of the mark height each side. Arabic: mark on the right, not mirrored.
- Palette: Water Blue 600 #1A8FD1 (primary, logo, large areas), Water Blue 700 #136FA8 (buttons, links, small text), 500 #3BA7E3, 300 #8FD0F2, 100 #E3F3FC, 50 #F2F9FD; Amber 500 #FFB703 and Amber 100 #FFF3D1 (accent); Sky #BDEBFF; Text #2E3A46; Muted #5B6670; Line #E3E8EC. Light backgrounds only. No dark brand colours.
- Typefaces (2026-12-04, Option A): Vazirmatn for Arabic, Public Sans for English, weights 400 to 700. Replaces Changa.
- Components and page pattern as shown on the Style guide and Global shell boards.

### Full page set (approved 2026-12-04)
All boards on the "Website v1.3" page, Arabic (default) and English:
- Home (desktop) and Home mobile.
- About the Plan: Framework, The 12 Phases, Governance & Taskforce, Stakeholders.
- Projects: List, Map, Analytics, Project detail, and Projects mobile (cards and filter panel).
- Knowledge & Media Centre: document library, news, events, press and media.
- Contact: enquiry form with error, success and failure states; Taskforce, MoWE and LWSCA cards; map.
- System states: no results, loading, map loading, single-language notice, empty lists, 404, server error.
- Shared components: Header, Footer, Lockup, Mark, Projects page top, About page top.

## Conditions
- White text on #1A8FD1 only at 24 px and above (or bold 19 px and above). Buttons and small text on blue use #136FA8.
- The previous design system (cream/navy/teal/sand tokens; Cairo, Noto Naskh Arabic, Source Serif 4, Source Sans 3) and the HTML prototype are superseded as the visual reference.
- Content on the boards (figures, phase statuses, names, document entries, news, events) is illustrative. The build uses the live site's current content.
- English project titles on the boards are draft translations for design only.

## Related decisions (Product Owner)
- 2026-12-03: Workflow follows the playbook. Branch, pull request, Technical Reviewer merges. The earlier direct-to-main rule is retired.
- 2026-12-03: Security level L2 Sensitive, because the site shows Taskforce member profiles.
- 2026-12-03: No MWE or LWSCA sign-off is needed for the new logo.
- 2026-12-04: Menu is Home · About the Plan · Projects · Knowledge & Media Centre · Contact. The Invest page and the Partner with Us button are turned off for now, to be switched on by a setting later.
- 2026-12-04: Programme name is "Aden Water Sector Plan" / خطة قطاع المياه في عدن, without "2030". Funding figures are presented under LWSCA, in coordination with MoWE.
- 2026-12-04: Dashboard merges into Projects (Analytics view). Knowledge Products merges with News & Events into the Knowledge & Media Centre. "Contact" replaces "Contact & Engage".
- 2026-12-04: Stage 1 (redesign) uses the content already on the live site, in its current JSON content files and admin panel. Content is reviewed, updated and added through the CMS in Stage 2, when content moves to a database. Phase statuses, the investment total and Taskforce names are adjusted then.
- 2026-12-04: Home shows "Why invest now" and "Priority areas" using content from the Diagnostic Study Vol. A and the AWSP Framework v1.0, each with its source line. The stakeholder directory and the press kit stay hidden until Stage 2.
- 2026-12-04: The open mobile fixes on the old design (former Phase 1) stop; the redesign replaces them. The PWA work (service worker, offline page, install banner) stays and takes the new logo and colours.
- 2026-12-04: Brief 000 (repository setup) runs before Brief 001. Decisions D1 to D4 from its inspection report are recorded in the brief.

## Open items carried forward
- Contact form: the live site uses a mailto link. Sending from the site needs an email service and spam protection (to compare with current prices and approve). Email field (proposed addition) and privacy note wording.
- 404 and server error text: proposed wording, awaiting approval.
- Baseline repository issues: 4 lint errors and high-level audit findings in production dependencies (next, next-auth, xlsx with no fix available, zod). Follow-up brief after Brief 000.
- Repository default branch is claude/awsp-programme-website-2bmXP; main is one merge behind. Vercel production branch to confirm.
- Stage 2: total investment ($78.4M reference file vs $51.9M live site), project count (194 vs 193), reference data cleanup, native Arabic review, database and hosting choice at L2.
