# Use the home page search widget to choose skippers or yachts, dates, a marina and a boat type, and open the matching result page.
# touches: src/components/public/search/search-widget.tsx src/hooks/search-hooks.ts
# covers: /
# expects: the widget opens with Skippers selected and Yachts not (search-widget.tsx: SearchWidget) -> Open home
# expects: a hint about searching a week (the home search hint button) sits beside the product switch (search-widget.tsx: SearchWidget, home.search.hint) -> Open home
# expects: empty fields show their placeholders in the muted style (search-widget.tsx: valueClass) -> Open home
# expects: the boat type menu offers Any boat, Sailboat and Motorboat and starts on Any boat (search-widget.tsx: SearchWidget) -> Open home
# expects: Search without dates opens the date calendar and stays on the home page (search-widget.tsx: submit) -> Search without dates
# expects: past days cannot be picked (search-widget.tsx: SearchWidget) -> Search without dates
# expects: picking only a check-in date keeps the calendar open and does not open the marina panel (search-widget.tsx: onDatesChange; date-range-picker.tsx: onSelect) -> Pick check-in only
# expects: picking the check-out date shows both dates and opens the marina panel when no marina is chosen (search-widget.tsx: onDatesChange; date-range-picker.tsx: onSelect) -> Pick check-out
# expects: the marina panel takes focus when the calendar closes instead of returning it to a date button (search-widget.tsx: onDatesClosed) -> Pick check-out
# expects: the marina panel searches marinas and says No marina matches when none fits (search-widget.tsx: SearchWidget) -> Search marinas
# expects: choosing a marina after both dates shows its name in the filled style and moves focus to the boat type button (search-widget.tsx: onLocationChange, search-widget.tsx: onWhereClosed, search-widget.tsx: valueClass) -> Choose marina
# expects: Search with dates and a marina and Any boat opens the skipper results with the dates as yyyy-MM-dd and the marina code (search-widget.tsx: submit, search-widget.tsx: useSearch, search-hooks.ts: useSearch) -> Search skippers
# expects: Any boat leaves the boat type out of the results address (search-widget.tsx: submit) -> Search skippers
# expects: the widget sends no sort, language or price filter to the results address (search-hooks.ts: useSearch) -> Search skippers
# expects: dates in the home address fill the Check-in and Check-out buttons (search-widget.tsx: SearchWidget, search-hooks.ts: useSearchFilters) -> Open home with dates
# expects: Search with dates but no marina opens the marina panel and stays on the home page (search-widget.tsx: submit) -> Search without marina
# expects: choosing a boat type closes the menu, shows it on the boat type button and marks it checked when the menu opens again (search-widget.tsx: SearchWidget) -> Boat type before marina
# expects: choosing a marina after a boat type was chosen leaves focus on the marina button (search-widget.tsx: onLocationChange, search-widget.tsx: onWhereClosed) -> Boat type before marina
# expects: the Yachts button switches the product and hides the boat type menu, which only skippers have (search-widget.tsx: SearchWidget) -> Search yachts
# expects: Search on Yachts opens the yacht results with the dates and the marina, and leaves out a boat type chosen for skippers (search-widget.tsx: submit, search-hooks.ts: useSearch) -> Search yachts
# expects: choosing a marina after both dates on Yachts leaves focus on the marina button (search-widget.tsx: onLocationChange, search-widget.tsx: onWhereClosed) -> Yacht marina focus
# expects: choosing a marina before any date leaves focus off the boat type button (search-widget.tsx: onLocationChange, search-widget.tsx: onWhereClosed) -> Marina before dates
# expects: picking both dates after a marina does not open the marina panel and returns focus to a date button (search-widget.tsx: onDatesChange, search-widget.tsx: onDatesClosed) -> Marina before dates

export LC_ALL=C
lab() {
  local day suffix
  day=$(date -d "+$1 days" +%-d)
  case $day in 1 | 21 | 31) suffix=st ;; 2 | 22) suffix=nd ;; 3 | 23) suffix=rd ;; *) suffix=th ;; esac
  date -d "+$1 days" "+%A, %B $day$suffix, %Y"
}
from_label=$(lab 10)
to_label=$(lab 14)
from=$(date -d "+10 days" +%F)
to=$(date -d "+14 days" +%F)
from_text=$(date -d "+10 days" "+%-d %b %Y")
to_text=$(date -d "+14 days" "+%-d %b %Y")
today_label="Today, $(lab 0)"

ready="await page.getByRole('link', { name: 'Lavrio' }).waitFor(); await page.waitForFunction(() => !document.querySelector('div.fixed.inset-0:has(> svg.animate-spin)'));"
at_url() { echo "await page.waitForFunction(expected => location.pathname + decodeURIComponent(location.search) === expected, '$1');"; }

