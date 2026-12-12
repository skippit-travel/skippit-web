#!/usr/bin/env bash
# wizard-draft.sh create <prefix>: give the business account <prefix>-owner@example.com a DRAFT skipper listing filled through
#   the REST API as far as the wizard goes, except the identity card: owner names, birthday, phone, languages, profile photo,
#   gallery photo, bio, departure from Olympic Marina, cruising around the Cyclades, both licence types, one qualification and every company field, saved with step STEP_4. An owner
#   that already has a listing keeps it. Prints {"listingId":..,"ownerEmail":..,"firstName":..,"lastName":..,"company":..}.
# wizard-draft.sh delete <prefix>: mark that owner's listings DELETED through the admin status endpoint.
# Example: wizard-draft.sh create verify-wizard-submit
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
source "$VERIFY_SKILL/bin/env.sh"
bin=$VERIFY_SKILL/bin
usage='usage: wizard-draft.sh create <prefix> | wizard-draft.sh delete <prefix>'
command=${1:?$usage} prefix=${2:?$usage}
owner=$prefix-owner@example.com admin=verify-fixture-admin@example.com
first=$prefix last=$prefix-Skipper
listings=/api/business/listings/skippers

multipart() {
  local path=$1 token out status response
  shift
  token=$("$bin/account.sh" token "$owner")
  out=$(curl -sS --max-time 30 -H "Authorization: Bearer $token" -H 'Accept: application/json' "$@" -w '\n%{http_code}' "$API$path")
  status=${out##*$'\n'} response=${out%$'\n'*}
  if ((status >= 400)); then
    echo "wizard-draft.sh: POST $path (multipart $*) -> HTTP $status: $response" >&2
    exit 1
  fi
  printf '%s\n' "$response"
}

case $command in
  delete)
    [[ -n $("$bin/db.sh" "select id from skp_user where lower(email) = lower('$owner')") ]] || exit 0
    for id in $("$bin/api.sh" --as "$owner" GET "$listings?size=100" | jq -r '.content[].id'); do
      "$bin/api.sh" --as "$admin" PUT "/api/admin/listings/skippers/$id/status?status=DELETED" > /dev/null
    done
    ;;
  create)
    "$bin/account.sh" create "$owner" business "$first" "$last" > /dev/null
    id=$("$bin/api.sh" --as "$owner" GET "$listings?size=100" | jq -r '[.content[] | select(.status != "DELETED") | .id][0] // empty')
    if [[ -z $id ]]; then
      id=$("$bin/api.sh" --as "$owner" POST "$listings" | jq -er '.id')
      multipart /api/media -F uploadType=USER -F "file=@$("$bin/png.sh" wizard-user 2f6f9f);type=image/png" --form-string 'meta={}' > /dev/null
      multipart /api/media -F uploadType=GALLERY -F "owner=$id" -F "file=@$("$bin/png.sh" wizard-gallery 3a9d8c);type=image/png" --form-string 'meta={}' > /dev/null
      phone='{"dialCode": "+30", "rawValue": "6912345678", "value": "306912345678"}'
      country=$("$bin/api.sh" GET /api/commons/countries | jq -er '.[0].id')
      departure=$("$bin/place.sh" ref 'Olympic Marina') cruising=$("$bin/place.sh" ref Cyclades)
      body=$(jq -nc --arg f "$first" --arg l "$last" --arg p "$prefix" --argjson phone "$phone" --argjson country "$country" --arg departure "$departure" --arg cruising "$cruising" '{
        step: "STEP_4", types: ["SKIPPER"], firstName: $f, lastName: $l, birthday: "1985-05-20", phone: $phone,
        languages: [{id: 1}, {id: 2}], bio: ($p + " skipper bio: ten years sailing the Cyclades."), departureAreas: [$departure], cruisingAreas: [$cruising],
        licenceTypes: ["SAILBOAT", "POWERBOAT"],
        company: {registeredName: ($p + " Sailing Ltd"), brandName: ($p + " Sailing"), country: {id: $country}, city: "Athens",
          zip: "10431", address: "1 Harbour Street", phone: $phone, email: ($p + "-company@example.com"), vatCode: "EL",
          vatNumber: "123456789", directorName: ($f + " " + $l)}}')
      "$bin/api.sh" --as "$owner" PUT "$listings/$id" "$body" > /dev/null
      multipart "$listings/$id/qualifications" -F qualification=1 -F "file=@$("$bin/png.sh" wizard-qualification c98a2e);type=image/png" --form-string 'meta={}' > /dev/null
    fi
    jq -nc --argjson id "$id" --arg e "$owner" --arg f "$first" --arg l "$last" --arg c "$prefix Sailing Ltd" \
      '{listingId: $id, ownerEmail: $e, firstName: $f, lastName: $l, company: $c}'
    ;;
  *) echo "wizard-draft.sh: unknown command $command; $usage" >&2; exit 2 ;;
esac
