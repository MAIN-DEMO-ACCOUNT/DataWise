# DataWise

**Know Your Data. Make It Last.**

DataWise is a fast, mobile-first web app that helps people estimate how much
mobile data their daily activities use, and how long a data bundle will
last. Built with Next.js 14 (App Router), TypeScript and Tailwind CSS. No
login, no database, no tracking beyond what Google AdSense adds once it's
connected.

---

## Quick start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. The calculator runs entirely in the browser —
there's no backend or database to set up.

```bash
npm run build   # production build
npm run start   # run the production build locally
```

---

## Project structure

```
src/
  app/                    Routes (Next.js App Router)
    page.tsx              Homepage (hero + calculator + reference sections)
    data-usage-calculator/  Dedicated calculator page
    data-usage/            "How much data do popular apps use?" index
    how-it-works/
    faq/
    about/  contact/  privacy-policy/  terms-of-use/
    nigeria/                Nigeria country landing page
    guide/usage/[slug]/     Implementation for /how-much-data-does-*-use
    guide/bundle/[amount]/  Implementation for /how-long-does-*gb-data-last
    sitemap.ts  robots.ts   Auto-generated from the data files below
  components/             UI building blocks (calculator, header, footer, ...)
  data/                   ⭐ Central config — see "Where the numbers live" below
  lib/                    Calculation engine, SEO helpers, utilities
  types/                  Shared TypeScript types
```

### Why some SEO URLs live under `/guide/...`

The brief calls for clean URLs like `/how-much-data-does-youtube-use`. The
Next.js App Router requires a route folder to be *exactly* `[param]` — it
can't mix literal text and a param in one folder name (e.g.
`how-much-data-does-[slug]-use` isn't a valid dynamic segment). So the actual
page code lives at `src/app/guide/usage/[slug]/page.tsx`, and
`next.config.mjs` rewrites the pretty public URL to it:

```js
{ source: "/how-much-data-does-:slug-use", destination: "/guide/usage/:slug" }
```

Every link, canonical tag, sitemap entry and structured-data block in the
app uses the pretty URL — the `/guide/...` path is an implementation detail.

---

## Where the numbers live

Every data-consumption assumption in the app comes from
**`src/data/activities.ts`**. Nothing is hard-coded into the UI or the
calculation logic — the calculator, the reference cards, and the SEO pages
all read from this one file. See the comment at the top of that file for the
exact steps to add a new activity.

Related config files:

- `src/data/bundles.ts` — quick-select bundle sizes and the light/moderate/
  heavy daily-usage assumptions used in the bundle table.
- `src/data/countries.ts` — country pages (Nigeria today). See the comment
  at the top for how to add another country.
- `src/data/faq.ts` — FAQ content, shared by the homepage preview and the
  full `/faq` page.
- `src/data/seoContent.ts` — the hand-written explainer copy, factors and
  tips for each activity's dedicated SEO page.
- `src/lib/calculations.ts` — the calculation engine (daily/weekly/monthly
  totals, bundle duration, plan-size suggestions). All figures assume
  1GB = 1024MB, matching how most phones report usage.

## How to add a new activity

1. Add an entry to `ACTIVITIES` in `src/data/activities.ts` (slug, name,
   icon, quality options with MB/hour estimates).
2. If you want a dedicated `/how-much-data-does-{slug}-use` page, set
   `hasSeoPage: true` and add a matching entry to
   `ACTIVITY_SEO_CONTENT` in `src/data/seoContent.ts`.
3. That's it — the page is generated automatically at build time
   (`generateStaticParams` reads directly from the activities list), and it
   will start appearing in the sitemap and in the "How Much Data Do Popular
   Apps Use?" reference grid if you add its slug to `REFERENCE_SLUGS` in
   `src/components/DataUsageReference.tsx`.

## How to add a new country

1. Add an entry to `COUNTRIES` in `src/data/countries.ts`.
2. Duplicate `src/app/nigeria/page.tsx` into a new folder named after the
   country's slug, and write genuine local intro copy (don't template this —
   see the note in `countries.ts`).
3. Add the new route to `src/app/sitemap.ts` (it's already wired to loop
   over `COUNTRIES`, so this happens automatically) and to the header/footer
   navigation if you want it discoverable.
4. Never hard-code prices — they go stale. Let users enter their own bundle
   size.

## How to add a new SEO landing page

Most "how long does Ngb last" pages are handled by
`src/app/guide/bundle/[amount]/page.tsx` already — add the size to the
`SUPPORTED_GB` array in that file and to `REFERENCE_BUNDLES_GB` in
`src/data/bundles.ts`. For a genuinely new page type, add a folder under
`src/app/`, use `pageMetadata()` from `src/lib/seo.ts` for consistent
title/canonical/OG tags, and add the route to `src/app/sitemap.ts`.

---

## Connecting Google AdSense

Ad placement is handled by the `<AdSlot position="top" | "middle" | "bottom" />`
component (`src/components/AdSlot.tsx`), already placed on every major page.
Until AdSense is approved, it renders a neutral "Advertisement" placeholder
so the layout looks right.

To connect AdSense once approved:

1. Add your AdSense verification script to `src/app/layout.tsx` (inside the
   `<head>` — Next.js's `<Script>` component from `next/script` is the
   recommended way to load it).
2. Replace the placeholder `<div>` inside `AdSlot.tsx` with your
   `<ins class="adsbygoogle">` unit for that position, and push
   `(adsbygoogle = window.adsbygoogle || []).push({})` after mount.
3. Do this once per position — every `<AdSlot position="top" />` across the
   site will then show that ad unit.

Do not replace `AdSlot` with another ad network, affiliate links, or
anything that could look like a fake download/calculator button — see
`Section 32` of the original brief for the full list of AdSense-safety
rules this project follows.

---

## Branding & contact info

- Site name, tagline, description, canonical domain and contact email all
  live in **`src/lib/utils.ts`** (`SITE` object). Update `SITE.url` to your
  real production domain before deploying — it feeds every canonical URL,
  the sitemap, and the structured data.
- Colors, type scale and the "signal bars" motif live in
  `tailwind.config.ts` and `src/components/SignalBars.tsx`.
- Fonts are self-hosted via `@fontsource` (Space Grotesk, Inter, JetBrains
  Mono) — no external requests to Google Fonts, which keeps first-load fast
  on the slower mobile connections this product is built for.

---

## Deployment

This is a standard Next.js app — no database, no environment variables
required for the core product.

**Vercel (recommended):** push to a Git repo, import it at vercel.com, and
deploy. Zero config needed.

**Netlify / Cloudflare Pages:** both support Next.js via their official
Next.js runtime/adapter. Follow their "Deploy a Next.js site" guides; no
project-specific configuration is required beyond the standard adapter.

Before going live:

1. Set `SITE.url` in `src/lib/utils.ts` to your real domain.
2. Set `SITE.contactEmail` to a real, monitored inbox.
3. Submit `/sitemap.xml` to Google Search Console.
4. Connect AdSense (see above) once approved.

---

## What's intentionally not included in v1

Per the product brief, this version deliberately does **not** include user
accounts, a database, payments, dark mode, translations, or a currency/cost
calculator. The architecture (central config files, `Activity`/`Country`
types) is built so these can be added later without a rewrite — see the
"How to add..." sections above.
