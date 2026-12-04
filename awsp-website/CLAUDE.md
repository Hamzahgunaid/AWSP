# CLAUDE.md — AWSP Programme Website

## Project Identity
- Name: AWSP Programme Website (Aden Water Sector Plan)
- Client: Ministry of Water and Environment (MWE) / LWSCA – Aden, Yemen
- Framework: Next.js 16, TypeScript, Tailwind CSS
- Deployment: Vercel

## Architecture Rules
- App Router (Next.js 16) — use /src/app directory structure
- All pages use server components by default
- Client components marked with "use client" only when needed
  (interactivity, hooks, browser APIs)
- No pages router — App Router only

## Bilingual RTL/LTR
- Default language: Arabic (RTL). HTML dir="rtl" lang="ar"
- English toggle: LTR. HTML dir="ltr" lang="en"
- Use CSS logical properties throughout:
  - margin-inline-start / margin-inline-end (NOT margin-left / margin-right)
  - padding-inline-start / padding-inline-end
  - text-align: start (NOT text-align: left)
  - inset-inline-start (NOT left:)
- Directional icons (arrows, chevrons): apply [dir="rtl"] .icon-dir { transform: scaleX(-1) }
- i18n via next-i18next. Translation files:
  - /public/locales/en/common.json
  - /public/locales/ar/common.json

## Design Tokens (CSS Custom Properties)
Brand tokens are defined in `src/app/globals.css` (`:root`) and mapped into the
Tailwind v4 theme there (`@theme inline`). They follow the Gate 2 design approval:
`docs/decisions/2026-12-03-gate2-design-approval.md` (repository root).
Use the brand tokens (`--blue-*`, `--amber-*`, `--sky`, `--text`, `--text-muted`,
`--line`, `--surface`, `--page`, `--radius-*`). The legacy names in `globals.css`
are aliases for screens not yet restyled; do not use them in new code.

## Typography
Vazirmatn (Arabic) and Public Sans (English), weights 400 to 700, loaded with
`next/font/google` in `src/app/fonts.ts` and exposed as `--font-ar` and `--font-en`
(Gate 2 design approval, Brief 001).

## Colour Usage Rules
Gate 2 design approval (`docs/decisions/2026-12-03-gate2-design-approval.md`):
- Light backgrounds only (`--surface`, `--page`, `--blue-50`, `--blue-100`). No dark brand colours.
- Water Blue 600 (`--blue-600`, #1A8FD1): primary colour for the logo and large areas.
- Water Blue 700 (`--blue-700`, #136FA8): buttons, links, active states and small text on blue.
- Contrast: white text on Blue 600 only at 24 px and above (or bold 19 px and above). Below that, use Blue 700.
- Amber (`--amber-500`, `--amber-100`): accent colours, such as the active menu underline.
- Body text `--text`, secondary text `--text-muted`, borders `--line`.
- Colours come from the tokens in `src/app/globals.css`. No new hard-coded colour values in components.
- Never use directional CSS (left/right) — always logical properties

## Component Rules
- All components in /src/components/[Category]/ComponentName.tsx
- Every component accepts locale: 'ar' | 'en' prop
- Use clsx + tailwind-merge for conditional classes
- No inline styles except for dynamic values (e.g. chart colours)
- Images: always use next/image with explicit width and height

## Data Files (JSON seeds — in /src/data/)
  - projects.json — 193 project records
  - phases.json — 12 AWSP phases
  - taskforce.json — Taskforce member profiles (initially empty array)
  - stakeholders.json — stakeholder directory
  - news.json — news and events (initially empty array)
  - documents.json — knowledge products (initially empty array)
  - partners.json — 3 primary partner cards (MWE, LWSCA, Taskforce)

## File Naming
- Components: PascalCase (SiteHeader.tsx)
- Pages: lowercase with hyphens (about/page.tsx)
- Utilities: camelCase (formatCurrency.ts)
- Data files: camelCase (projects.json)

## Vercel Deployment
- vercel.json config at project root
- Environment variables: NEXTAUTH_SECRET, NEXTAUTH_URL
- No build-time secrets in code

## Key Constraints
- No localStorage or sessionStorage in components
- No hardcoded Arabic or English text in components —
  always use t('key') from useTranslation
- No directional CSS properties (left, right, margin-left etc.)
- All images must have descriptive alt text
- WCAG 2.1 AA colour contrast minimum

## Git Workflow
Follow the root `CLAUDE.md` (repository root). Its hard rules and workflow apply here and take precedence over this file.
