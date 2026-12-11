#!/usr/bin/env bash
# signin.sh <email> [path]: sign the feature's browser session ($VERIFY_SESSION) in as that account and open the path
# (default /). It opens the session when needed and posts the account's credentials to /authentication/token from the
# page, the call the login form makes, so the browser gets a refresh cookie of its own: the backend replaces the refresh
# token on every refresh, so no two sessions can share one. It returns when a signed-in page answers (the header's
# account menu). Only the auth features drive the login form itself. Use one session per account.
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
source "$VERIFY_SKILL/bin/env.sh"
email=${1:?usage: signin.sh <email> [path]} path=${2:-/}
"$VERIFY_SKILL/bin/pw.sh" open "$WEB/legal/cookies" > /dev/null
js_string() { jq -Rn --arg v "$1" '$v'; }
"$VERIFY_SKILL/bin/pw.sh" run-code "async page => {
  const status = await page.evaluate(async ({ api, username, password }) => {
    const response = await fetch(api + '/authentication/token', { method: 'POST', credentials: 'include',
      headers: { 'Content-Type': 'application/json', 'X-Skippit-Request': '1' },
      body: JSON.stringify({ grant_type: 'client_credentials', username, password, scope: 'token idtoken' }) });
    return response.status;
  }, { api: $(js_string "$PAGE_API"), username: $(js_string "$email"), password: $(js_string "$PASSWORD") });
  if (status !== 200) throw new Error('signin.sh: /authentication/token answered ' + status + ' for ' + $(js_string "$email"));
  await page.goto($(js_string "$WEB$path"));
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null
