# Search skippers for a date range: result tiles, filters read from the URL, the empty state and Show more paging.
# touches: src/components/general/search/no-results.tsx src/components/general/search/pagination.tsx src/components/general/search/results-grid.tsx src/components/public/search/result-tile.tsx src/hooks/search-hooks.ts src/hooks/search/use-search-results.ts src/hooks/use-pages.ts src/pages/search/index.tsx
# covers: /search
# expects: a free skipper is a tile with the public name, the member-since line and the total price for the dates (index.tsx: SearchBusinessAccounts; result-tile.tsx: ResultTile) -> Open results
# expects: a skipper with no completed trips shows "New member" and one with completed trips shows the trip count (index.tsx: SearchBusinessAccounts) -> Open results
# expects: the tile photo is the skipper's own photo (index.tsx: SearchBusinessAccounts) -> Open results
# expects: a tile links to the profile with the from, to and guests of the URL (index.tsx: SearchBusinessAccounts) -> Open results
# expects: a page that holds every result shows no Show more button (results-grid.tsx: ResultsGrid) -> Open results
# expects: filters that are not in the URL are not sent to the crew search (search-hooks.ts: parseSearchFilters) -> Open results
# expects: a region in the URL finds the skippers who depart from a marina inside it, and the place and guests of the URL go into the profile link (index.tsx: SearchBusinessAccounts) -> Link keeps URL params
# expects: a region the skipper does not depart from leaves the skipper out (search-hooks.ts: parseSearchFilters) -> Link keeps URL params
# expects: the dates and sort of the URL are sent to the crew search (search-hooks.ts: parseSearchFilters) -> Filters reach the API
# expects: the crew search is always limited to the skipper account type (search-hooks.ts: parseSearchFilters) -> Filters reach the API
# expects: the place ref of the URL is sent to the crew search (search-hooks.ts: parseSearchFilters) -> Filters reach the API
# expects: repeated licenceTypes values are all sent (search-hooks.ts: parseSearchFilters) -> Filters reach the API
# expects: a single languages value is sent as a one-item list (search-hooks.ts: parseSearchFilters) -> Filters reach the API
# expects: the price filter in euros is sent in cents (use-search-results.ts: useSearchResults) -> Filters reach the API
# expects: the first request asks for page 0 (use-pages.ts: usePages) -> Filters reach the API
# expects: with dates the price filter keeps only the skippers whose trip total for those dates is inside the range (use-search-results.ts: useSearchResults) -> Price filter
# expects: with no free skipper the page says so and shows no tile and no Show more (no-results.tsx: NoResults; index.tsx: SearchBusinessAccounts) -> Empty state
# expects: a skipper without a photo shows the placeholder photo (index.tsx: SearchBusinessAccounts) -> Skipper without photo
# expects: Show more loads the next page below the first one (pagination.tsx: Pagination; use-pages.ts: usePages; results-grid.tsx: ResultsGrid) -> Show more
# expects: the loading overlay shows while the next page loads (use-pages.ts: usePages) -> Show more
# expects: Show more disappears after the last page (use-pages.ts: isLastPage, usePages; results-grid.tsx: ResultsGrid) -> Show more

a=verify-search-skipper-results-a
b=verify-search-skipper-results-b
from=$(date -d '+300 days' +%F)
to=$(date -d '+305 days' +%F)
last=$(date -d '+310 days' +%F)
empty_from=$(date -d '+500 days' +%F)
empty_to=$(date -d '+505 days' +%F)
since=$(LC_ALL=C date +'%b %Y')
attica=$(place.sh ref Attica)
dodecanese=$(place.sh ref Dodecanese)
none="No one is free for these dates. Try other dates or fewer filters."

cleanup() {
  skipper.sh delete "$a" > /dev/null || true
  skipper.sh delete "$b" > /dev/null || true
}

