# common.sh: shared functions of launch.sh, cleanup.sh, doctor.sh and the helpers. Sourced; never creates resources.
: "${VERIFY_SKILL:=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
: "${VERIFY_RUN_ID:=$(cat "$VERIFY_SKILL/.cache/run-id" 2> /dev/null || echo none)}"
: "${VERIFY_APP:=$(cat "$VERIFY_SKILL/.cache/app-mode" 2> /dev/null || echo dev)}"
ROOT=$(cd "$VERIFY_SKILL/../../.." && pwd)
RUN=$VERIFY_SKILL/.cache/runs/$VERIFY_RUN_ID
LOGS=$VERIFY_SKILL/.cache/logs/$VERIFY_RUN_ID
STACK=$ROOT/local-stack/stack
MARKER=VERIFY_SKIPPIT_WEB_RUN

recorded() { cat "$RUN/$1" 2> /dev/null || true; }
proc_start() { awk '{ print $22 }' "/proc/$1/stat" 2> /dev/null; }
# True while the recorded dev server's process group leader is alive, started when recorded, and carries the run's marker.
dev_alive() {
  local pid start
  read -r pid start 2> /dev/null < "$RUN/dev.pid" || return 1
  [[ "$(proc_start "$pid")" == "$start" ]] && tr '\0' '\n' 2> /dev/null < "/proc/$pid/environ" | grep -qx "$MARKER=$VERIFY_RUN_ID"
}
marked_pids() {
  local proc
  for proc in /proc/[0-9]*; do
    [[ -O $proc ]] && tr '\0' '\n' 2> /dev/null < "$proc/environ" | grep -qx "$MARKER=$VERIFY_RUN_ID" && echo "${proc#/proc/}"
  done
  return 0
}
project_resources() {
  local kind
  for kind in container volume network; do
    docker "$kind" ls -q $([[ $kind == container ]] && echo -a) --filter "label=com.docker.compose.project=$1"
  done
}
running() { docker ps -q --filter "label=com.docker.compose.project=$1" --filter "label=com.docker.compose.service=$2" --filter status=running; }
# probe <label> <command...>: retry a read-only check for up to 30 s, so a loaded machine never fails a drive.
probe() {
  local label=$1 until=$((SECONDS + 30))
  shift
  until "$@" > /dev/null 2>&1; do
    ((SECONDS < until)) || { echo "doctor: FAIL: $label" >&2; return 1; }
    sleep 1
  done
  echo "doctor: ok: $label"
}
