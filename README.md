# NexBrief

A movie review, discovery and legal watch/download platform. Live site: https://nexbrief.name.ng

## Current status (Phase 1)

Working now:
- Homepage with hero, trending, latest, top-rated and genre sections
- Movies page with search, genre filter and sorting (URL-driven, so links and refresh work)
- Movie detail pages with related titles
- Deployment to GitHub Pages through GitHub Actions on every push to `main`
- Direct navigation and page refresh on internal routes

Demonstration data: the movies in `src/lib/movies.ts` are invented for development and are not real films. They will be replaced by TMDB results in Phase 2.

Not built yet (planned phases): TMDB integration, user accounts, reviews and ratings, watchlists, admin dashboard, authorised streaming and download links, newsletter, and SEO page-level metadata.

## Local development

```bash
npm install
npm run dev
```

## Deployment setup (one time)

1. In the repository settings, open **Pages** and set **Source** to **GitHub Actions**.
2. Under **Pages > Custom domain**, enter `nexbrief.name.ng` and enable **Enforce HTTPS** once it is available.
3. In the Truehost DNS panel (or Cloudflare, if the domain uses Cloudflare nameservers), add:
   - Type: `CNAME`
   - Host: `nexbrief`
   - Target: `chinecherem-star.github.io`
   - TTL: default
   - If Cloudflare is used, set the record to DNS only (grey cloud), not proxied.
4. Optional: add repository secrets `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` once Supabase is set up.

The `CNAME` file in `public/` is copied into the build on every deployment, and the workflow checks that it is present.

## Project layout

- `src/pages/` route pages
- `src/components/` shared UI (navigation, footer, movie cards)
- `src/lib/movies.ts` data layer (demonstration data until TMDB is connected)
- `public/` static files: `CNAME`, `404.html` (refresh support), `robots.txt`, `sitemap.xml`
- `.github/workflows/deploy.yml` build and deployment pipeline

## Movie data attribution

Once TMDB data is live, this site will display the required TMDB attribution.