step "Open results" "Search skippers for a window only two new skippers are free in; both show as tiles with name, member line, photo, total price and a profile link, with no Show more button."
booking=$(booking.sh create "$a")
booking_id=$(jq -er .bookingId <<< "$booking")
db.sh "update skp_booking set book_status = 'APPROVED', payment_status = 'PAYMENT_CONFIRMED', date_from = current_date - 3, date_to = current_date - 2 where id = $booking_id" > /dev/null
id_a=$(skipper.sh create "$a" --from "$from" --to "$last" --amount 120 | jq -er .skipperId)
id_b=$(skipper.sh create "$b" --from "$from" --to "$last" --amount 200 | jq -er .skipperId)
search=$(api.sh GET "/api/search/crew?from=$from&to=$to&types=SKIPPER")
echo "$search" > "$EVIDENCE/crew-search.json"
jq -e '.content | length == 2' <<< "$search" > /dev/null
total_a=$(jq -er --argjson id "$id_a" '.content[] | select(.id == $id) | .offer.total' <<< "$search")
total_b=$(jq -er --argjson id "$id_b" '.content[] | select(.id == $id) | .offer.total' <<< "$search")
pw.sh open "$WEB/legal/cookies" > /dev/null
pw.sh run-code "async page => {
  const requests = [];
  page.on('request', r => { if (r.url().includes('/api/search/crew')) requests.push(r.url()); });
  const searched = page.waitForResponse(r => r.url().includes('/api/search/crew'));
  await page.goto('$WEB/search?from=$from&to=$to');
  await searched;
  const linkA = page.getByRole('link', { name: /verify-search-skipper-results-a v[.]/ });
  const linkB = page.getByRole('link', { name: /verify-search-skipper-results-b v[.]/ });
  await linkA.waitFor();
  await linkB.waitFor();
  const money = cents => page.evaluate(c => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', minimumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100), cents);
  const textA = await linkA.innerText();
  const textB = await linkB.innerText();
  const expectA = ['verify-search-skipper-results-a v.', '1 completed trip', 'Member since $since', await money($total_a), 'total'];
  const expectB = ['verify-search-skipper-results-b v.', 'New member', 'Member since $since', await money($total_b), 'total'];
  for (const part of expectA) if (!textA.includes(part)) throw new Error('tile A lacks ' + part + ': ' + textA);
  for (const part of expectB) if (!textB.includes(part)) throw new Error('tile B lacks ' + part + ': ' + textB);
  if (textA.includes('New member')) throw new Error('tile A shows New member: ' + textA);
  if (textB.includes('completed trip')) throw new Error('tile B shows a trip count: ' + textB);
  const hrefA = await linkA.getAttribute('href');
  const hrefB = await linkB.getAttribute('href');
  if (hrefA !== '/profiles/$id_a?from=$from&to=$to&guests=1') throw new Error('tile A href ' + hrefA);
  if (hrefB !== '/profiles/$id_b?from=$from&to=$to&guests=1') throw new Error('tile B href ' + hrefB);
  const src = await linkA.locator('img').getAttribute('src');
  if (!src.includes('--960.jpg')) throw new Error('tile A photo ' + src);
  if (await page.getByRole('button', { name: 'Show more' }).count()) throw new Error('Show more is shown with every result on one page');
  return JSON.stringify(requests);
}" > "$EVIDENCE/open-requests.txt"
grep -q 'api/search/crew' "$EVIDENCE/open-requests.txt"
test "$(grep -c -E 'place=|licenceTypes=|languages=|priceFrom=|priceTo=' "$EVIDENCE/open-requests.txt" || true)" = 0
pw.sh screenshot --filename="$EVIDENCE/skipper-results.png" > /dev/null

step "Link keeps URL params" "Open the results for the Attica region with guests; skipper A, who departs from Olympic Marina, shows and its tile link carries the place and guests next to the dates. The Dodecanese leaves skipper A out."
pw.sh run-code "async page => {
  await page.goto('$WEB/search?from=$from&to=$to&place=$attica&guests=3');
  const linkA = page.getByRole('link', { name: /verify-search-skipper-results-a v[.]/ });
  await linkA.waitFor();
  const href = await linkA.getAttribute('href');
  if (href !== '/profiles/$id_a?from=$from&to=$to&place=${attica/:/%3A}&guests=3') throw new Error('tile A href ' + href);
  await page.goto('$WEB/search?from=$from&to=$to&place=$dodecanese&guests=3');
  await page.getByText('$none').or(page.getByRole('heading', { level: 2 })).first().waitFor();
  await page.waitForFunction(() => !document.querySelector('div.fixed.inset-0:has(> svg.animate-spin)'));
  if (await linkA.count()) throw new Error('skipper A shows in the Dodecanese');
}" > /dev/null

step "Filters reach the API" "Open the results with every filter in the URL; the crew search request carries the dates, sort, skipper type, place, licence types, language, prices in cents and page 0."
pw.sh run-code "async page => {
  const requests = [];
  page.on('request', r => { if (r.url().includes('/api/search/crew')) requests.push(r.url()); });
  const searched = page.waitForResponse(r => r.url().includes('/api/search/crew'));
  await page.goto('$WEB/search?sort=price:ASC&from=$from&to=$to&place=$attica&licenceTypes=SAILBOAT&licenceTypes=POWERBOAT&languages=en&priceFrom=100&priceTo=300');
  await searched;
  return JSON.stringify(requests);
}" > "$EVIDENCE/filter-requests.txt"
grep -q -E 'sort=price(:|%3A)ASC' "$EVIDENCE/filter-requests.txt"
grep -q "from=$from" "$EVIDENCE/filter-requests.txt"
grep -q "to=$to" "$EVIDENCE/filter-requests.txt"
grep -q 'types=SKIPPER' "$EVIDENCE/filter-requests.txt"
grep -q -E "place=${attica/:/(:|%3A)}" "$EVIDENCE/filter-requests.txt"
grep -q 'licenceTypes=SAILBOAT' "$EVIDENCE/filter-requests.txt"
grep -q 'licenceTypes=POWERBOAT' "$EVIDENCE/filter-requests.txt"
grep -q 'languages=en' "$EVIDENCE/filter-requests.txt"
grep -q 'priceFrom=10000' "$EVIDENCE/filter-requests.txt"
grep -q 'priceTo=30000' "$EVIDENCE/filter-requests.txt"
grep -q 'page=0' "$EVIDENCE/filter-requests.txt"

