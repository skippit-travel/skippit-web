#!/usr/bin/env bash
# yacht.sh create <prefix> [--images N] [--departure <marina>] [--bare]: give the run its own bookable yacht named <prefix>, a copy of the
#   Nausys stub's yacht (synced on demand through the admin API) with its equipment and its price window, 200 EUR a day from
#   2027-06-05 to 2027-06-25 (a day before check-out is bookable). --images N sets N gallery photos (uploaded to the media
#   store by <prefix>-owner@example.com), --departure sets its departure point by English name (default: the seeded Olympic
#   Marina under Attica > Lavrio; the backend hides a yacht without an open departure point), --bare leaves out its
#   equipment, capacity, check-in and check-out times and days, and its tank, engine and draught figures (it keeps its model and sail type: the API fails without a model). A yacht that exists is
#   kept. Prints one JSON line. The backend has no yacht listing API, so the rows go in by SQL, with the columns and rules
#   of the stub's own yacht (a product without an owner, an external id of its own, ACTIVE, an availability with dates). Its source is MMK, not NAUSYS: the admin
#   Nausys sync deletes every availability date of every NAUSYS yacht and restores only the stub's own.
# yacht.sh delete <prefix>: remove that yacht's rows (product, yacht, equipment links, availability and its dates).
# Example: yacht.sh create verify-profiles-yacht-page --images 5
#   {"yachtId":12,"name":"verify-profiles-yacht-page","from":"2027-06-05","to":"2027-06-25","images":5,"ownerEmail":"verify-profiles-yacht-page-owner@example.com"}
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
source "$VERIFY_SKILL/bin/env.sh"
bin=$VERIFY_SKILL/bin
usage='usage: yacht.sh create <prefix> [--images N] [--departure <marina>] [--bare] | yacht.sh delete <prefix>'
command=${1:?$usage} prefix=${2:?$usage}
shift 2
admin=verify-fixture-admin@example.com
owner=$prefix-owner@example.com
fixtures=$VERIFY_SKILL/.cache/fixtures
mkdir -p "$fixtures"
[[ $prefix =~ ^[a-z0-9-]+$ ]] || { echo "yacht.sh: prefix must be lowercase letters, digits and dashes" >&2; exit 2; }
sql() { "$bin/db.sh" "$1"; }

case $command in
  delete)
    id=$(sql "select id from skp_yacht where name = '$prefix'")
    [[ -n $id ]] || exit 0
    sql "delete from skp_availability_date where availability_fk in (select id from skp_availability where product_fk = $id);
      delete from skp_availability where product_fk = $id;
      delete from skp_yacht_equipment_assoc where yacht_fk = $id;
      delete from skp_yacht where id = $id;
      delete from skp_product where id = $id" > /dev/null
    ;;
  create)
    images=0 departure='Olympic Marina' bare=
    while (($#)); do
      case $1 in
        --images) images=${2:?--images needs a number}; shift 2 ;;
        --departure) departure=${2:?--departure needs a marina name}; shift 2 ;;
        --bare) bare=1; shift ;;
        *) echo "yacht.sh: unknown option $1; $usage" >&2; exit 2 ;;
      esac
    done
    json=$(jq -nc --arg p "$prefix" --argjson n "$images" '{yachtId: null, name: $p, from: "2027-06-05", to: "2027-06-25", images: $n, ownerEmail: ($p + "-owner@example.com")}')
    existing=$(sql "select id from skp_yacht where name = '$prefix'")
    if [[ -n $existing ]]; then jq -c --argjson id "$existing" '.yachtId = $id' <<< "$json"; exit 0; fi
    (
      flock 9
      [[ -n $(sql "select id from skp_yacht where id = (select min(id) from skp_yacht where name = 'Stub Breeze')") ]] || {
        "$bin/account.sh" create "$admin" admin > /dev/null
        "$bin/api.sh" --as "$admin" POST /api/admin/nausys/sync/commons > /dev/null
        "$bin/api.sh" --as "$admin" POST /api/admin/nausys/sync/yachts > /dev/null
      }
    ) 9> "$fixtures/yacht.lock"
    source_id=$(sql "select min(id) from skp_yacht where name = 'Stub Breeze'")
    [[ -n $source_id ]] || { echo "yacht.sh: the Nausys stub's yacht is missing after the sync" >&2; exit 1; }
    sources='[]'
    if ((images > 0)); then
      "$bin/account.sh" create "$owner" business Yacht Owner > /dev/null
      file=$fixtures/yacht.png
      [[ -s $file ]] || {
        temporary=$(mktemp "$fixtures/.png.XXXXXX")
        python3 -I - "$temporary" << 'PYTHON'
import struct, sys, zlib
path, rgb, size = sys.argv[1], bytes.fromhex('2a6f97'), 64
def chunk(kind, data):
    return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data) & 0xffffffff)
