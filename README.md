# Money in the Law

A production-ready, lawyers-first publication and opportunity-intelligence website mapping how legal systems create professional work, careers, businesses, technologies, institutions and markets.

> The legal profession is only one part of the legal economy.

## What is included

- Premium editorial homepage and two-level publication masthead
- Seven content desks and three distinct opportunity zones
- 19 validated MDX records, including 10 complete opportunity profiles
- Fourteen-part Legal Opportunity Analysis on every opportunity page
- Editorial scorecards with explicit non-forecast disclaimers
- Search across titles, summaries, bodies, desks, industries and jurisdictions
- URL-synchronised Opportunity Explorer with 13 filter dimensions and sorting
- Article, report, opportunity, taxonomy and institutional templates
- Newsletter and contact Server Actions with Zod validation, honeypots, rate limiting and honest provider states
- Dynamic Open Graph cards, canonical metadata, JSON-LD, sitemap, robots and RSS feed
- Local font files, responsive layouts, accessible navigation and reduced-motion support

## Technology

- Next.js 16.2 App Router
- React 19.2
- TypeScript 5.9 in strict mode
- Tailwind CSS 4.3 plus a purpose-built editorial CSS system
- MDX-compatible source files with Gray Matter and Zod build validation
- `next/font/local`, `next/og`, Server Components and Server Actions

## Run in Termux

1. Install the basic tools:

   ```bash
   pkg update
   pkg install nodejs-lts git unzip
   termux-setup-storage
   ```

2. Move the downloaded ZIP into the phone’s **Download** folder, then run:

   ```bash
   cd ~/storage/downloads
   unzip Money_in_the_Law_Website.zip
   cd money-in-the-law-website
   npm install
   cp .env.example .env.local
   npm run dev -- --hostname 0.0.0.0
   ```

3. Open `http://127.0.0.1:3000` in the phone browser.

To return later:

```bash
cd ~/storage/downloads/money-in-the-law-website
npm run dev -- --hostname 0.0.0.0
```

## Normal development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Useful validation commands:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

## Content authoring

Content lives in:

```text
content/
  articles/
  opportunities/
  reports/
```

Each `.mdx` file begins with structured front matter. The schema is defined in `src/lib/content/schema.ts`. `npm run content:index` validates every field and produces the internal index used by listings, search, filters, related content, sitemaps and feeds. An invalid record fails with its source filename.

Controlled fields include opportunity zone, desk, provider access, income model, market stage, recurring demand, technology impact and ethical sensitivity. Do not introduce a new spelling casually; update the schema and taxonomy deliberately.

Every opportunity additionally carries the fourteen analysis fields and eight one-to-five editorial scores. Scores organise research and must never be rewritten as earnings forecasts.

## Routes

Core routes include `/`, the seven desks, `/opportunity-explorer`, `/search`, `/articles/[slug]`, `/opportunities/[slug]`, `/reports/[slug]`, `/zones/[slug]`, `/jurisdictions/[slug]`, `/practice-areas/[slug]`, and the institutional/legal pages.

## Environment variables

Copy `.env.example` to `.env.local`.

- `NEXT_PUBLIC_SITE_URL`: canonical production origin
- `NEWSLETTER_ENDPOINT` and `NEWSLETTER_API_KEY`: optional newsletter adapter
- `CONTACT_ENDPOINT` and `CONTACT_API_KEY`: optional contact adapter
- `NEXT_PUBLIC_ANALYTICS_PROVIDER`: defaults to `none`

If a form provider is absent, the interface explicitly says that the submission was not stored or sent. It never simulates success.

## Editorial assumptions

- Nigeria is the originating jurisdictional centre, not a universal legal model.
- The seed content intentionally avoids invented statutes, cases, statistics and income figures.
- Pages making specific legal claims should receive a primary-source authority review before public publication.
- Opportunity classification does not authorise a person to perform restricted or licensed work.
- Proposed Institute reports are visibly labelled as concepts; the published 2026 outlook is a research agenda, not a market-size report.

## Deployment

The project is ready for a standard Vercel import or any Node-compatible Next.js host. Set the environment variables in the hosting dashboard, run the production build, and point `NEXT_PUBLIC_SITE_URL` to the final domain.

## Main architecture

```text
content/                    MDX-compatible editorial source
scripts/generate-content.ts Build-time validation and index generation
src/app/                    App Router pages, metadata and route handlers
src/components/             Reusable publication and intelligence UI
src/lib/content/            Schema and repository boundary
src/lib/analytics.ts        Privacy-conscious analytics adapter
src/generated/              Generated validated content index
tests/                      Content-system acceptance tests
```
