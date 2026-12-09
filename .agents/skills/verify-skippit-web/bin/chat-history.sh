#!/usr/bin/env bash
# chat-history.sh <conversation id> <count> <prefix>: insert <count> valid messages "<prefix>-<n>" into the conversation straight into the run's
#   database, oldest first, alternating the senders (participant 1 first, then participant 2), one minute apart and ending an hour ago, status READ.
#   The conversation's last message is left as it is. Prints nothing. A conversation comes with booking.sh create.
# Example: chat-history.sh 2 12 verify-x-history
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
bin=$VERIFY_SKILL/bin
usage='usage: chat-history.sh <conversation id> <count> <prefix>'
id=${1:?$usage} count=${2:?$usage} prefix=${3:?$usage}
read -r first second < <("$bin/db.sh" "select participant1_fk, participant2_fk from msg_conversation where id = $id" | tr '\t' ' ')
for ((n = 1; n <= count; n++)); do
  if ((n % 2)); then sender=$first; else sender=$second; fi
  "$bin/db.sh" "insert into msg_message (id, conversation_fk, sender_fk, content, status, inserted_at) values (nextval('msg_message_seq'), $id, $sender, '$prefix-$n', 'READ', now() - interval '1 hour' - make_interval(mins => $((count - n))))" > /dev/null
done
