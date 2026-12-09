#!/usr/bin/env bash
# api.sh [--as <email>] <METHOD> <path> [json body]: call the run's backend (API from env.sh) with curl, signed in as
# that account (a bearer token from account.sh token) or anonymous. Adds X-Skippit-Request: 1 to non-GET /authentication
# calls with the frontend's Origin, as the browser does. Prints the body, saves status and body for observe.sh, and fails on a status of 400 or
# more with the status and body on stderr. API_STATUS_OK="<codes>" accepts other statuses, such as API_STATUS_OK=409.
# Example: api.sh --as verify-x-1@example.com GET /api/settings/personal | jq -e '.firstName == "Ann"'
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
: "${VERIFY_DIR:=$VERIFY_SKILL/.cache/manual/${VERIFY_SESSION:-manual}}"
source "$VERIFY_SKILL/bin/env.sh"
headers=(-H 'Content-Type: application/json' -H 'Accept: application/json')
if [[ ${1:-} == --as ]]; then
  token=$("$VERIFY_SKILL/bin/account.sh" token "${2:?--as needs an email}")
  headers+=(-H "Authorization: Bearer $token")
  shift 2
fi
method=${1:?usage: api.sh [--as <email>] <METHOD> <path> [json]} path=${2:?usage: api.sh [--as <email>] <METHOD> <path> [json]}
[[ $method != GET && $path == /authentication* ]] && headers+=(-H 'X-Skippit-Request: 1' -H "Origin: $WEB")
body=()
[[ -n ${3:-} ]] && body=(--data "$3")
mkdir -p "$VERIFY_DIR"
out=$(curl -sS --max-time 30 -X "$method" "${headers[@]}" "${body[@]}" -w '\n%{http_code}' "$API$path")
status=${out##*$'\n'} response=${out%$'\n'*}
printf '%s %s -> %s\n%s\n' "$method" "$path" "$status" "$response" > "$VERIFY_DIR/api-last.txt"
if ((status >= 400)) && [[ " ${API_STATUS_OK:-} " != *" $status "* ]]; then
  echo "api.sh: $method $path -> HTTP $status: $response" >&2
  exit 1
fi
printf '%s\n' "$response"