step "Open home" "Open the home page; Skippers is selected, the hint shows, the fields show placeholders and the boat type menu offers Any boat, Sailboat and Motorboat."
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  $ready
  await page.getByRole('button', { name: 'Skippers', pressed: true }).waitFor();
  await page.getByRole('button', { name: 'Yachts', pressed: false }).waitFor();
  await page.getByText('Search a week to see who is free and what they charge.').waitFor();
  const whereValue = page.getByRole('button', { name: /^Where/ }).locator('span').nth(1);
  if ((await whereValue.innerText()) !== 'Choose a departure marina') throw new Error('Where placeholder missing');
  if (!(await whereValue.getAttribute('class')).includes('text-muted')) throw new Error('empty Where is not muted');
  if ((await page.getByRole('button', { name: /^Check-in/ }).innerText()) !== 'Check-in\nAdd date') throw new Error('Check-in placeholder missing');
  if ((await page.getByRole('button', { name: /^Check-out/ }).innerText()) !== 'Check-out\nAdd date') throw new Error('Check-out placeholder missing');
  const licence = page.getByRole('button', { name: /^Type of boat/ });
  if ((await licence.innerText()) !== 'Type of boat\nAny boat') throw new Error('boat type button shows ' + (await licence.innerText()));
  await licence.click();
  const items = page.getByRole('menuitemradio');
  await items.first().waitFor();
  const options = await items.allInnerTexts();
  if (options.join('|') !== 'Any boat|Sailboat|Motorboat') throw new Error('boat types are ' + options.join('|'));
  if ((await page.getByRole('menuitemradio', { checked: true }).innerText()) !== 'Any boat') throw new Error('boat type does not start on Any boat');
  await page.keyboard.press('Escape');
  await page.getByRole('menu').waitFor({ state: 'detached' });
}" > /dev/null

step "Search without dates" "Choose Search with no dates; the calendar opens with past days unavailable and the page stays on the home page."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.getByRole('grid').first().waitFor();
  await page.getByRole('button', { name: 'Go to the Previous Month' }).waitFor();
  if (!(await page.getByRole('button', { name: 'Go to the Previous Month' }).isDisabled())) throw new Error('past months can be browsed');
  if (!(await page.getByRole('button', { name: '$today_label', exact: true }).isEnabled())) throw new Error('today cannot be picked');
  if (await page.getByRole('listbox', { name: 'Suggestions' }).count()) throw new Error('marina panel opened');
  const path = await page.evaluate(() => location.pathname + location.search);
  if (path !== '/') throw new Error('left the home page: ' + path);
}" > /dev/null

step "Pick check-in only" "Pick a check-in date; the calendar stays open and the marina panel does not open."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: '$from_label', exact: true }).click();
  await page.getByRole('button', { name: '$to_label', exact: true }).waitFor();
  if (await page.getByRole('listbox', { name: 'Suggestions' }).count()) throw new Error('marina panel opened after one date');
  if ((await page.getByRole('dialog').count()) !== 1) throw new Error('the calendar is not the only open panel');
}" > /dev/null

step "Pick check-out" "Pick the check-out date; the marina panel opens with its search box focused and both dates show on the date buttons."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: '$to_label', exact: true }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).waitFor();
  await page.getByRole('grid').first().waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.activeElement.tagName === 'INPUT' && !!document.activeElement.closest('[role=dialog]'));
  const inText = await page.getByRole('button', { name: /^Check-in/ }).innerText();
  const outText = await page.getByRole('button', { name: /^Check-out/ }).innerText();
  if (inText !== 'Check-in\n$from_text' || outText !== 'Check-out\n$to_text') throw new Error('date buttons show ' + inText + ' / ' + outText);
}" > /dev/null

step "Search marinas" "Type a name no marina has, then part of Lavrio; the panel says No marina matches, then offers Lavrio."
pw.sh run-code "async page => {
  const box = page.getByRole('dialog').getByRole('combobox');
  if ((await box.getAttribute('placeholder')) !== 'Search marinas') throw new Error('search box has no Search marinas placeholder');
  await box.fill('zzzz');
  await page.getByText('No marina matches').waitFor();
  await box.fill('lav');
  await page.getByRole('option', { name: 'Lavrio' }).waitFor();
  await page.getByText('No marina matches').waitFor({ state: 'detached' });
}" > /dev/null

