#!/usr/bin/env bash
# One-time setup: connects this repo to Cloudflare Pages and your domain.
#
#   ./setup.sh
#
# What it does:
#   1. Makes sure the GitHub CLI (gh) is available and signed in
#   2. Asks for your Cloudflare API token (hidden input) and finds your Account ID
#   3. Saves both as GitHub Actions secrets on this repo
#   4. Runs the deploy workflow and waits for it to finish
#   5. Optionally connects your custom domain to the Pages site
#
# Cloudflare token permissions needed (My Profile -> API Tokens -> Create Custom Token):
#   Account | Cloudflare Pages | Edit
#   Zone    | DNS              | Edit   (only for the custom-domain step)

set -euo pipefail

REPO="${REPO:-naamanwei/nhcc}"
PROJECT_NAME="nhcc"
CF_API="https://api.cloudflare.com/client/v4"

bold() { printf '\n\033[1m%s\033[0m\n' "$*"; }
ok()   { printf '  \033[32m✓\033[0m %s\n' "$*"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$*"; }
die()  { printf '  \033[31m✗\033[0m %s\n' "$*" >&2; exit 1; }

command -v curl >/dev/null || die "curl is required"
command -v jq   >/dev/null || die "jq is required"

# Cloudflare API call; token is passed via a header file, not the command line.
cf() {
  local method="$1" path="$2" body="${3:-}"
  local args=(-sS -X "$method" "$CF_API$path" -H "Content-Type: application/json" -K -)
  [[ -n "$body" ]] && args+=(--data "$body")
  # Token goes in via stdin (curl config), so it never appears in the process list.
  printf 'header = "Authorization: Bearer %s"\n' "$CF_TOKEN" | curl "${args[@]}"
}

# ---------------------------------------------------------------- 1. GitHub CLI
bold "1/5  GitHub CLI"
GH="$(command -v gh || true)"
if [[ -z "$GH" ]]; then
  GH_DIR="$HOME/.local/share/nhcc-setup"
  GH="$GH_DIR/gh/bin/gh"
  if [[ ! -x "$GH" ]]; then
    case "$(uname -m)" in arm64) ARCH=arm64 ;; *) ARCH=amd64 ;; esac
    VER="$(curl -fsSL https://api.github.com/repos/cli/cli/releases/latest | jq -r .tag_name | sed 's/^v//')"
    [[ -n "$VER" && "$VER" != null ]] || die "Couldn't look up the latest gh version"
    echo "  gh not found. Downloading official GitHub CLI v$VER from github.com/cli/cli ..."
    mkdir -p "$GH_DIR"
    TMP="$(mktemp -d)"
    curl -fsSL -o "$TMP/gh.zip" "https://github.com/cli/cli/releases/download/v$VER/gh_${VER}_macOS_${ARCH}.zip"
    unzip -q "$TMP/gh.zip" -d "$TMP"
    rm -rf "$GH_DIR/gh" && mv "$TMP/gh_${VER}_macOS_${ARCH}" "$GH_DIR/gh"
    rm -rf "$TMP"
  fi
fi
ok "Using $GH"

if ! "$GH" auth status -h github.com >/dev/null 2>&1; then
  echo "  Sign in to GitHub (a browser window will open):"
  "$GH" auth login -h github.com -p https -w
fi
"$GH" repo view "$REPO" >/dev/null 2>&1 || die "Can't access $REPO with this GitHub login"
ok "Signed in, can access $REPO"

# ------------------------------------------------------------ 2. Cloudflare token
bold "2/5  Cloudflare API token"
echo "  Create one at https://dash.cloudflare.com/profile/api-tokens"
echo "  Permissions: Account > Cloudflare Pages > Edit, Zone > DNS > Edit"
read -rsp "  Paste token (input hidden): " CF_TOKEN; echo
[[ -n "$CF_TOKEN" ]] || die "No token entered"

[[ "$(cf GET /user/tokens/verify | jq -r .success)" == "true" ]] || die "Cloudflare rejected that token"
ok "Token is valid"

ACCOUNTS="$(cf GET /accounts)"
COUNT="$(jq '.result | length' <<<"$ACCOUNTS")"
if [[ "$COUNT" == "1" ]]; then
  CF_ACCOUNT_ID="$(jq -r '.result[0].id' <<<"$ACCOUNTS")"
  ok "Account: $(jq -r '.result[0].name' <<<"$ACCOUNTS") ($CF_ACCOUNT_ID)"