rows = b''.join(b'\x00' + rgb * size for _ in range(size))
with open(path, 'wb') as out:
    out.write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0))
              + chunk(b'IDAT', zlib.compress(rows)) + chunk(b'IEND', b''))
PYTHON
        mv "$temporary" "$file"
      }
      token=$("$bin/account.sh" token "$owner")
      response=$(curl -fsS --max-time 30 -H "Authorization: Bearer $token" -H 'Accept: application/json' \
        -F uploadType=USER -F "file=@$file;type=image/png" --form-string 'meta={}' "$API/api/media")
      original=$(jq -er '.original' <<< "$response")
      sources=$(jq -nc --arg u "$original" --argjson n "$images" '[range($n) | {src: ($u + "?photo=" + (. + 1 | tostring))}]')
    fi
    point=$(sql "select id from skp_place where kind = 'DEPARTURE_POINT' and name->>'textEN' = '${departure//\'/\'\'}'")
    [[ -n $point ]] || { echo "yacht.sh: no departure point named $departure" >&2; exit 1; }
    new=$(sql "select nextval('skp_product_seq')")
    strip=
    [[ -z $bare ]] || strip=", max_persons = null, cabins = null, berths = null, wc = null, check_in_time = null, check_out_time = null, check_in_days = '[]', check_out_days = '[]', draught = null, engine_power = null, fuel_tank = null, water_tank = null"
    equipment="select quantity, equipment_fk, $new from skp_yacht_equipment_assoc where yacht_fk = $source_id"
    [[ -z $bare ]] || equipment="select quantity, equipment_fk, $new from skp_yacht_equipment_assoc where false"
    availability=$(sql "select nextval('skp_availability_seq')")
    sql "create temp table copy_yacht as select * from skp_yacht where id = $source_id;
      update copy_yacht set id = $new, name = '$prefix', departure_fk = $point, images = '$sources'::jsonb$strip;
      insert into skp_product (id, inserted_at, updated_at, user_fk, discriminator, external_source, external_source_id, status)
        values ($new, now(), now(), null, 'YACHT', 'MMK', $((900000 + new)), 'ACTIVE');
      insert into skp_yacht select * from copy_yacht;
      insert into skp_yacht_equipment_assoc (quantity, equipment_fk, yacht_fk)
        $equipment;
      insert into skp_availability (id, inserted_at, updated_at, product_fk, status, max_days, min_days, require_approval)
        select $availability, now(), now(), $new, status, max_days, min_days, require_approval from skp_availability where product_fk = $source_id;
      insert into skp_availability_date (id, availability_fk, date, amount, discount)
        select nextval('skp_availability_date_seq'), $availability, day::date, 20000, 0 from generate_series('2027-06-05'::date, '2027-06-25'::date, interval '1 day') day" > /dev/null
    jq -c --argjson id "$new" '.yachtId = $id' <<< "$json"
    ;;
  *) echo "yacht.sh: unknown command $command; $usage" >&2; exit 2 ;;
esac
