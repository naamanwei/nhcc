#!/usr/bin/env bash
# Points your domain at the real nhcc Pages site (fixes Error 1014).
set -euo pipefail
PROJECT_NAME="nhcc"
CF_API="https://api.cloudflare.com/client/v4"
ok()   { printf '  \033[32m✓\033[0m %s\n' "$*"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$*"; }
die()  { printf '  \033[31m✗\033[0m %s\n' "$*" >&2; exit 1; }
cf() {
  local method="$1" path="$2" body="${3:-}"
  local args=(-sS -X "$method" "$CF_API$path" -H "Content-Type: application/json"
              -H @<(printf 'Authorization: Bearer %s\n' "$CF_TOKEN"))
  [[ -n "$body" ]] && args+=(--data "$body")
  curl "${args[@]}"
}

CF_TOKEN="${CF_TOKEN:?CF_TOKEN not set}"

ACCOUNT_ID="${ACCOUNT_ID:?ACCOUNT_ID not set}"
echo "token length: ${#CF_TOKEN}, account id length: ${#ACCOUNT_ID}"
echo "account verify: $(cf GET "/accounts/$ACCOUNT_ID/tokens/verify" | jq -c '{success,errors}')"
echo "user verify: $(cf GET /user/tokens/verify | jq -c '{success,errors}')"
echo "pages project: $(cf GET "/accounts/$ACCOUNT_ID/pages/projects/$PROJECT_NAME" | jq -c '{success,errors,sub:.result.subdomain}')"

PAGES_HOST="$(cf GET "/accounts/$ACCOUNT_ID/pages/projects/$PROJECT_NAME" | jq -r '.result.subdomain // empty')"
[[ -n "$PAGES_HOST" ]] || die "Couldn't find the $PROJECT_NAME Pages project"
ok "Site address: $PAGES_HOST"

# Find CNAME records that point at the wrong place.
ZONES="$(cf GET "/zones?per_page=50" | jq -r '.result[] | "\(.id) \(.name)"')"
[[ -n "$ZONES" ]] || die "Token can't see any domains. Give it Zone > DNS > Edit, or fix the record by hand."

FIXED=0
while read -r ZID ZNAME; do
  RECS="$(cf GET "/zones/$ZID/dns_records?type=CNAME&content=$PROJECT_NAME.pages.dev" | jq -c '.result[]?')"
  while read -r REC; do
    [[ -z "$REC" ]] && continue
    RID="$(jq -r .id <<<"$REC")"; RNAME="$(jq -r .name <<<"$REC")"
    RES="$(cf PATCH "/zones/$ZID/dns_records/$RID" "{\"content\":\"$PAGES_HOST\",\"proxied\":true}")"
    if [[ "$(jq -r .success <<<"$RES")" == "true" ]]; then
      ok "DNS: $RNAME -> $PAGES_HOST"
    else
      die "Couldn't update $RNAME: $(jq -r '.errors[0].message' <<<"$RES")"
    fi
    # Make sure Pages knows about this domain too.
    RES="$(cf POST "/accounts/$ACCOUNT_ID/pages/projects/$PROJECT_NAME/domains" "{\"name\":\"$RNAME\"}")"
    if [[ "$(jq -r .success <<<"$RES")" == "true" ]]; then
      ok "Added $RNAME to the Pages project"
    else
      MSG="$(jq -r '.errors[0].message // ""' <<<"$RES")"
      [[ "$MSG" == *already* ]] && ok "$RNAME already on the Pages project" || warn "Pages: $MSG"
    fi
    FIXED=$((FIXED+1))
  done <<<"$RECS"
done <<<"$ZONES"

[[ "$FIXED" -gt 0 ]] || die "Found no DNS record pointing at $PROJECT_NAME.pages.dev"
echo
echo "Done. Give it a few minutes for the SSL certificate, then open your domain."
