# Waleed Ahmad — Portfolio

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `data/` — all real content lives here as typed data, not hardcoded in components:
  - `site-config.ts` — name, tagline, contact details
  - `brands.ts` — brands worked with (logo strip)
  - `projects.ts` — the 6 case studies (challenge, role, results, etc.)
  - `experience.ts` — timeline entries
  - `services.ts`, `skills.ts`, `stats.ts`, `process.ts`
- `components/` — one file per section of the homepage
- `app/projects/[slug]/page.tsx` — case study template, reads from `data/projects.ts`
- `app/resume/page.tsx` — print-friendly resume ("Download CV" opens this and triggers the browser print dialog)
- `app/api/contact/route.ts` — contact form handler (validates + honeypot; email delivery not yet wired up, see below)

## Before going live — things that need real content

These were left as clearly-marked placeholders because the source material didn't include them:

1. **Portrait photo** — `components/Hero.tsx` and `components/About.tsx` have a placeholder box marked `TODO: replace with a real portrait`.
2. **Project screenshots/logos** — each case study page has a "Project Gallery" with 3 placeholder tiles, and cards use an abstract typographic cover (`components/ProjectCover.tsx`) instead of real screenshots.
3. **Contact info** — `data/site-config.ts` (`CONTACT` object) has placeholder email/LinkedIn/X links. Replace before publishing.
4. **Email delivery** — the contact form validates and logs submissions server-side but doesn't send an email yet. Wire up a provider (Resend, Postmark, SMTP) in `app/api/contact/route.ts` — there's a commented example for Resend already in that file.
5. **Location & domain** — `SITE.location` and `SITE.domain` in `data/site-config.ts`.
6. **Exact dates** for experience entries (`data/experience.ts`) — left off rather than guessed; add `period: "2022 — 2023"` per entry if you want them shown.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel — it will detect Next.js automatically, no config needed.
3. Once you have a production domain, update `SITE.domain` in `data/site-config.ts` so metadata/sitemap/OG tags are correct.