step "Choose marina" "Choose Lavrio; the panel closes, the Where button shows Lavrio in the filled style and focus lands on the boat type button."
pw.sh run-code "async page => {
  await page.getByRole('option', { name: 'Lavrio' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.activeElement.tagName === 'BUTTON' && document.activeElement.textContent.startsWith('Type of boat'));
  const whereValue = page.getByRole('button', { name: /^Where/ }).locator('span').nth(1);
  if ((await whereValue.innerText()) !== 'Lavrio') throw new Error('Where does not show Lavrio');
  if (!(await whereValue.getAttribute('class')).includes('text-body')) throw new Error('filled Where is not in the body style');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/widget-filled.png" > /dev/null

step "Search skippers" "Choose Search; the skipper results open with the dates, the marina code and no boat type, sort, language or price."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  $(at_url "/search?from=$from&to=$to&locations=LAV")
}" > /dev/null

step "Open home with dates" "Open the home page with from and to in the address; the date buttons show those dates."
pw.sh run-code "async page => {
  await page.goto('$WEB/?from=$from&to=$to');
  $ready
  await page.getByRole('button', { name: /^Check-in/ }).filter({ hasText: '$from_text' }).waitFor();
  await page.getByRole('button', { name: /^Check-out/ }).filter({ hasText: '$to_text' }).waitFor();
}" > /dev/null

step "Search without marina" "Choose Search with dates and no marina; the marina panel opens and the page stays on the home page."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).waitFor();
  const path = await page.evaluate(() => location.pathname + location.search);
  if (path !== '/?from=$from&to=$to') throw new Error('the address changed to ' + path);
}" > /dev/null

step "Boat type before marina" "Close the marina panel and choose Sailboat from the boat type menu; the menu closes, the button shows Sailboat and the reopened menu marks it. Then choose Lavrio; focus returns to the Where button, not the boat type button."
pw.sh run-code "async page => {
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  const licence = page.getByRole('button', { name: /^Type of boat/ });
  await licence.click();
  await page.getByRole('menuitemradio', { name: 'Sailboat' }).click();
  await page.getByRole('menu').waitFor({ state: 'detached' });
  if ((await licence.innerText()) !== 'Type of boat\nSailboat') throw new Error('boat type button shows ' + (await licence.innerText()));
  await licence.click();
  await page.getByRole('menuitemradio', { name: 'Sailboat', checked: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/boat-type-menu.png" > /dev/null
pw.sh run-code "async page => {
  await page.keyboard.press('Escape');
  await page.getByRole('menu').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: /^Where/ }).click();
  await page.getByRole('option', { name: 'Lavrio' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.activeElement.tagName === 'BUTTON' && document.activeElement.textContent.startsWith('Where'));
}" > /dev/null

step "Search yachts" "Choose Yachts; the boat type menu is gone. Search opens the yacht results with the dates and the marina, without the Sailboat type chosen for skippers."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Yachts' }).click();
  await page.getByRole('button', { name: 'Yachts', pressed: true }).waitFor();
  await page.getByRole('button', { name: 'Skippers', pressed: false }).waitFor();
  await page.getByRole('button', { name: /^Type of boat/ }).waitFor({ state: 'detached' });
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/widget-yachts.png" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  $(at_url "/search/yachts?from=$from&to=$to&locations=LAV")
}" > /dev/null

step "Yacht marina focus" "On a fresh home page choose Yachts and both dates, then Lavrio; the panel closes and focus returns to the Where button."
pw.sh run-code "async page => {
  await page.goto('$WEB/');
  $ready
  await page.getByRole('button', { name: 'Yachts' }).click();
  await page.getByRole('button', { name: 'Yachts', pressed: true }).waitFor();
  await page.getByRole('button', { name: /^Check-in/ }).click();
  await page.getByRole('button', { name: '$from_label', exact: true }).click();
  await page.getByRole('button', { name: '$to_label', exact: true }).click();
  await page.getByRole('option', { name: 'Lavrio' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.activeElement.tagName === 'BUTTON' && document.activeElement.textContent.startsWith('Where'));
}" > /dev/null

step "Marina before dates" "On a fresh home page choose Lavrio first, then both dates; focus stays off the boat type button, the marina panel stays closed and focus returns to a date button."
pw.sh run-code "async page => {
  await page.goto('$WEB/');
  $ready
  await page.getByRole('button', { name: /^Where/ }).click();
  await page.getByRole('option', { name: 'Lavrio' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.activeElement.tagName === 'BUTTON' && document.activeElement.textContent.startsWith('Where'));
  await page.getByRole('button', { name: /^Check-in/ }).click();
  await page.getByRole('button', { name: '$from_label', exact: true }).click();
  await page.getByRole('button', { name: '$to_label', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.activeElement.tagName === 'BUTTON' && document.activeElement.textContent.startsWith('Check-'));
  if (await page.getByRole('listbox', { name: 'Suggestions' }).count()) throw new Error('marina panel opened although a marina is chosen');
}" > /dev/null
