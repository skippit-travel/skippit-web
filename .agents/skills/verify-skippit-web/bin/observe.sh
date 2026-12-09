#!/usr/bin/env bash
# observe.sh <path>: save the app's state for a failed step: the snapshot, screenshot and URL of each browser session the
# feature opened, and the last backend response api.sh received.
set -uo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
: "${VERIFY_SESSION:=manual}"
: "${VERIFY_DIR:=$VERIFY_SKILL/.cache/manual/$VERIFY_SESSION}"
: "${VERIFY_RUN_ID:=$(cat "$VERIFY_SKILL/.cache/run-id" 2> /dev/null || echo none)}"
out=${1:?usage: observe.sh <path>}
mkdir -p "$(dirname "$out")"
: > "$out"
while read -r session; do
  name=${session#"$VERIFY_RUN_ID"-}
  VERIFY_SESSION=$name "$VERIFY_SKILL/bin/pw.sh" snapshot --filename="${out%.*}-$name.yml" > /dev/null 2>&1
  VERIFY_SESSION=$name "$VERIFY_SKILL/bin/pw.sh" screenshot --filename="${out%.*}-$name.png" > /dev/null 2>&1
  VERIFY_SESSION=$name "$VERIFY_SKILL/bin/pw.sh" run-code "async page => page.url()" 2> /dev/null | sed -n "1,3s/^/$name url: /p" >> "$out"
done < <(cat "$VERIFY_DIR/pw-sessions" 2> /dev/null)
[[ -f $VERIFY_DIR/api-last.txt ]] && { echo "last api.sh response:"; cat "$VERIFY_DIR/api-last.txt"; } >> "$out"
exit 0
