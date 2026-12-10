# Stack and services

Services found in the repository on 2026-12-04 (Brief 000). Plans, costs and owners are recorded only when confirmed. "to confirm" means not yet known.

Project security level: **L2 Sensitive** (Taskforce member profiles).

## External services

| Service | Purpose | Plan | Monthly cost | Owner | Security level |
|---|---|---|---|---|---|
| Vercel | Hosting and deployment of the Next.js app (region fra1) | to confirm | to confirm | to confirm | L2 (hosts the site, CMS data and admin) |
| GitHub | Source code, pull requests, GitHub Actions CI | to confirm | to confirm | to confirm | L2 (holds code and CMS data) |
| GitHub Actions | CI on pull requests to main (`.github/workflows/ci.yml`) | to confirm | to confirm | to confirm | L2 |
| Google Fonts (via `next/font/google`) | Vazirmatn and Public Sans. Downloaded at build time and served by the site; no request to Google from visitors | Free public service | to confirm | to confirm | to confirm |
| npm registry | Package installs during build and CI | Free public registry | to confirm | to confirm | to confirm |
| CARTO basemaps (`basemaps.cartocdn.com`, light_all) | Base map tiles for the Projects and Dashboard maps and the Home map preview | to confirm | to confirm | to confirm | to confirm |
| Unsplash (`images.unsplash.com`) | Hot-linked photos in `news.json` (news pages; the Home page no longer shows them) | to confirm | to confirm | to confirm | to confirm |
| Email for `taskforce@awsp.gov.ye` | Receives messages from the contact page `mailto:` link | to confirm | to confirm | to confirm | to confirm |

## Libraries that matter for operations (no separate service account)

| Library | Purpose | Notes |
|---|---|---|
| Next.js 16.4.5, React 19.2.4 | App framework | App Router, TypeScript |
| Tailwind CSS v4 | Styling | Gate 2 brand tokens as CSS custom properties in `globals.css`, mapped with `@theme inline` |
| Leaflet 1.9.4, React-Leaflet | Maps | Dynamic import. CSS imported from the leaflet package (unpkg.com no longer used, Brief 000c) |
| Recharts | Charts | Installed, not used by any file |
| next-auth v4 | /admin login (credentials provider) | Uses `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` (scrypt hash, Node built-in crypto) |
| Service worker (`public/sw.js`) | PWA offline support | Hand-written. No next-pwa |

## Not in use on the current branch

| Service | Notes |
|---|---|
| Resend (email API) | Exists only on the unmerged branch `claude/upbeat-fermi-X9YvM`. Not part of the current site. |
| next-pwa | Not installed. The PWA is hand-written. |

## To confirm
- CARTO basemap usage terms and attribution for this site's traffic.
- Unsplash image licence and whether hot-linking stays for Stage 1.
- Vercel and GitHub plans, monthly costs and account owners.
- Who manages the `taskforce@awsp.gov.ye` mailbox.
