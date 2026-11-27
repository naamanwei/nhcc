# nhcc

Website files live in `site/`. Every push to `main` deploys to Cloudflare Pages
via `.github/workflows/deploy.yml`.

Required GitHub repo secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

## First-time setup

Run `./setup.sh` once. It saves your Cloudflare token as a GitHub secret,
runs the first deploy, and connects your custom domain.
