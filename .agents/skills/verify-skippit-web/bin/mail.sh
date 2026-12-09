#!/usr/bin/env bash
# mail.sh link <to-address> <path-fragment>: wait up to 30 s for an email to that address in the run's Mailpit, and print
#   the first link in its HTML whose path contains the fragment, such as /auth/verify/ or /auth/forgot/change.
# mail.sh text <to-address>: wait for the newest email to that address and print its subject and plain text.
# mail.sh count <to-address>: print how many emails that address received.
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
source "$VERIFY_SKILL/bin/env.sh"
command=${1:?usage: mail.sh link|text|count <to-address> [path-fragment]} to=${2:?usage: mail.sh link|text|count <to-address> [path-fragment]}
search() { curl -fsS --max-time 10 -G "$MAIL/api/v1/search" --data-urlencode "query=to:\"$to\""; }
if [[ $command == count ]]; then search | jq -r '.messages_count'; exit 0; fi
until=$((SECONDS + 30))
until id=$(search | jq -er '.messages[0].ID'); do
  ((SECONDS < until)) || { echo "mail.sh: no email to $to in Mailpit ($MAIL) within 30 s" >&2; exit 1; }
  sleep 0.5
done
message=$(curl -fsS --max-time 10 "$MAIL/api/v1/message/$id")
case $command in
  text) jq -r '"Subject: " + .Subject, .Text' <<< "$message" ;;
  link)
    fragment=${3:?usage: mail.sh link <to-address> <path-fragment>}
    links=$(jq -r '.HTML + "\n" + .Text' <<< "$message" | grep -oE 'https?://[^"<> ]+' | sed 's/&amp;/\&/g')
    link=$(grep -F -- "$fragment" <<< "$links" | head -n 1 || true)
    [[ -n $link ]] || { echo "mail.sh: the newest email to $to ($(jq -r .Subject <<< "$message")) has no link containing $fragment; links: $links" >&2; exit 1; }
    echo "$link"
    ;;
  *) echo "mail.sh: unknown command $command" >&2; exit 2 ;;
esac
