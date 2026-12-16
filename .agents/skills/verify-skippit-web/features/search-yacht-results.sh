# Search yachts by dates, guests and boat type: result tiles with name, photo, boat facts, trip total or a from price and a yacht link, and the empty state.
# touches: src/components/general/search/results-grid.tsx src/components/public/search/result-tile.tsx src/hooks/search/use-search-results.ts src/pages/search/yachts.tsx src/utils/transform/transform-yacht.ts src/components/public/search/search-layout.tsx src/actions/paths.ts
# covers: /search/yachts
# expects: Clear dates switches a dated result back to weekly prices (search-layout.tsx: public search clear dates button) -> Nearby dates
# expects: nearby dates lead to matching results with the same filters and users can also browse without dates or a trip budget (yachts.tsx: NoYachts; search-layout.tsx: SearchLayout) -> Nearby dates
# shares: platform-settings: the commission and VAT behind the total price on each tile
# expects: a free yacht is a tile with its name, a line with its boat type, guests and matched departure, and the trip total for the dates (yachts.tsx: SearchYachtsPage; result-tile.tsx: ResultTile) -> Open results
# expects: the tile photo is the yacht's main image (yachts.tsx: SearchYachtsPage) -> Open results
# expects: a yacht without images shows the placeholder photo (yachts.tsx: SearchYachtsPage) -> Open results
# expects: a tile links to the yacht with the from, to and guests of the URL and its one matched departure (yachts.tsx: SearchYachtsPage) -> Open results
# expects: the yacht search is called with the dates of the URL and page 0 (use-search-results.ts: useSearchResults) -> Open results
# expects: a page that holds every result shows no Show more button (results-grid.tsx: ResultsGrid) -> Open results
# expects: the guests of the URL go into the yacht link (yachts.tsx: SearchYachtsPage) -> Link keeps URL params
# expects: without dates a yacht priced ahead is a tile with a from price and the basis the search names (yachts.tsx: SearchYachtsPage; result-tile.tsx: ResultTile) -> No dates
# expects: without dates a yacht that only takes shorter stays shows a from price labelled as a weekly equivalent and names its shortest stay's nights and total (result-tile.tsx: ResultTile; yachts.tsx: SearchYachtsPage; transform-yacht.ts: transformYachtResult) -> No dates
# expects: a yacht with two departures lists both on its tile and its link names no departure (yachts.tsx: SearchYachtsPage) -> No dates
# expects: guests and boat types of the URL are sent to the yacht search, and only yachts that take that many guests show (search-hooks.ts: parseSearchFilters; use-search-results.ts: useSearchResults) -> Guests and boat type
# expects: guests that are not a positive whole number, prices that are not numbers and boat types that are not ids are left out of the yacht search and the yacht links (search-hooks.ts: parseSearchFilters; search-helpers.ts: toCents; yachts.tsx: SearchYachtsPage) -> Guests and boat type
# expects: back from a yacht page and a reload keep the dates, guests and boat type in the address, the filters and the search request (search-hooks.ts: parseSearchFilters, useSearchFilters; use-search-results.ts: useSearchResults) -> Back and reload
# expects: with no free yacht the page shows the no-result message and no tile (yachts.tsx: SearchYachtsPage) -> Empty state

a=verify-search-yacht-results-a
b=verify-search-yacht-results-b
c=verify-search-yacht-results-c
from=2027-06-07
to=2027-06-10
none="No yachts match your dates and filters."
olympic_q=$(place.sh ref 'Olympic Marina' | sed 's/:/%3A/')

cleanup() {
  yacht.sh delete "$a" > /dev/null || true
  yacht.sh delete "$b" > /dev/null || true
  yacht.sh delete "$c" > /dev/null || true
}

