# nhcc

Website for 休斯顿北区华人教会 · New Hope Christian Church Woodlands, served at nhccw.com.
Built with [Astro](https://astro.build) as a static site: Chinese pages under `/zh/`, English under `/en/`.
`/` is the homepage itself: English by default, Chinese when the visitor chose 中文 before or their
device's main language is Chinese.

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

## Keeping the sermon and bulletin current

- **Sermons** need no site changes: the player embeds the YouTube channel's uploads playlist, so it
  always opens on the newest video.
- **Bulletins** link to two PDFs that the office replaces every weekend at the same address
  (`links.bulletin` in `src/data/church.ts`). Upload the new PDF over the old one (same file name)
  and the site is current. If the bulletin moves somewhere else, change those two URLs.
- **Weekly check:** `.github/workflows/freshness.yml` runs every Monday morning and fails (GitHub
  emails you) if either bulletin or the newest YouTube video is more than 8 days old. Run it by hand
  with `node scripts/check-freshness.mjs`.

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
