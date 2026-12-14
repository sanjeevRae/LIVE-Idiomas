# FMI homepage — private design study clone

Local study clone only. Do not publish, deploy, push, or share publicly.
Images/video are loaded from the original FMI asset URLs at runtime; no asset files are stored in `public/`.

## Run
```bash
cd ~/workspace/fmi-clone
npm install
npm run build
npm run start   # http://localhost:3210
# or: npm run dev
```

## Captures
- `reference/` — Playwright captures of the live homepage (1920 + 390, full page, scroll sections, mega-menu, accordion, search, mobile menu) plus DOM/computed-style JSON.
- `verification/` — clone screenshots, rounds r1–r3. Final round r3 captured 2026-12-13T10:59:51Z against the production build.
- `scripts/` — capture and verification Playwright scripts. Chromium cannot use the VM egress proxy directly, so scripts fulfil external requests via Node fetch.

## Notes
- Homepage only. Nav/footer links point to the real FMI URLs.
- Actual live site differs from the earlier study summary: header is transparent over the hero (white on mega-menu hover), hero is a still image (the video is in Industry Applications), CTA is outline not orange, and the Innovation section has no photo collage. The clone follows the live site.
- Page height: desktop 4612px (reference 4612px), mobile 4610px (reference 4599px).

## All pages (2026-12-13, "copy all first")
- All 35 sitemap URLs cloned with matching routes, except /about/careers which redirects to the external careers subdomain (not cloned), same as live.
- Inventory: `reference/sitemap-inventory.md`. Captures: `reference/pages/` (desktop 1920 + mobile 390, screenshots + DOM/style JSON per page).
- Verification: `verification/all-pages/` (hero + full screenshots per route/view, `summary.md` with page-height diffs). Scripts: `scripts/capture-all.mjs`, `scripts/verify-all.mjs`.
- Internal links are local routes; careers/social/Arlington external. Contact form layout only, never submits.
