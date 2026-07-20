# Deploying Kingstar Holdings

Next.js 16 (App Router, Turbopack) — deploys cleanly on Vercel with zero extra config.

## First deploy

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Vercel, **New Project → Import** the repo. Framework preset auto-detects Next.js.
   Build command `next build`, output handled automatically.
3. Set environment variables (Project → Settings → Environment Variables):

   | Variable | Value | Notes |
   |---|---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://<real-domain>` | **TODO: confirm** — used for canonical URLs, OG tags, sitemap, JSON-LD. The fallback in `lib/site.ts` is a placeholder and must not ship. |

4. Deploy.

## Preview-per-PR

Automatic once the repo is connected to Vercel — every pull request gets its own
preview URL, and pushes to the production branch deploy to production. No config file needed.

## Pre-launch checklist (owner)

Before production, fill every `TODO: confirm` (regulator/licence numbers, jurisdictions,
certifications, offices, real leadership, corridor/currency/year figures) and replace the
placeholder legal docs (`content/legal/*.mdx`) with counsel-reviewed policies. Do **not**
publish `/compliance` or `/about/leadership` until verified.

Also before launch:
- Set `NEXT_PUBLIC_SITE_URL` to the real domain.
- Insert the real analytics snippet inside the consent-gated branch in `components/analytics.tsx`.
- Re-run the contrast check (`scratchpad/contrast.mjs` pattern) if the brand palette in
  `app/globals.css` changes — the verdigris token was tuned for WCAG AA.
- Replace `public/og-cover.png` / `public/hero-banner.svg` if brand art changes (keep token colors in sync).

## Local

```bash
npm run dev     # dev server (Turbopack)
npm run build   # production build
npm start       # serve production build
```