step "Open results" "Search yachts for three nights in June 2027; the yacht with images and the one without both show as tiles with name, total price and yacht link, the first with its own photo and the second with the placeholder."
id_a=$(yacht.sh create "$a" --images 1 | jq -er .yachtId)
id_b=$(yacht.sh create "$b" | jq -er .yachtId)
medium=$(api.sh GET "/api/product/yachts/$id_a" | jq -er '.images[0].medium')
photo=${medium##*/}
photo=${photo%%\?*}
db.sh "update skp_yacht set main_image = '$medium' where id = $id_a" > /dev/null
search=$(api.sh GET "/api/search/yachts?from=$from&to=$to&size=100")
echo "$search" > "$EVIDENCE/yacht-search.json"
total_a=$(jq -er --argjson id "$id_a" '.content[] | select(.id == $id) | .offer.total' <<< "$search")
total_b=$(jq -er --argjson id "$id_b" '.content[] | select(.id == $id) | .offer.total' <<< "$search")
pw.sh open "$WEB/legal/cookies" > /dev/null
pw.sh run-code "async page => {
  const requests = [];
  page.on('request', r => { if (r.url().includes('/api/search/yachts')) requests.push(r.url()); });
  await page.route(/[/]api[/]search[/]yachts/, route => route.continue({ url: route.request().url() + '&size=100' }));
  await page.goto('$WEB/search/yachts?from=$from&to=$to');
  const linkA = page.getByRole('link', { name: '$a', exact: false });
  const linkB = page.getByRole('link', { name: '$b', exact: false });
  await linkA.waitFor();
  await linkB.waitFor();
  const money = cents => page.evaluate(c => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', minimumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100), cents);
  const textA = await linkA.innerText();
  const textB = await linkB.innerText();
  for (const part of ['$a', 'Sailing yacht · 8 guests', 'Olympic Marina', await money($total_a), 'trip total']) if (!textA.includes(part)) throw new Error('tile A lacks ' + part + ': ' + textA);
  for (const part of ['$b', await money($total_b), 'trip total']) if (!textB.includes(part)) throw new Error('tile B lacks ' + part + ': ' + textB);
  if (textA.includes('From')) throw new Error('tile A shows a from price for dates: ' + textA);
  const hrefA = await linkA.getAttribute('href');
  const hrefB = await linkB.getAttribute('href');
  if (hrefA !== '/yachts/$id_a?from=$from&to=$to&guests=1&departure=$olympic_q') throw new Error('tile A href ' + hrefA);
  if (hrefB !== '/yachts/$id_b?from=$from&to=$to&guests=1&departure=$olympic_q') throw new Error('tile B href ' + hrefB);
  const srcA = await linkA.locator('img').getAttribute('src');
  const srcB = await linkB.locator('img').getAttribute('src');
  if (!srcA.includes('$photo')) throw new Error('tile A photo ' + srcA);
  if (!srcB.includes('image-placeholder')) throw new Error('tile B photo ' + srcB);
  if (await page.getByRole('button', { name: 'Show more' }).count()) throw new Error('Show more is shown with every result on one page');
  return JSON.stringify(requests);
}" > "$EVIDENCE/yacht-requests.txt"
grep -q "api/search/yachts?from=$from&to=$to" "$EVIDENCE/yacht-requests.txt"
grep -q 'page=0' "$EVIDENCE/yacht-requests.txt"
pw.sh screenshot --filename="$EVIDENCE/yacht-results.png" > /dev/null

step "Link keeps URL params" "Open the yacht results with guests in the URL; the yacht tile links carry those guests next to the dates."
pw.sh run-code "async page => {
  await page.route(/[/]api[/]search[/]yachts/, route => route.continue({ url: route.request().url() + '&size=100' }));
  await page.goto('$WEB/search/yachts?from=$from&to=$to&guests=4');
  const linkA = page.getByRole('link', { name: '$a', exact: false });
  await linkA.waitFor();
  const href = await linkA.getAttribute('href');
  if (href !== '/yachts/$id_a?from=$from&to=$to&guests=4&departure=$olympic_q') throw new Error('tile A href ' + href);
}" > /dev/null

