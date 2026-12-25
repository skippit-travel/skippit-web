# Narrow the skipper and yacht results with the filter bar: sort, dates, place, licence or boat type, guests, languages and price, and clear them.
# touches: src/components/public/search/search-layout.tsx src/hooks/search-hooks.ts src/components/general/places/place-picker.tsx src/hooks/use-place-search.ts
# covers: /search, /search/yachts
# expects: Filters opens a panel with Default sort, no dates, Where on Anywhere, no boat type or language ticked and an empty price range headed Price per day (search-layout.tsx: SearchLayout) -> Open filters
# expects: switching products keeps the dates and place but drops the product filters (search-layout.tsx: SearchLayout) -> Clear filters
# expects: the sort offers Default, Price cheap first and Price expensive first (search-hooks.ts: useSearchOptions) -> Open filters
# expects: Type of boat lists Sailboat and Motorboat (search-hooks.ts: useSearchOptions) -> Open filters
# expects: Where opens a place search that offers Anywhere first and the places with supply, each with its parent places (place-picker.tsx: PlacePicker, onOpen; use-place-search.ts: usePlaceSearch) -> Open filters
# expects: Languages lists the backend's languages (search-hooks.ts: useSearchOptions, search-layout.tsx: SearchLayout) -> Open filters
# expects: Show results with untouched filters pushes only the default sort (search-layout.tsx: onSubmit, useSearch, search-hooks.ts: useSearch) -> Submit defaults
# expects: empty prices, no dates, Anywhere and empty lists are left out of the address (search-hooks.ts: useSearch) -> Submit defaults
# expects: Show results pushes the chosen sort, dates as yyyy-MM-dd, the place ref, every ticked boat type and language, and a minimum and maximum price into the address (search-layout.tsx: onSubmit, search-hooks.ts: useSearch) -> Submit every filter
# expects: after the address changes the form shows the same filters, with the place's name read from its ref (search-layout.tsx: SearchLayout, search-hooks.ts: useSearchFilters, search-hooks.ts: parseSearchFilters; use-place-search.ts: usePlace) -> Filters from the address
# expects: a single boat type, language and place in the address are read as one-item lists and a lone minimum price leaves the maximum empty (search-hooks.ts: parseSearchFilters, search-hooks.ts: asList, search-hooks.ts: useSearchFilters) -> Single values
# expects: a minimum alone adds only priceFrom (search-hooks.ts: useSearch) -> Single values
# expects: a maximum alone adds only priceTo (search-hooks.ts: useSearch) -> Maximum price only
# expects: with both dates the price range is headed Trip total, choosing dates on an undated search empties the price range so the old limits are not sent, and new dates on a dated search keep the trip total limits (search-layout.tsx: SearchLayout, onDatesChange) -> Price basis
# expects: Clear filters keeps the place and the dates and drops the sort, the price and the other filters (search-layout.tsx: SearchLayout) -> Clear filters
# expects: on the yacht results Show results stays on the yacht page (search-hooks.ts: useSearch, search-layout.tsx: SearchLayout) -> Yacht results
# expects: the yacht results offer no Type of boat or Languages filter, which only skippers have (search-layout.tsx: SearchLayout) -> Yacht results
# expects: the yacht results offer Guests and a Boat type list of the backend's yacht categories, and Show results pushes the guests and ticked boat types (search-layout.tsx: SearchLayout, search-hooks.ts: useSearchOptions, search-hooks.ts: useSearch) -> Yacht results
# expects: the price range of an undated yacht search is headed Price per week (search-layout.tsx: SearchLayout) -> Yacht results
# expects: licence types and languages in a yacht results address are dropped by Show results (search-hooks.ts: parseSearchFilters, search-hooks.ts: useSearch) -> Yacht results
# expects: a place search with no match says No place matches and drops Anywhere (place-picker.tsx: PlacePicker) -> Hide empty options
# expects: the Languages group is left out when the backend has no languages (search-layout.tsx: SearchLayout) -> Hide empty options
# expects: on a phone the filter form is hidden behind the Filters button (the public search filters toggle button) that opens it (search-layout.tsx: SearchLayout, onTogglePanel) -> Phone filters toggle
# expects: Show results on a phone closes the filter form (search-layout.tsx: onSubmit) -> Phone filters toggle
# expects: Clear filters on a phone closes the filter form too (search-layout.tsx: SearchLayout) -> Phone filters toggle

