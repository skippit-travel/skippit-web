#!/usr/bin/env bash
# doctor.sh: read-only check that the environment is this run's and healthy: the run's record, the frontend (container
# of the run's web stack, or next dev of this run from this checkout), the backend stack's services, the home page,
# the backend API and Mailpit answering. Never adopts anything.
set -uo pipefail
source "$(dirname "$0")/common.sh"
source "$VERIFY_SKILL/bin/env.sh"
[[ -f $RUN/stack.env ]] || { echo "doctor: FAIL: no run $VERIFY_RUN_ID recorded; run bin/verify up" >&2; exit 1; }
backend_project=$(recorded backend-project)
web_project=$(recorded web-project)
failed=0
if [[ $(recorded app-mode) == dev ]]; then
  probe "next dev of run $VERIFY_RUN_ID runs from $ROOT" bash -c "$(declare -f proc_start dev_alive); RUN='$RUN' MARKER=$MARKER VERIFY_RUN_ID=$VERIFY_RUN_ID; dev_alive && [[ \$(readlink /proc/\$(cut -d' ' -f1 '$RUN/dev.pid')/cwd) == '$ROOT' ]]" || failed=1
else
  probe "app container of $web_project running" test -n "$(running "$web_project" app)" || failed=1
fi
for service in app postgres minio mailpit braintree-stub google-stub facebook-stub x-stub nausys-stub; do
  [[ -n $(running "$backend_project" "$service") ]] || { echo "doctor: FAIL: $service of $backend_project is not running" >&2; failed=1; }
done
probe "home page at $WEB" bash -c "out=\$(curl -fsS --max-time 10 '$WEB/'); grep -q __NEXT_DATA__ <<< \"\$out\"" || failed=1
probe "backend API at $API" bash -c "out=\$(curl -fsS --max-time 10 '$API/api/commons/languages'); grep -q '\"code\"' <<< \"\$out\"" || failed=1
probe "Mailpit API at $MAIL" curl -fsS --max-time 5 "$MAIL/api/v1/messages?limit=1" || failed=1
exit $failed
