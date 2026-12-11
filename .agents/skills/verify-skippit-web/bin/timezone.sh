#!/usr/bin/env bash
# timezone.sh <time zone>: put the open page of the feature's browser session ($VERIFY_SESSION) in that time zone, also after it
#   navigates. Call it after signin.sh or pw.sh open, then load a page.
# Example: timezone.sh America/Los_Angeles
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
zone=${1:?usage: timezone.sh <time zone>}
"$VERIFY_SKILL/bin/pw.sh" run-code "async page => {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setTimezoneOverride', { timezoneId: '$zone' });
  const shown = await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  if (shown !== '$zone') throw new Error('timezone.sh: the page is in ' + shown + ', not $zone');
}" > /dev/null