export LC_ALL=C
prefix=verify-sfs-$((EPOCHSECONDS % 100000))
lavrio=$(place.sh ref Lavrio)
cleanup() { skipper.sh delete "$prefix" > /dev/null || true; yacht.sh delete "$prefix-yacht" > /dev/null 2>&1 || true; }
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
from_text=$(date -d "+10 days" "+%-d %b")
to_text=$(date -d "+14 days" "+%-d %b")

where="page.getByRole('button', { name: /^Where/ })"
choose_lavrio="await $where.click(); await page.getByPlaceholder('Search islands, regions and marinas').fill('Lavr'); await page.getByRole('listbox').getByRole('option', { name: 'Lavrio Attica, Greece', exact: true }).click();"
ready="await $where.waitFor(); await page.getByRole('button', { name: 'Filters', exact: true }).click(); await page.waitForFunction(() => !document.querySelector('div.fixed.inset-0:has(> svg.animate-spin)'));"
at_url() { echo "await page.waitForFunction(expected => location.pathname + decodeURIComponent(location.search) === expected, '$1');"; }

step "Open filters" "Open /search and choose Filters; the form shows Default sort, empty dates, Where on Anywhere, nothing ticked and an empty price range headed Price per day; Where offers Anywhere first and Lavrio with its region."
cleanup
skipper.sh create "$prefix" > /dev/null
yacht.sh create "$prefix-yacht" > /dev/null
pw.sh open "$WEB/search" > /dev/null
pw.sh run-code "async page => {
  $ready
  const sort = page.getByRole('combobox', { name: 'Sort by' });
  if ((await sort.locator('option').allInnerTexts()).join('|') !== 'Default|Price cheap first|Price expensive first') throw new Error('sort options are wrong');
  if ((await sort.inputValue()) !== 'insertedAt:ASC') throw new Error('sort does not start on Default');
  await page.getByRole('button', { name: 'Any date' }).waitFor();
  await $where.filter({ hasText: 'Anywhere' }).waitFor();
  await $where.click();
  if ((await page.getByRole('listbox').getByRole('option').first().innerText()) !== 'Anywhere') throw new Error('Anywhere is not the first place');
  if ((await page.getByRole('listbox').getByRole('option', { name: 'Lavrio Attica, Greece', exact: true }).innerText()) !== 'Lavrio\nAttica, Greece') throw new Error('Lavrio shows as ' + await page.getByRole('listbox').getByRole('option', { name: 'Lavrio Attica, Greece', exact: true }).innerText());
  await page.screenshot({ path: '$EVIDENCE/place-picker.png' });
  await page.keyboard.press('Escape');
  const boats = page.getByRole('group', { name: 'Type of boat' }).getByRole('checkbox');
  const boatNames = await boats.evaluateAll(boxes => boxes.map(box => box.parentElement.textContent.trim()));
  if (boatNames.join('|') !== 'Sailboat|Motorboat') throw new Error('boat types are ' + boatNames.join('|'));
  const languages = page.getByRole('group', { name: 'Languages' }).getByRole('checkbox');
  if ((await languages.count()) < 2) throw new Error('languages are missing');
  if (!(await page.getByRole('group', { name: 'Languages' }).getByRole('checkbox', { name: 'English' }).count())) throw new Error('English is missing');
  for (const box of [...(await boats.all()), ...(await languages.all())]) if (await box.isChecked()) throw new Error('a box is ticked at the start');
  if ((await page.getByRole('spinbutton', { name: 'Min (€)' }).inputValue()) !== '') throw new Error('minimum is not empty');
  if ((await page.getByRole('spinbutton', { name: 'Max (€)' }).inputValue()) !== '') throw new Error('maximum is not empty');
  await page.getByRole('group', { name: 'Price per day' }).waitFor();
  if (await page.getByRole('group', { name: 'Boat type' }).count()) throw new Error('the skipper results offer yacht boat types');
  if (await page.getByRole('spinbutton', { name: 'Guests' }).count()) throw new Error('the skipper results offer Guests');
  if (await page.getByRole('button', { name: 'Filters', exact: true }).getAttribute('aria-expanded') !== 'true') throw new Error('the filters are not open');
}" > /dev/null

step "Submit defaults" "Choose Show results without changing anything; the address gains only the default sort."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Show results' }).click();
  $(at_url "/search?sort=insertedAt:ASC")
}" > /dev/null

