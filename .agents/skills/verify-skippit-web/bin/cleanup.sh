#!/usr/bin/env bash
# cleanup.sh: remove everything the run created (browser sessions, the next dev process group, the web stack and the
# backend stack it started, with their containers, volumes, images and stack files, and the backend worktree of
# VERIFY_BACKEND_REF) and check none of it remains.
# Logs stay in .cache/logs/<run id>/. With no run recorded it exits 0. Safe to repeat after a failure.
set -uo pipefail
source "$(dirname "$0")/common.sh"
[[ -d $RUN ]] || { echo "cleanup: no run $VERIFY_RUN_ID recorded"; exit 0; }
mkdir -p "$LOGS"
status=0
"$VERIFY_SKILL/bin/pw-close" run || status=1

if dev_alive; then
  read -r pid _ < "$RUN/dev.pid"
  kill -TERM -- "-$pid" 2> /dev/null
  for _ in $(seq 20); do dev_alive || break; sleep 0.5; done
fi
for pid in $(marked_pids); do kill -KILL "$pid" 2> /dev/null; done
for _ in $(seq 20); do [[ -z $(marked_pids) ]] && break; sleep 0.5; done
[[ -z $(marked_pids) ]] || { echo "cleanup: processes of run $VERIFY_RUN_ID remain: $(marked_pids | tr '\n' ' ')" >&2; status=1; }

backend=$(recorded backend-dir)
backend_stack=$(recorded backend-stack)
backend_project=$(recorded backend-project)
if [[ -f $RUN/web-stack ]]; then
  dependency=$("$STACK" status --name "$VERIFY_RUN_ID" 2> /dev/null | sed -n 's/^Dependency backend: //p')
  [[ -n $backend || -z $dependency ]] || backend=${dependency%, stack name *}
  [[ -n $backend_stack || -z $dependency ]] || backend_stack=${dependency##*, stack name }
  [[ -n $backend_project || -z $backend_stack ]] || backend_project=$("$backend/local-stack/stack" status --name "$backend_stack" 2> /dev/null | sed -n 's/^Stack \([^ ]*\) of .*/\1/p')
  [[ -z $backend_project ]] || docker logs "$(running "$backend_project" app | head -n 1)" > "$LOGS/backend-app.log" 2>&1
  timeout -k 30 900 "$STACK" compose --name "$VERIFY_RUN_ID" -- down -t 1 >> "$LOGS/stack-destroy.log" 2>&1
  [[ -z $backend_project ]] || timeout -k 30 300 "$backend/local-stack/stack" compose --name "$backend_stack" -- down -t 1 >> "$LOGS/stack-destroy.log" 2>&1
  timeout -k 30 900 "$STACK" destroy --name "$VERIFY_RUN_ID" >> "$LOGS/stack-destroy.log" 2>&1 ||
    { echo "cleanup: local-stack/stack destroy --name $VERIFY_RUN_ID failed; see $LOGS/stack-destroy.log" >&2; status=1; }
  probes=$(docker ps -aq --filter "label=$MARKER=$VERIFY_RUN_ID")
  [[ -z $probes ]] || docker rm -fv $probes > /dev/null
  web_project=$(recorded web-project)
  for project in ${web_project:-skippit-web-$VERIFY_RUN_ID} $backend_project; do
    [[ -z $(project_resources "$project") ]] || { echo "cleanup: Docker resources of $project remain" >&2; status=1; }
  done
  [[ -z $(docker ps -aq --filter "label=$MARKER=$VERIFY_RUN_ID") ]] || { echo "cleanup: origin-probe containers of $VERIFY_RUN_ID remain" >&2; status=1; }
  files=("$ROOT/local-stack/.stack-$VERIFY_RUN_ID".{json,lock,env})
  [[ -n $backend_stack ]] && files+=("$backend/local-stack/.stack-$backend_stack".{json,lock,env})
  ((status)) || rm -f "${files[@]}"
  for file in "${files[@]}"; do [[ ! -e $file ]] || { echo "cleanup: $file remains" >&2; status=1; }; done
fi
worktree=$VERIFY_SKILL/.cache/backend/$VERIFY_RUN_ID
if ((status == 0)) && [[ -d $worktree ]]; then
  git --git-dir="$(git -C "$worktree" rev-parse --path-format=absolute --git-common-dir)" worktree remove --force "$worktree" >> "$LOGS/stack-destroy.log" 2>&1
  [[ ! -d $worktree ]] || { echo "cleanup: backend worktree $worktree remains" >&2; status=1; }
  rm -rf "$VERIFY_SKILL/.cache/passed"
fi
rm -f "$VERIFY_SKILL/.cache/pw-sessions-$VERIFY_RUN_ID"
if ((status)); then
  echo "cleanup: incomplete; the run's record stays in $RUN for a retry" >&2
  exit 1
fi
rm -rf "$RUN" "$VERIFY_SKILL/.cache/auth/$VERIFY_RUN_ID"
echo "cleanup: run $VERIFY_RUN_ID removed; logs in $LOGS"
