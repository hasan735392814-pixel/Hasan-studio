# Deployment Guide

This is a static React single-page app built with Vite. It can be hosted on any static host that supports SPA rewrites (Vercel, Netlify, Cloudflare Pages, or similar).

## 1. Supabase

- The `contact_messages` table is created by `supabase/migrations/20261103200008_create_contact_messages.sql`. It is already applied to the project's database.
- Row level security is enabled. Anonymous visitors can only insert messages; they cannot read them.
- To read submissions, use the Supabase dashboard (Table Editor) or another authenticated server-side tool.

## 2. Environment variables

Set these in your hosting provider's dashboard (Project Settings, Environment Variables). Use `.env.example` as the reference.

| Name | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) key |
| `VITE_SITE_URL` | Public site URL, e.g. your production domain. Required for sitemap and robots.txt |
| `VITE_CONTACT_EMAIL` | Email shown on the contact page |
| `VITE_GITHUB_URL` | GitHub profile link |
| `VITE_LINKEDIN_URL` | LinkedIn profile link |
| `VITE_DEVPOST_URL` | Devpost profile link |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number used for the contact button |

Variables that are left empty hide the matching link or show a "to be added" notice. Nothing is invented.

Only the anon key is used in the browser. Never put the service role key in any `VITE_` variable.

## 3. Hosting and SPA rewrites

Client-side routes such as `/applications/rizq-ai` must fall back to `index.html`:

- Vercel: `vercel.json` is included.
- Netlify: `public/_redirects` is included and is copied into the build output.
- Other hosts: add a rule that serves `index.html` for all unmatched paths.

Build command: `npm run build`. Output directory: `dist`.

## 4. SEO files

When `VITE_SITE_URL` is set at build time, the build writes `sitemap.xml` and `robots.txt` into `dist`. The sitemap lists the home page, static pages, and one URL per product in `src/data/products.ts`. If `VITE_SITE_URL` is not set, these two files are skipped and a warning appears in the build log.

Set `VITE_SITE_URL` before building in production, for example `https://your-domain.com` with no trailing slash.

## 5. Adding or editing products

All product content lives in `src/data/products.ts`. Each product has a unique `slug`, which becomes its page address (`/applications/<slug>`). Add a new entry to the `products` array and rebuild. The sitemap picks up the new slug automatically.

Leave links, screenshots, and demo URLs out until they really exist. The site shows a placeholder for any missing item.

Achievements are managed in `src/data/achievements.ts`. Site-wide details are in `src/data/site.ts`. Translations for English and Arabic are in `src/i18n/translations.ts`.

## 6. Local checks before deploying

```
npm install
npm run typecheck
npm run lint
npm run build
```

To preview the production build locally, run `npm run preview`.