step "Price filter" "Open the results with a trip total range in the URL between the two skippers' totals; only the skipper whose total is inside the range stays."
middle=$(( (total_a + total_b) / 200 ))
ceiling=$(( total_b / 100 + 1 ))
pw.sh run-code "async page => {
  const linkA = page.getByRole('link', { name: /verify-search-skipper-results-a v[.]/ });
  const linkB = page.getByRole('link', { name: /verify-search-skipper-results-b v[.]/ });
  await page.goto('$WEB/search?from=$from&to=$to&priceFrom=$middle&priceTo=$ceiling');
  await linkB.waitFor();
  if (await linkA.count()) throw new Error('the cheaper skipper is listed from $middle');
  await page.goto('$WEB/search?from=$from&to=$to&priceTo=$middle');
  await linkA.waitFor();
  if (await linkB.count()) throw new Error('the dearer skipper is listed up to $middle');
}" > /dev/null

step "Empty state" "Search a window nobody is free in; the page shows the no-result message, no tile and no Show more button."
pw.sh run-code "async page => {
  await page.goto('$WEB/search?from=$empty_from&to=$empty_to');
  await page.getByText('$none').waitFor();
  if (await page.getByRole('heading', { level: 2 }).count()) throw new Error('a tile is shown in the empty state');
  if (await page.getByRole('button', { name: 'Show more' }).count()) throw new Error('Show more is shown in the empty state');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/skipper-empty.png" > /dev/null

step "Skipper without photo" "Remove the photo of the second skipper; its tile shows the placeholder photo while the first keeps its own."
db.sh "update skp_file set status = 'DELETED' where upload_type = 'USER' and user_details_fk = (select user_details_fk from skp_user where email = '$b-owner@example.com')" > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/search?from=$from&to=$to');
  const linkA = page.getByRole('link', { name: /verify-search-skipper-results-a v[.]/ });
  const linkB = page.getByRole('link', { name: /verify-search-skipper-results-b v[.]/ });
  await linkA.waitFor();
  await linkB.waitFor();
  const srcB = await linkB.locator('img').getAttribute('src');
  if (!srcB.includes('user-placeholder')) throw new Error('tile B photo ' + srcB);
  const srcA = await linkA.locator('img').getAttribute('src');
  if (srcA.includes('user-placeholder')) throw new Error('tile A lost its photo ' + srcA);
}" > /dev/null

step "Show more" "Search with a page size of one; the first skipper shows with Show more, choosing it shows the loading overlay, then adds the second below the first, and Show more goes."
pw.sh run-code "async page => {
  const requests = [];
  page.on('request', r => { if (r.url().includes('/api/search/crew')) requests.push(r.url()); });
  const overlay = page.locator('div.fixed.inset-0:has(> svg.animate-spin)');
  await page.route(/[/]api[/]search[/]crew/, async route => {
    const url = route.request().url();
    if (url.includes('page=1')) await overlay.waitFor();
    await route.continue({ url: url + '&size=1' });
  });
  await page.goto('$WEB/search?from=$from&to=$to');
  const linkA = page.getByRole('link', { name: /verify-search-skipper-results-a v[.]/ });
  const linkB = page.getByRole('link', { name: /verify-search-skipper-results-b v[.]/ });
  const more = page.getByRole('button', { name: 'Show more' });
  await linkA.waitFor();
  await more.waitFor();
  if (await linkB.count()) throw new Error('the second skipper shows before Show more');
  await more.click();
  await linkB.waitFor();
  await more.waitFor({ state: 'detached' });
  await linkA.waitFor();
  return JSON.stringify(requests);
}" > "$EVIDENCE/more-requests.txt"
grep -q 'page=0' "$EVIDENCE/more-requests.txt"
grep -q 'page=1' "$EVIDENCE/more-requests.txt"
pw.sh screenshot --filename="$EVIDENCE/skipper-show-more.png" > /dev/null