step "Submit every filter" "Set sort, dates, marina, both boat types, two languages and a price of 50 to 400, then Show results; the address carries each filter."
pw.sh run-code "async page => {
  $ready
  await page.getByRole('combobox', { name: 'Sort by' }).selectOption('price:DESC');
  await page.getByRole('button', { name: 'Any date' }).click();
  await page.getByRole('button', { name: '$from_label', exact: true }).click();
  await page.getByRole('button', { name: '$to_label', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('group', { name: 'Trip total' }).waitFor();
  $choose_lavrio
  await page.getByRole('checkbox', { name: 'Sailboat' }).check();
  await page.getByRole('checkbox', { name: 'Motorboat' }).check();
  await page.getByRole('checkbox', { name: 'English' }).check();
  await page.getByRole('checkbox', { name: 'Greek' }).check();
  await page.getByRole('spinbutton', { name: 'Min (€)' }).fill('50');
  await page.getByRole('spinbutton', { name: 'Max (€)' }).fill('400');
  await page.getByRole('button', { name: 'Show results' }).click();
  $(at_url "/search?sort=price:DESC&from=$from&to=$to&place=$lavrio&licenceTypes=SAILBOAT&licenceTypes=POWERBOAT&languages=lang.english&languages=lang.greek&priceFrom=50&priceTo=400")
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/filters-submitted.png" > /dev/null

step "Filters from the address" "After the address changed, the form shows every filter; reload and it still does."
pw.sh run-code "async page => {
  const shows = async () => {
    $ready
    if ((await page.getByRole('combobox', { name: 'Sort by' }).inputValue()) !== 'price:DESC') throw new Error('sort is not Expensive first');
    await page.getByRole('button', { name: '$from_text – $to_text' }).waitFor();
    await $where.filter({ hasText: 'Lavrio' }).waitFor();
    for (const name of ['Sailboat', 'Motorboat', 'English', 'Greek']) if (!(await page.getByRole('checkbox', { name }).isChecked())) throw new Error(name + ' is not ticked');
    if (await page.getByRole('checkbox', { name: 'Spanish' }).isChecked()) throw new Error('Spanish is ticked');
    if ((await page.getByRole('spinbutton', { name: 'Min (€)' }).inputValue()) !== '50') throw new Error('minimum is not 50');
    if ((await page.getByRole('spinbutton', { name: 'Max (€)' }).inputValue()) !== '400') throw new Error('maximum is not 400');
  };
  await shows();
  await page.reload();
  await shows();
}" > /dev/null

step "Single values" "Open /search with one place, boat type and language and a minimum of 20; the form shows them, the maximum stays empty, and Show results adds priceFrom only."
pw.sh run-code "async page => {
  await page.goto('$WEB/search?place=$lavrio&licenceTypes=POWERBOAT&languages=lang.german&priceFrom=20');
  $ready
  await $where.filter({ hasText: 'Lavrio' }).waitFor();
  if (!(await page.getByRole('checkbox', { name: 'Motorboat' }).isChecked())) throw new Error('Motorboat is not ticked');
  if (await page.getByRole('checkbox', { name: 'Sailboat' }).isChecked()) throw new Error('Sailboat is ticked');
  if (!(await page.getByRole('checkbox', { name: 'German' }).isChecked())) throw new Error('German is not ticked');
  if ((await page.getByRole('spinbutton', { name: 'Min (€)' }).inputValue()) !== '20') throw new Error('minimum is not 20');
  if ((await page.getByRole('spinbutton', { name: 'Max (€)' }).inputValue()) !== '') throw new Error('maximum is not empty');
  await page.getByRole('button', { name: 'Show results' }).click();
  $(at_url "/search?sort=insertedAt:ASC&place=$lavrio&licenceTypes=POWERBOAT&languages=lang.german&priceFrom=20")
}" > /dev/null

step "Maximum price only" "Open /search with a maximum of 300; the minimum stays empty and Show results adds priceTo only."
pw.sh run-code "async page => {
  await page.goto('$WEB/search?priceTo=300');
  $ready
  if ((await page.getByRole('spinbutton', { name: 'Min (€)' }).inputValue()) !== '') throw new Error('minimum is not empty');
  if ((await page.getByRole('spinbutton', { name: 'Max (€)' }).inputValue()) !== '300') throw new Error('maximum is not 300');
  await page.getByRole('button', { name: 'Show results' }).click();
  $(at_url "/search?sort=insertedAt:ASC&priceTo=300")
}" > /dev/null

