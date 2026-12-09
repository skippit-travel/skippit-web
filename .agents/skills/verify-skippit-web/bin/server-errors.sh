#!/usr/bin/env bash
# server-errors.sh <epoch seconds>: print the errors the run's backend and frontend logged since that time, each with its
# stack trace: the backend's `app` container (ERROR lines), and the frontend's log (the web stack's `app` container with
# VERIFY_APP=build, or the next dev log, which has no timestamps: its last 300 lines when it changed since) for lines
# with "⨯" or "Error:". Prints nothing when there are none.
set -uo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
source "$VERIFY_SKILL/bin/common.sh"
since=${1:?usage: server-errors.sh <epoch seconds>}

app_log() {
  local container
  container=$(docker ps -aq --filter "label=com.docker.compose.project=$1" --filter "label=com.docker.compose.service=app" | head -n 1)
  [[ -n $container ]] && docker logs --since "$since" "$container" 2>&1
}
errors_of() {
  awk -v pattern="$1" -v source="$2" '
    $0 ~ pattern { if (open) print ""; print "[" source "] " $0; open = 1; next }
    open && /^([[:space:]]|Caused by|\.\.\. )/ { print; next }
    { open = 0 }'
}

backend_project=$(recorded backend-project)
[[ -n $backend_project ]] && app_log "$backend_project" | errors_of ' ERROR |Exception in thread' backend
if [[ $(recorded app-mode) == build ]]; then
  web_project=$(recorded web-project)
  [[ -n $web_project ]] && app_log "$web_project" | errors_of '⨯|Error:' web
else
  [[ -f $LOGS/next-dev.log && $(stat -c %Y "$LOGS/next-dev.log") -ge $since ]] && tail -n 300 "$LOGS/next-dev.log" | errors_of '⨯|Error:' web
fi
exit 0
