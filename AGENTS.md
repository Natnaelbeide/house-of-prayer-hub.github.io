# House of Prayer Church DMV — Project Rules

## Content
- New fasting announcement details are read from the popup list on the Announcements page to prevent date and contact information drift.
- One-off conference details also come from the shared upcoming program list; media is optional so announcements never reuse an unrelated event video.
- Never invent Ge'ez / Tigrinya wording. Use only lines the user supplies, character-for-character; the approved set lives in `mem://reference/geez-wording`. Why: the user reviews and corrects Ge'ez themselves and has already corrected AI-drafted lines.
- Keep announcement content in sync in both `src/data/upcomingPrograms.ts` (popup) and `src/pages/Announcements.tsx` (page), and bump `POPUP_VERSION` when an event's details change so returning visitors see it once more. Why: the popup and the page are separate lists and drift otherwise.
- Bible lessons are dated `Sunday, [Month] [Day], [Year]` and listed newest first.

## Stack
- The web app runs on TanStack Start (file routes in `src/routes/`, site-wide head tags in `src/routes/__root.tsx`, per-page SEO through `seoHead()` from `src/lib/seo.ts` in each route's `head()`). Why: the owner approved the upgrade so a phone app can be added in this project.
- Page components stay in `src/pages/` and navigate through `@/lib/router-compat`; route files only wire a page to its URL and head tags.
- Styles live in `src/styles.css` (Tailwind v4, oklch tokens); web fonts load from a `<link>` in `__root.tsx`, never a CSS `@import`.

## Backend
- Refer to the backend as Lovable Cloud / database / auth / functions / storage in anything the user reads.

## Print & marketing artifacts
- A visual artifact gets a written design philosophy document first, then the artifact, then QA: convert every page to an image and inspect each one before delivery. Why: layout defects (clipped text, gaps, broken glyphs) only show up visually.
