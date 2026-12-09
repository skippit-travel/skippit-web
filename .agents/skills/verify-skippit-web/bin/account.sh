#!/usr/bin/env bash
# account.sh create <email> [user|business|admin] [first name] [last name]: register the account through the backend's
#   /authentication/register (role.user or role.business; admin is a user that also gets role.admin in the database),
#   confirm it with the token from its confirmation email in Mailpit, and print its user id. The password is $PASSWORD.
#   An account that already exists is kept as it is (exit 0), so a recipe can run again in the same run.
# account.sh token <email>: print a bearer token for the account, cached per run until a minute before it expires.
# account.sh id <email>: print the account's user id.
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
source "$VERIFY_SKILL/bin/env.sh"
bin=$VERIFY_SKILL/bin
command=${1:?usage: account.sh create|token|id <email> ...} email=${2:?usage: account.sh create|token|id <email> ...}
cache=$VERIFY_SKILL/.cache/auth/$VERIFY_RUN_ID
mkdir -p "$cache"
id_of() { "$bin/db.sh" "select id from skp_user where lower(email) = lower('$email')"; }

case $command in
  id) id=$(id_of); [[ -n $id ]] || { echo "account.sh: no account $email" >&2; exit 1; }; echo "$id" ;;
  token)
    file=$cache/$email.token
    if [[ -s $file ]] && (($(cut -d' ' -f1 "$file") > EPOCHSECONDS + 60)); then cut -d' ' -f2 "$file"; exit 0; fi
    body=$(jq -nc --arg u "$email" --arg p "$PASSWORD" '{grant_type: "client_credentials", username: $u, password: $p, scope: "token idtoken"}')
    response=$("$bin/api.sh" POST /authentication/token "$body")
    token=$(jq -er '.access_token' <<< "$response")
    payload=$(cut -d. -f2 <<< "$token" | tr '_-' '/+')
    while ((${#payload} % 4)); do payload+='='; done
    expires=$(base64 -d <<< "$payload" | jq -r '.exp')
    temporary=$(mktemp "$cache/.token.XXXXXX")
    echo "$expires $token" > "$temporary"
    mv "$temporary" "$file"
    echo "$token"
    ;;
  create)
    role=${3:-user} first=${4:-Verify} last=${5:-Tester}
    existing=$(id_of)
    if [[ -n $existing ]]; then echo "$existing"; exit 0; fi
    case $role in user | admin) code=role.user ;; business) code=role.business ;; *) echo "account.sh: role must be user, business or admin" >&2; exit 2 ;; esac
    body=$(jq -nc --arg e "$email" --arg f "$first" --arg l "$last" --arg p "$PASSWORD" --arg r "$code" \
      '{email: $e, firstName: $f, lastName: $l, password: $p, passwordRepeat: $p, acceptTerms: true, roles: [$r]}')
    # one registration at a time: the backend's media calls compare the details id with the user id, and two
    # registrations that overlap swap those ids (see PROJECT.md, Gotchas)
    flock "$cache/.register.lock" "$bin/api.sh" POST /authentication/register "$body" > /dev/null
    link=$("$bin/mail.sh" link "$email" /auth/verify/)
    token=${link##*/auth/verify/}
    token=${token%%[?#]*}
    "$bin/api.sh" PUT "/authentication/confirm?token=$token" > /dev/null
    id=$(id_of)
    [[ $role != admin ]] || "$bin/db.sh" "insert into skp_user_role_assoc (role_fk, user_fk) values (1, $id) on conflict do nothing" > /dev/null
    rm -f "$cache/$email.token"
    echo "$id"
    ;;
  *) echo "account.sh: unknown command $command" >&2; exit 2 ;;
esac
