#!/usr/bin/env bash
# launch.sh: start or reuse the run's environment: a named local stack of this checkout (local-stack/stack up --stubs),
# which starts the backend's own named stack (Spring, PostgreSQL, MinIO, Mailpit and the fakes of Nausys, Braintree,
# Google, Facebook and X) from the skippit-backend clone next to this repo, or with VERIFY_BACKEND_REF=<branch> at the
# run's first call from a detached worktree of origin/<branch> in .cache/backend/<run id>. With VERIFY_APP=build the frontend runs as the
# stack's production container (--app); with VERIFY_APP=dev it runs as `next dev` on the host, with the stack's values.
# A second call runs `stack up` again: Docker rebuilds and recreates only the images whose files changed (frontend
# source, or the backend clone's source), and with VERIFY_APP=dev a running next dev is restarted,
# unless VERIFY_KEEP_APP=1 (every changed file is a recipe or under a line of reloads).
# Then bin/seed.sh adds the baseline reference data (fixture admin, Greece, Cyclades, Lavrio) when missing.
set -euo pipefail
source "$(dirname "$0")/common.sh"
mkdir -p "$RUN" "$LOGS"
cd "$ROOT"
echo "$VERIFY_APP" > "$RUN/app-mode"

if [[ $VERIFY_APP == dev ]]; then
  [[ -d node_modules/next ]] || corepack yarn install --immutable >> "$LOGS/yarn-install.log" 2>&1 ||
    { tail -n 20 "$LOGS/yarn-install.log" >&2; exit 1; }
fi

worktree=$VERIFY_SKILL/.cache/backend/$VERIFY_RUN_ID
ref=${VERIFY_BACKEND_REF:-}
if [[ -n $ref ]]; then
  if [[ ( -f $RUN/web-stack || -d $worktree ) && $(recorded backend-ref) != "$ref" ]]; then
    echo "launch: run $VERIFY_RUN_ID already uses another backend; run 'verify down', then 'verify up' with VERIFY_BACKEND_REF=$ref" >&2
    exit 1
  fi
  if [[ ! -d $worktree ]]; then
    clone=$(backend_clone)
    git -C "$clone" fetch -q --no-write-fetch-head origin "$ref"
    rm -rf "$VERIFY_SKILL/.cache/passed" # those features passed on another backend
    echo "$ref" > "$RUN/backend-ref"
    git -C "$clone" worktree add -q --detach "$worktree" "origin/$ref"
  fi
fi
use=()
if [[ -d $worktree ]]; then
  use=(--use "backend=$worktree")
  echo "launch: backend at $(git -C "$worktree" rev-parse --short HEAD) of $(recorded backend-ref)"
fi

export SKIPPIT_NAUSYS_BOOKINGS_ENABLED=true # off in production: here the yachts are booked at the backend's fake Nausys

app=()
[[ $VERIFY_APP == build ]] && app=(--app)
echo "$VERIFY_RUN_ID" > "$RUN/web-stack"
echo "launch: local-stack/stack up ${app[*]} ${use[*]} --stubs --name $VERIFY_RUN_ID"
timeout -k 30 1800 "$STACK" up "${app[@]}" "${use[@]}" --stubs --name "$VERIFY_RUN_ID" >> "$LOGS/stack-up.log" 2>&1 || # slow: a first start builds the frontend and backend images
  { tail -n 30 "$LOGS/stack-up.log" >&2; exit 1; }
status=$("$STACK" status --name "$VERIFY_RUN_ID")
dependency=$(sed -n 's/^Dependency backend: //p' <<< "$status")
backend=${dependency%, stack name *} backend_stack=${dependency##*, stack name }
[[ -n $dependency && -x $backend/local-stack/stack ]] || { echo "launch: local-stack/stack status names no backend stack" >&2; exit 1; }
echo "$backend" > "$RUN/backend-dir"
echo "$backend_stack" > "$RUN/backend-stack"
sed -n 's/^Stack \([^ ]*\) of .*/\1/p' <<< "$status" > "$RUN/web-project"
backend_status=$("$backend/local-stack/stack" status --name "$backend_stack")
sed -n 's/^Stack \([^ ]*\) of .*/\1/p' <<< "$backend_status" > "$RUN/backend-project"
"$STACK" env --name "$VERIFY_RUN_ID" | grep -E '^[A-Z_][A-Z0-9_]*=' |
  while IFS= read -r line; do printf '%s=%q\n' "${line%%=*}" "${line#*=}"; done > "$RUN/stack.env.$$"
mv "$RUN/stack.env.$$" "$RUN/stack.env"
source "$RUN/stack.env"

if [[ $VERIFY_APP == dev && -z ${VERIFY_KEEP_APP:-} ]] && dev_alive; then
  read -r pid _ < "$RUN/dev.pid"
  kill -TERM -- "-$pid" 2> /dev/null
  for _ in $(seq 20); do dev_alive || break; sleep 0.5; done
  dev_alive && { echo "launch: the previous next dev did not stop" >&2; exit 1; }
fi
if [[ $VERIFY_APP == dev ]] && ! dev_alive; then
  echo "launch: starting next dev on port $WEB_PORT"
  export "$MARKER=$VERIFY_RUN_ID" # the marker is there from the fork on: detach takes a moment to reach env, and dev_alive reads the marker at once
  mapfile -t vars < <("$STACK" env --name "$VERIFY_RUN_ID" | grep -E '^[A-Z_][A-Z0-9_]*=')
  (exec setsid "$VERIFY_SKILL/bin/detach" env NEXT_TELEMETRY_DISABLED=1 "${vars[@]}" \
    node node_modules/next/dist/bin/next dev --port "$WEB_PORT" --hostname localhost) >> "$LOGS/next-dev.log" 2>&1 < /dev/null &
  echo "$! $(proc_start $!)" > "$RUN/dev.pid"
fi

until=$((SECONDS + 300))
page_ready() {
  local out
  out=$(curl -fsS --max-time 60 "$SKIPPIT_WEB_URL/") && grep -q '__NEXT_DATA__' <<< "$out" &&
    out=$(curl -fsS --max-time 10 "$BACKEND_SKIPPIT_API_URL/api/commons/languages") && grep -q '"code"' <<< "$out"
}
until page_ready 2> /dev/null; do # slow: next dev compiles the home page on its first request
  ((SECONDS < until)) || { echo "launch: the home page at $SKIPPIT_WEB_URL or the backend's /api/commons/languages did not answer within 300 s; logs in $LOGS" >&2; exit 1; }
  [[ $VERIFY_APP != dev ]] || dev_alive || { echo "launch: next dev exited:" >&2; tail -n 20 "$LOGS/next-dev.log" >&2; exit 1; }
  sleep 0.5
done
"$VERIFY_SKILL/bin/seed.sh"
export VERIFY_SESSION=readiness VERIFY_DIR="$RUN/readiness"
"$VERIFY_SKILL/bin/signin.sh" verify-fixture-admin@example.com /admin/settings
"$VERIFY_SKILL/bin/pw-close" feature
echo "launch: run $VERIFY_RUN_ID ready ($VERIFY_APP): $SKIPPIT_WEB_URL, backend $BACKEND_SKIPPIT_API_URL"
