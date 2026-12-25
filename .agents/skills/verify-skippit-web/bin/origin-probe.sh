#!/usr/bin/env bash
# origin-probe.sh <value|--unset>...: start a throwaway copy of the run's frontend image (no network, removed on exit)
# once per value, each with SKIPPIT_PUBLIC_API_URL set to it (--unset leaves it unset), request /legal/cookies and print
# one line per value: "<value> -> ok <apiUrl the page embeds>" when the page answers 200, or
# "<value> -> refused <HTTP status> <server log line naming the variable>" when it does not.
# Starts six servers at a time: more at once run out of memory.
# Example: origin-probe.sh https://api.skippit.gr/ http://api.skippit.gr
#   https://api.skippit.gr/ -> ok https://api.skippit.gr
#   http://api.skippit.gr -> refused 500 Error: SKIPPIT_PUBLIC_API_URL must be an HTTPS origin (HTTP only for localhost) ...
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
source "$VERIFY_SKILL/bin/common.sh"
project=$(recorded web-project)
container=$(running "$project" app)
[[ -n $container ]] || { echo "origin-probe.sh: no running app container in $project" >&2; exit 1; }
image=$(docker inspect "$container" --format '{{.Config.Image}}')
name=verify-origin-probe-$$
script='
i=0
for v in "$@"; do
  i=$((i + 1))
  if [ "$v" = --unset ]; then (unset SKIPPIT_PUBLIC_API_URL; HOSTNAME=127.0.0.1 PORT=$((4000 + i)) exec node server.js > /tmp/log$i 2>&1) &
  else (SKIPPIT_PUBLIC_API_URL="$v" HOSTNAME=127.0.0.1 PORT=$((4000 + i)) exec node server.js > /tmp/log$i 2>&1) &
  fi
done
i=0
pids=
for v in "$@"; do
  i=$((i + 1))
  node -e "
    const [port, value, log] = process.argv.slice(1);
    const fs = require(\"fs\");
    (async () => {
      const until = Date.now() + 30000;
      for (;;) {
        try {
          const r = await fetch(\"http://127.0.0.1:\" + port + \"/legal/cookies\");
          const body = await r.text();
          if (r.status === 200) {
            const m = body.match(/\"apiUrl\":\"([^\"]*)\"/);
            console.log(value + \" -> ok \" + (m ? m[1] : \"?\"));
          } else {
            const readError = () => fs.readFileSync(log, \"utf8\").split(\"\\n\").find(l => l.includes(\"SKIPPIT_PUBLIC_API_URL\")) || \"\";
            let line = readError();
            while (!line && Date.now() < until) {
              await new Promise(r => setTimeout(r, 100));
              line = readError();
            }
            if (!line) throw new Error(\"no SKIPPIT_PUBLIC_API_URL error in the server log\");
            console.log(value + \" -> refused \" + r.status + \" \" + line.trim());
          }
          return;
        } catch (e) {
          if (Date.now() > until) { console.log(value + \" -> refused no-answer \" + e.message); return; }
          await new Promise(r => setTimeout(r, 200));
        }
      }
    })();
  " "$((4000 + i))" "$v" /tmp/log$i &
  pids="$pids $!"
done
wait $pids
'
trap 'docker rm -fv "$name" > /dev/null 2>&1 || true' EXIT
while (($#)); do
  docker run --rm --name "$name" --label "$MARKER=$VERIFY_RUN_ID" --network none --memory 1500m --entrypoint sh "$image" -c "$script
kill \$(jobs -p) 2> /dev/null; exit 0" sh "${@:1:6}"
  shift $(($# < 6 ? $# : 6))
done
