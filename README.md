# NexBrief

A movie review, discovery and legal watch/download platform. Live site: https://nexbrief.name.ng

## What works now

- Catalogue read from Supabase (no demonstration data remains)
- Homepage, movie discovery with search, genre filter and sorting, and movie detail pages
- Official download button on each movie page, which opens the provider's own site
- Admin dashboard at `/admin`: sign in, add, edit and delete titles, set the official link, feature a title
- Row Level Security: only admins can write to the catalogue
- Deployment to GitHub Pages on every push to `main`

Until Supabase is connected, the site shows "catalogue not connected" and the admin area is unavailable.

## Connect Supabase (one time)

1. **Create a project** at supabase.com.
2. **Run the schema.** Open SQL Editor, paste `supabase/migrations/0001_init.sql`, and run it.
3. **Create your admin account.** Go to Authentication > Users > Add user, with your email and a password.
4. **Grant admin rights.** In SQL Editor, run the commented `insert into public.admin_roles` statement at the bottom of the migration, using your email.
5. **Copy the keys.** In Project Settings > API, copy the Project URL and the `anon` public key. Never use the `service_role` key here.
6. **Add GitHub secrets.** In the repository, go to Settings > Secrets and variables > Actions, and add:
   - `VITE_SUPABASE_URL` (the Project URL)
   - `VITE_SUPABASE_ANON_KEY` (the anon key)
7. **Redeploy.** Re-run the workflow from the Actions tab, or push any change to `main`.

Then open `https://nexbrief.name.ng/admin`, sign in, and add your first title.

## Adding a title

- **Official link:** paste the provider's own watch or download page, starting with `https://`. NexBrief only links to authorised, licensed or public-domain sources and never hosts films.
- **Provider name:** shown on the button, e.g. "Download from Netflix".
- **Posters and backdrops:** paste image URLs for now. Uploads to Supabase Storage come later.

## Local development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and fill in the two Supabase values to run against your own project.

## Deployment setup (one time)

1. Repository **Settings > Pages**: set **Source** to **GitHub Actions**.
2. **Custom domain:** `nexbrief.name.ng`, with HTTPS enforced.
3. DNS for `nexbrief.name.ng` must point to GitHub Pages (four A records to 185.199.108.153 through 185.199.111.153, plus a `www` CNAME to `chinecherem-star.github.io`).

The `CNAME` file in `public/` is copied into every build, and the workflow checks it is present.

## Project layout

- `src/pages/` route pages, including `Admin.tsx`
- `src/components/` shared UI
- `src/lib/supabase.ts` database client
- `src/lib/movies.ts` catalogue queries
- `supabase/migrations/` database schema and security policies
- `public/` static files: `CNAME`, `404.html` (refresh support), `robots.txt`, `sitemap.xml`
- `.github/workflows/deploy.yml` build and deployment pipeline

## Not built yet

User accounts, reviews and ratings, watchlists, TMDB data import, poster uploads, newsletter, and the admin statistics and report-moderation screens.

## Movie data attribution

Once TMDB data is imported, this site will display the required TMDB attribution.
