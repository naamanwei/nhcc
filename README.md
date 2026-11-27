# nhcc

Website for 休斯顿北区华人教会 · New Hope Christian Church Woodlands, served at nhccw.com.
Built with [Astro](https://astro.build) as a static site: Chinese pages under `/zh/`, English under `/en/`,
and a language chooser at `/`.

Every push to `main` builds the site and deploys `dist/` to Cloudflare Pages
via `.github/workflows/deploy.yml`.

## Changing content

- **Church facts** (service times, Zoom IDs, address, staff, council, ministries, small groups,
  events, giving, beliefs, history) all live in `src/data/church.ts`. Change a fact there and every
  page that shows it updates.
- **Upcoming events:** add an entry to `events` in `src/data/church.ts`. Past events hide themselves.
- **Menu and shared labels:** `src/i18n.ts`.
- **Photos:** `public/images/`.
- **Pages:** `src/pages/[lang]/`. Each file builds both the Chinese and English version.

## Local preview

Needs Node.js 22.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## First-time setup

Required GitHub repo secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

Run `./setup.sh` once. It saves your Cloudflare token as a GitHub secret,
runs the first deploy, and connects your custom domain.