else
  [[ "$COUNT" -gt 1 ]] && jq -r '.result[] | "    \(.id)  \(.name)"' <<<"$ACCOUNTS"
  read -rp "  Cloudflare Account ID: " CF_ACCOUNT_ID
  [[ -n "$CF_ACCOUNT_ID" ]] || die "No Account ID entered"
fi

# ----------------------------------------------------------- 3. GitHub secrets
bold "3/5  Saving GitHub secrets"
printf '%s' "$CF_TOKEN"      | "$GH" secret set CLOUDFLARE_API_TOKEN  -R "$REPO"
printf '%s' "$CF_ACCOUNT_ID" | "$GH" secret set CLOUDFLARE_ACCOUNT_ID -R "$REPO"
ok "CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID saved on $REPO"

# ------------------------------------------------------------------- 4. Deploy
bold "4/5  Deploying"
"$GH" workflow run deploy.yml -R "$REPO" --ref main
sleep 5
RUN_ID="$("$GH" run list -R "$REPO" -w deploy.yml -L 1 --json databaseId -q '.[0].databaseId')"
if "$GH" run watch "$RUN_ID" -R "$REPO" --exit-status; then
  # The real address may differ from the project name (e.g. nhcc-3dw.pages.dev)
  # when the plain name is already taken by someone else.
  PAGES_HOST="$(cf GET "/accounts/$CF_ACCOUNT_ID/pages/projects/$PROJECT_NAME" | jq -r '.result.subdomain // empty')"
  [[ -n "$PAGES_HOST" ]] || die "Couldn't look up the Pages address for $PROJECT_NAME"
  ok "Deployed: https://$PAGES_HOST"
else
  die "Deploy failed. Logs: $("$GH" run view "$RUN_ID" -R "$REPO" --json url -q .url)"
fi

# ------------------------------------------------------------ 5. Custom domain
bold "5/5  Custom domain"
read -rp "  Your domain (e.g. example.org), or Enter to skip: " DOMAIN
DOMAIN="$(tr '[:upper:]' '[:lower:]' <<<"${DOMAIN// /}")"
if [[ -z "$DOMAIN" ]]; then
  warn "Skipped. Re-run this script any time to add it."
  exit 0
fi

RES="$(cf POST "/accounts/$CF_ACCOUNT_ID/pages/projects/$PROJECT_NAME/domains" "{\"name\":\"$DOMAIN\"}")"
if [[ "$(jq -r .success <<<"$RES")" == "true" ]]; then
  ok "Added $DOMAIN to the Pages project"
else
  warn "Pages said: $(jq -r '.errors[0].message // "unknown error"' <<<"$RES")"
fi

# DNS: point the domain at the Pages site.
ZONE_NAME="$(awk -F. '{print $(NF-1)"."$NF}' <<<"$DOMAIN")"
ZONE_ID="$(cf GET "/zones?name=$ZONE_NAME" | jq -r '.result[0].id // empty')"
if [[ -z "$ZONE_ID" ]]; then
  warn "Couldn't find zone $ZONE_NAME (token may lack Zone > DNS > Edit)."
  warn "Add it manually: Workers & Pages > $PROJECT_NAME > Custom domains."
  exit 0
fi

EXISTING="$(cf GET "/zones/$ZONE_ID/dns_records?name=$DOMAIN" | jq -r '.result | length')"
if [[ "$EXISTING" != "0" ]]; then
  warn "$DOMAIN already has DNS records; left them alone."
  warn "If the site doesn't load, check DNS for $DOMAIN points to $PAGES_HOST."
else
  RES="$(cf POST "/zones/$ZONE_ID/dns_records" \
    "{\"type\":\"CNAME\",\"name\":\"$DOMAIN\",\"content\":\"$PAGES_HOST\",\"proxied\":true}")"
  if [[ "$(jq -r .success <<<"$RES")" == "true" ]]; then
    ok "DNS: $DOMAIN -> $PAGES_HOST"
  else
    warn "DNS said: $(jq -r '.errors[0].message // "unknown error"' <<<"$RES")"
  fi
fi

bold "Done!"
echo "  https://$DOMAIN may take a few minutes to start working (SSL certificate)."
echo "  From now on, every push to main redeploys the site automatically."
