#!/usr/bin/env bash
# nausys-stub.sh post <control path> | get <path>: call the run's Nausys stub (the backend's fake of the Agency API) and print its answer.
#   post reset | price/1500 | price/ | discount/10 | fail/catalogue/v6/yachts/1001 | pass/catalogue/v6/yachts/1001 | approve/<reference> ...
#   get stub/calls prints how many calls each Nausys path got; get stub/reservations lists the stub's reservations.
#   nausys-stub.sh port prints the stub's port.
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
source "$VERIFY_SKILL/bin/env.sh"
usage='usage: nausys-stub.sh post <control path> | get <path> | port'
command=${1:?$usage}
backend=$(cat "$VERIFY_RUN_DIR/backend-dir" 2> /dev/null) backend_stack=$(cat "$VERIFY_RUN_DIR/backend-stack" 2> /dev/null)
file=$backend/local-stack/.stack-$backend_stack.env
[[ -n $backend && -f $file ]] || { echo "nausys-stub.sh: no backend stack file for run $VERIFY_RUN_ID" >&2; exit 1; }
port=$(sed -n 's/^NAUSYS_STUB_PORT=//p' "$file")
[[ -n $port ]] || { echo "nausys-stub.sh: $file has no NAUSYS_STUB_PORT" >&2; exit 1; }
case $command in
  port) echo "$port" ;;
  post) curl -fsS --max-time 20 -X POST "http://127.0.0.1:$port/stub/${2:?$usage}" --data "${3:-}" ;;
  get) curl -fsS --max-time 20 "http://127.0.0.1:$port/${2:?$usage}" ;;
  *) echo "$usage" >&2; exit 2 ;;
esac
