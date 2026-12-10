#!/usr/bin/env bash
# pick-dates.sh check <trigger regex> <disabled day> <enabled day>: open the same picker, assert that the first day cannot be picked and the
#   second can, and close it with Escape.
# pick-dates.sh <trigger regex> <from YYYY-MM-DD> <to YYYY-MM-DD>: in the feature's browser session ($VERIFY_SESSION), open the
#   date picker of a product page's availability widget through the button whose name matches the regex (desktop: '^Check-in',
#   phone bar: '^Add dates$'), page forward to the month of each date, click both days, and return once the address carries
#   from and to (the picker pushes them into the query). It waits for from in the address before the second click: the picker reads
#   its value from the address, so a click before that lands on the old range. Calendar day buttons are named like "Sunday, January 10th, 2027" and
#   each month grid like "January 2027". Example: pick-dates.sh '^Check-in' 2027-01-10 2027-01-13
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
mode=pick
[[ ${1:-} != check ]] || { mode=check; shift; }
trigger=${1:?usage: pick-dates.sh [check] <trigger regex> <from> <to>} from=${2:?usage: pick-dates.sh <trigger regex> <from> <to>} to=${3:?usage: pick-dates.sh <trigger regex> <from> <to>}
month() { LC_ALL=C date -d "$1" +'%B %Y'; }
day_pattern() {
  local day suffix
  day=$(LC_ALL=C date -d "$1" +%-d)
  case $day in 1 | 21 | 31) suffix=st ;; 2 | 22) suffix=nd ;; 3 | 23) suffix=rd ;; *) suffix=th ;; esac
  echo ", $(LC_ALL=C date -d "$1" +%B) $day$suffix, $(LC_ALL=C date -d "$1" +%Y)\$"
}
reach_js="async (page, month) => {
    const grid = page.getByRole('grid', { name: month });
    for (let i = 0; i < 24 && !(await grid.isVisible()); i++) await page.getByRole('button', { name: 'Go to the Next Month' }).click();
    await grid.waitFor();
  }"
if [[ $mode == check ]]; then
  "$VERIFY_SKILL/bin/pw.sh" run-code "async page => {
  const reach = $reach_js;
  await page.getByRole('button', { name: new RegExp('$trigger') }).click();
  await reach(page, '$(month "$from")');
  if (!await page.getByRole('button', { name: new RegExp('$(day_pattern "$from")') }).isDisabled()) throw new Error('$from can be picked');
  await reach(page, '$(month "$to")');
  if (!await page.getByRole('button', { name: new RegExp('$(day_pattern "$to")') }).isEnabled()) throw new Error('$to cannot be picked');
  await page.keyboard.press('Escape');
  await page.getByRole('grid').first().waitFor({ state: 'detached' });
}" > /dev/null
  exit 0
fi
"$VERIFY_SKILL/bin/pw.sh" run-code "async page => {
  const pick = async (month, pattern) => {
    const grid = page.getByRole('grid', { name: month });
    for (let i = 0; i < 24 && !(await grid.isVisible()); i++) await page.getByRole('button', { name: 'Go to the Next Month' }).click();
    await grid.waitFor();
    await page.getByRole('button', { name: new RegExp(pattern) }).click();
  };
  await page.getByRole('button', { name: new RegExp('$trigger') }).click();
  await pick('$(month "$from")', '$(day_pattern "$from")');
  await page.waitForFunction(from => new URL(location.href).searchParams.get('from') === from, '$from');
  await pick('$(month "$to")', '$(day_pattern "$to")');
  await page.waitForFunction(([from, to]) => location.search.includes('from=' + from) && location.search.includes('to=' + to), ['$from', '$to']);
}" > /dev/null