step "Yacht results" "Open /search/yachts with a licence type and a language in the address; it has no Type of boat or Languages filter, but Guests, Boat type with the backend's categories and a price range headed Price per week. Pick Price cheap first, Lavrio, 4 guests and Sailing yacht, and Show results; the page stays on /search/yachts with only those filters."
categories=$(api.sh GET '/api/commons/yacht-categories?locale=en' | jq -c 'map(.name)')
category=$(api.sh GET '/api/commons/yacht-categories?locale=en' | jq -er '.[] | select(.name == "Sailing yacht") | .id')
pw.sh run-code "async page => {
  await page.goto('$WEB/search/yachts?licenceTypes=SAILBOAT&languages=lang.greek');
  $ready
  await page.getByRole('spinbutton', { name: 'Min (€)' }).waitFor();
  if (await page.getByRole('group', { name: 'Type of boat' }).count()) throw new Error('Type of boat shows on the yacht results');
  if (await page.getByRole('group', { name: 'Languages' }).count()) throw new Error('Languages show on the yacht results');
  await page.getByRole('group', { name: 'Price per week' }).waitFor();
  const types = await page.getByRole('group', { name: 'Boat type' }).getByRole('checkbox').evaluateAll(boxes => boxes.map(box => box.parentElement.textContent.trim()));
  if (JSON.stringify(types) !== JSON.stringify($categories)) throw new Error('boat types are ' + JSON.stringify(types));
  await page.getByRole('combobox', { name: 'Sort by' }).selectOption('price:ASC');
  $choose_lavrio
  await page.getByRole('spinbutton', { name: 'Guests' }).fill('4');
  await page.getByRole('checkbox', { name: 'Sailing yacht' }).check();
  await page.getByRole('button', { name: 'Show results' }).click();
  $(at_url "/search/yachts?sort=price:ASC&place=$lavrio&guests=4&categories=$category")
  $ready
  if ((await page.getByRole('spinbutton', { name: 'Guests' }).inputValue()) !== '4') throw new Error('guests are not read back');
  if (!(await page.getByRole('checkbox', { name: 'Sailing yacht' }).isChecked())) throw new Error('Sailing yacht is not read back');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-filters.png" > /dev/null

