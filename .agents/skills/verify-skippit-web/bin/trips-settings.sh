#!/usr/bin/env bash
# trips-settings.sh seasons: make sure the platform settings hold high season dates (1 June to 30 September 2027); without them
#   POST /api/bookings and /api/bookings/overview answer 500.
# trips-settings.sh skip-payment true|false: set the platform's skipPayment flag. True sends a new booking request to
#   /book/success, false to /payments/bank.
# Both change the platform settings through PUT /api/admin/settings as the fixture admin; features that flip skipPayment declare
#   "# shares: platform-settings".
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
source "$VERIFY_SKILL/bin/env.sh"
bin=$VERIFY_SKILL/bin
usage='usage: trips-settings.sh seasons | trips-settings.sh skip-payment true|false'
admin=verify-fixture-admin@example.com
settings=$("$bin/api.sh" --as "$admin" GET /api/admin/settings)
put() { "$bin/api.sh" --as "$admin" PUT /api/admin/settings "$1" > /dev/null; }
case ${1:?$usage} in
  seasons)
    jq -e '.highSeasonDateFrom and .highSeasonDateTo' > /dev/null <<< "$settings" && exit 0
    put "$(jq -c '. + {highSeasonDateFrom: "2027-06-01", highSeasonDateTo: "2027-09-30"}' <<< "$settings")"
    settings=$("$bin/api.sh" --as "$admin" GET /api/admin/settings)
    jq -e '.highSeasonDateFrom and .highSeasonDateTo' > /dev/null <<< "$settings" \
      || put "$(jq -c '. + {highSeasonDateFrom: "2027-06-01T00:00:00.000Z", highSeasonDateTo: "2027-09-30T00:00:00.000Z"}' <<< "$settings")"
    ;;
  skip-payment)
    value=${2:?$usage}
    [[ $value == true || $value == false ]] || { echo "$usage" >&2; exit 2; }
    put "$(jq -c --argjson v "$value" '. + {skipPayment: $v}' <<< "$settings")"
    ;;
  *) echo "$usage" >&2; exit 2 ;;
esac