step "No dates" "Search yachts without dates; both yachts show a from price with its basis, a third yacht that takes only 3-night stays shows its weekly equivalent and its 3-night stay with that stay's total, and the two-season stub yacht lists both its marinas and links without a departure."
id_c=$(yacht.sh create "$c" | jq -er .yachtId)
db.sh "update skp_availability set min_days = 3, max_days = 3 where product_fk = $id_c" > /dev/null
undated=$(api.sh GET "/api/search/yachts?size=100&locale=en")
echo "$undated" > "$EVIDENCE/yacht-search-undated.json"
basis_a=$(jq -er --argjson id "$id_a" '.content[] | select(.id == $id) | .priceBasis' <<< "$undated")
from_a=$(jq -er --argjson id "$id_a" '.content[] | select(.id == $id) | .offer.total' <<< "$undated")
drift=$(yacht.sh id 'Stub Drift')
jq -e --argjson id "$id_c" '.content[] | select(.id == $id) | .priceBasis == "FROM_PER_WEEK_EQUIVALENT" and .stay.nights == 3' <<< "$undated" > /dev/null
week_c=$(jq -er --argjson id "$id_c" '.content[] | select(.id == $id) | .offer.total' <<< "$undated")
stay_c=$(jq -er --argjson id "$id_c" '.content[] | select(.id == $id) | .stay.offer.total' <<< "$undated")
case $basis_a in FROM_PER_WEEK) basis_text='per week' ;; FROM_PER_DAY) basis_text='per day' ;; *) echo "undated basis is $basis_a" >&2; exit 1 ;; esac
pw.sh run-code "async page => {
  await page.route(/[/]api[/]search[/]yachts/, route => route.continue({ url: route.request().url() + '&size=100' }));
  await page.goto('$WEB/search/yachts');
  const money = cents => page.evaluate(c => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', minimumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100), cents);
  const linkA = page.getByRole('link', { name: '$a', exact: false });
  await linkA.waitFor();
  const textA = await linkA.innerText();
  for (const part of ['From', await money($from_a), '$basis_text']) if (!textA.includes(part)) throw new Error('tile A lacks ' + part + ': ' + textA);
  await page.getByRole('link', { name: '$b', exact: false }).waitFor();
  const linkC = page.getByRole('link', { name: '$c', exact: false });
  await linkC.waitFor();
  const textC = await linkC.innerText();
  for (const part of ['From', await money($week_c), 'per week, as a weekly equivalent', 'Shortest stay: 3 nights for ' + await money($stay_c)]) if (!textC.includes(part)) throw new Error('tile C lacks ' + part + ': ' + textC);
  await linkC.screenshot({ path: '$EVIDENCE/yacht-weekly-equivalent-tile.png' });
  const drift = page.locator('a[href^=\"/yachts/$drift?\"]');
  await drift.waitFor();
  if (!(await drift.innerText()).includes('Alimos Marina, Kos Marina')) throw new Error('Stub Drift tile: ' + await drift.innerText());
  if ((await drift.getAttribute('href')).includes('departure=')) throw new Error('Stub Drift links a departure: ' + await drift.getAttribute('href'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-no-dates.png" > /dev/null

step "Guests and boat type" "Search the dates with 8 guests and the Sailing yacht type; the request carries both and yacht A shows. With 9 guests yacht A is gone. With -3 guests, a price of abc and a boat type of abc, none is sent, yacht A shows, and its link does not carry the -3 guests."
category=$(api.sh GET '/api/commons/yacht-categories?locale=en' | jq -er '.[] | select(.name == "Sailing yacht") | .id')
pw.sh run-code "async page => {
  await page.route(/[/]api[/]search[/]yachts/, route => route.continue({ url: route.request().url() + '&size=100' }));
  const searched = page.waitForRequest(r => r.url().includes('/api/search/yachts'));
  await page.goto('$WEB/search/yachts?from=$from&to=$to&guests=8&categories=$category');
  const url = (await searched).url();
  if (!url.includes('guests=8') || !url.includes('categories=$category')) throw new Error('search request ' + url);
  await page.getByRole('link', { name: '$a', exact: false }).waitFor();
  await page.goto('$WEB/search/yachts?from=$from&to=$to&guests=9&categories=$category');
  await page.getByText('$none').or(page.getByRole('heading', { level: 2 })).first().waitFor();
  await page.waitForFunction(() => !document.querySelector('div.fixed.inset-0:has(> svg.animate-spin)'));
  if (await page.getByRole('link', { name: '$a', exact: false }).count()) throw new Error('an 8-guest yacht shows for 9 guests');
  const sanitized = page.waitForRequest(r => r.url().includes('/api/search/yachts'));
  await page.goto('$WEB/search/yachts?from=$from&to=$to&guests=-3&priceFrom=abc&categories=abc');
  const bad = (await sanitized).url();
  if (bad.includes('guests=') || bad.includes('priceFrom=') || bad.includes('categories=')) throw new Error('bad guests, price or boat type reach the search: ' + bad);
  const href = await page.getByRole('link', { name: '$a', exact: false }).first().getAttribute('href');
  if (href.includes('guests=-3')) throw new Error('bad guests reach the yacht link: ' + href);
}" > /dev/null

step "Back and reload" "From the dated search with 8 guests and the Sailing yacht type, open yacht A and go back; the address, the Guests field and the ticked type are kept. Reload, and the search request still carries the dates, guests and type."
pw.sh run-code "async page => {
  const search = '$WEB/search/yachts?from=$from&to=$to&guests=8&categories=$category';
  await page.goto(search);
  const link = page.getByRole('link', { name: '$a', exact: false }).first();
  await link.click();
  await page.waitForURL(url => url.pathname.startsWith('/yachts/') && url.search.includes('guests=8') && url.search.includes('from=$from'));
  await page.goBack();
  await page.waitForURL(search);
  await page.getByRole('button', { name: 'Filters', exact: true }).click();
  if ((await page.getByRole('spinbutton', { name: 'Guests' }).inputValue()) !== '8') throw new Error('guests lost after back');
  if (!(await page.getByRole('checkbox', { name: 'Sailing yacht' }).isChecked())) throw new Error('boat type lost after back');
  await page.getByRole('link', { name: '$a', exact: false }).first().waitFor();
  const reloaded = page.waitForRequest(r => r.url().includes('/api/search/yachts'));
  await page.reload();
  const url = (await reloaded).url();
  for (const part of ['from=$from', 'to=$to', 'guests=8', 'categories=$category']) if (!url.includes(part)) throw new Error('reloaded search lacks ' + part + ': ' + url);
  await page.getByRole('button', { name: 'Filters', exact: true }).click();
  if ((await page.getByRole('spinbutton', { name: 'Guests' }).inputValue()) !== '8') throw new Error('guests lost after reload');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-back-reload.png" > /dev/null

step "Empty state" "Search yachts for dates outside every price window; the page shows the no-result message and no tile."
pw.sh run-code "async page => {
  await page.goto('$WEB/search/yachts?from=2028-06-07&to=2028-06-10');
  await page.getByText('$none').waitFor();
  if (await page.getByRole('heading', { level: 2 }).count()) throw new Error('a tile is shown in the empty state');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-empty.png" > /dev/null

step "Nearby dates" "Just before the season, follow a suggested trip and keep marina, price, capacity and yacht type. Clearing the dates switches to weekly prices and clears the trip budget."
pw.sh run-code "async page => {
  const criteria = 'place=$olympic_q&guests=8&categories=$category&priceTo=5000';
  await page.goto('$WEB/search/yachts?from=2027-05-25&to=2027-05-28&' + criteria);
  await page.getByText('Available on nearby dates').waitFor();
  await page.getByRole('link', {name:'Browse without dates or trip budget'}).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/nearby.png" > /dev/null
pw.sh run-code "async page => {
  const suggested = page.getByRole('link', {name: /Jun 2027 –/}).first();
  const url = await suggested.evaluate(link => link.href);
  await suggested.click();
  await page.waitForURL(url);
  for (const part of ['guests=8','place=$olympic_q','categories=$category','priceTo=5000']) if (!page.url().includes(part)) throw new Error('dropped ' + part);
  await page.getByRole('link', {name:'$a',exact:false}).first().waitFor();
  await page.getByRole('button', {name:'Clear dates'}).click();
  await page.waitForURL(u => !u.searchParams.has('from') && !u.searchParams.has('to') && !u.searchParams.has('priceTo') && u.searchParams.get('guests') === '8');
  await page.getByRole('link', {name:'$a',exact:false}).first().waitFor();
  await page.goBack();
  await page.goBack();
  await page.getByRole('link', {name:'Browse without dates or trip budget'}).click();
  await page.waitForURL(u => !u.searchParams.has('from') && !u.searchParams.has('to') && !u.searchParams.has('priceTo') && u.searchParams.get('guests') === '8');
  await page.getByRole('link', {name:'$a',exact:false}).first().waitFor();
}" > /dev/null