step "Price basis" "Open the undated skipper results with a daily minimum of 20; choosing both dates empties the price range and heads it Trip total, and Show results sends no price. Then a trip minimum of 300 stays when other dates are chosen, and Show results sends it with the new dates."
pw.sh run-code "async page => {
  await page.goto('$WEB/search?priceFrom=20');
  $ready
  if ((await page.getByRole('spinbutton', { name: 'Min (€)' }).inputValue()) !== '20') throw new Error('minimum is not 20');
  await page.getByRole('button', { name: 'Any date' }).click();
  await page.getByRole('button', { name: '$from_label', exact: true }).click();
  await page.getByRole('button', { name: '$to_label', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('group', { name: 'Trip total' }).waitFor();
  if ((await page.getByRole('spinbutton', { name: 'Min (€)' }).inputValue()) !== '') throw new Error('the daily minimum stays for a trip total');
  await page.getByRole('button', { name: 'Show results' }).click();
  $(at_url "/search?sort=insertedAt:ASC&from=$from&to=$to")
  $ready
  await page.getByRole('spinbutton', { name: 'Min (€)' }).fill('300');
  await page.getByRole('button', { name: '$from_text – $to_text' }).click();
  await page.getByRole('button', { name: '$(lab 16)', exact: true }).click();
  await page.getByRole('button', { name: '$(lab 18)', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('group', { name: 'Trip total' }).waitFor();
  if ((await page.getByRole('spinbutton', { name: 'Min (€)' }).inputValue()) !== '300') throw new Error('new dates drop the trip minimum');
  await page.getByRole('button', { name: 'Show results' }).click();
  $(at_url "/search?sort=insertedAt:ASC&from=$(date -d '+16 days' +%F)&to=$(date -d '+18 days' +%F)&priceFrom=300")
}" > /dev/null

step "Clear filters" "Open the skipper results with a sort, dates, a place, a minimum and a language, and choose Clear filters; the results keep the place and the dates, and the sort, the minimum and the language are gone."
pw.sh run-code "async page => {
  await page.goto('$WEB/search?sort=price:DESC&from=$from&to=$to&place=$lavrio&priceFrom=20&languages=lang.greek');
  $ready
  await $where.filter({ hasText: 'Lavrio' }).waitFor();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  $(at_url "/search?from=$from&to=$to&place=$lavrio")
  $ready
  await $where.filter({ hasText: 'Lavrio' }).waitFor();
  await page.getByRole('button', { name: '$from_text – $to_text' }).waitFor();
  if ((await page.getByRole('combobox', { name: 'Sort by' }).inputValue()) !== 'insertedAt:ASC') throw new Error('sort stays after Clear filters');
  if ((await page.getByRole('spinbutton', { name: 'Min (€)' }).inputValue()) !== '') throw new Error('minimum stays after Clear filters');
  if (await page.getByRole('checkbox', { name: 'Greek' }).isChecked()) throw new Error('Greek stays ticked after Clear filters');
  await page.getByRole('link', { name: 'Yachts', exact: true }).click();
  $(at_url "/search/yachts?from=$from&to=$to&place=$lavrio")
  await page.getByRole('button', { name: 'Clear dates' }).click();
  $(at_url "/search/yachts?sort=insertedAt:ASC&place=$lavrio")
  await page.getByRole('link', { name: 'Skippers', exact: true }).click();
  $(at_url "/search?place=$lavrio")
}" > /dev/null

step "Hide empty options" "Search Where for a name no place has; it says No place matches. With the backend answering no languages, /search has no Languages group, but still has Type of boat."
pw.sh run-code "async page => {
  const empty = route => route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '[]' });
  await page.route('**/api/commons/languages', empty);
  try {
    await page.goto('$WEB/search');
    $ready
    await page.getByRole('button', { name: 'Show results' }).waitFor();
    await page.getByRole('group', { name: 'Type of boat' }).waitFor();
    await page.waitForFunction(() => !document.querySelector('div.fixed.inset-0:has(> svg.animate-spin)'));
    await $where.click();
    await page.getByPlaceholder('Search islands, regions and marinas').fill('$prefix-nowhere');
    await page.getByText('No place matches', { exact: true }).waitFor();
    if (await page.getByRole('listbox').getByRole('option').count()) throw new Error('a search with no match still offers places');
    await page.keyboard.press('Escape');
    if (await page.getByRole('group', { name: 'Languages' }).count()) throw new Error('Languages show without languages');
  } finally {
    await page.unroute('**/api/commons/languages');
  }
}" > /dev/null

step "Phone filters toggle" "On a 390 px wide screen the form is hidden; Filters opens it, and Show results and Clear filters each close it again."
pw.sh run-code "async page => {
  await page.setViewportSize({ width: 390, height: 800 });
  try {
    await page.goto('$WEB/search');
    await page.waitForFunction(() => !document.querySelector('div.fixed.inset-0:has(> svg.animate-spin)'));
    const toggle = page.getByRole('button', { name: 'Filters', exact: true });
    await toggle.waitFor();
    if ((await toggle.getAttribute('aria-expanded')) !== 'false') throw new Error('the toggle starts expanded');
    if (await page.getByRole('button', { name: 'Show results' }).isVisible()) throw new Error('the form shows before the toggle');
    await toggle.click();
    await page.getByRole('button', { name: 'Show results' }).waitFor({ state: 'visible' });
    if ((await toggle.getAttribute('aria-expanded')) !== 'true') throw new Error('the toggle does not show expanded');
    $choose_lavrio
    await page.getByRole('button', { name: 'Show results' }).click();
    $(at_url "/search?sort=insertedAt:ASC&place=$lavrio")
    await page.getByRole('button', { name: 'Show results' }).waitFor({ state: 'hidden' });
    if ((await toggle.getAttribute('aria-expanded')) !== 'false') throw new Error('the toggle stays expanded after Show results');
    await toggle.click();
    await page.getByRole('button', { name: 'Clear filters' }).click();
    $(at_url "/search?place=$lavrio")
    await page.getByRole('button', { name: 'Show results' }).waitFor({ state: 'hidden' });
    if ((await toggle.getAttribute('aria-expanded')) !== 'false') throw new Error('the toggle stays expanded after Clear filters');
  } finally {
    await page.setViewportSize({ width: 1280, height: 800 });
  }
}" > /dev/null
