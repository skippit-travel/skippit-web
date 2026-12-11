# Search yachts for a date range: result tiles with name, photo, total price and a yacht link, and the empty state.
# touches: src/components/general/search/results-grid.tsx src/components/public/search/result-tile.tsx src/hooks/search/use-search-results.ts src/pages/search/yachts.tsx
# covers: /search/yachts
# shares: platform-settings: the commission and VAT behind the total price on each tile
# expects: a free yacht is a tile with its name and the total price for the dates and no member line (yachts.tsx: SearchYachtsPage; result-tile.tsx: ResultTile) -> Open results
# expects: the tile photo is the yacht's main image (yachts.tsx: SearchYachtsPage) -> Open results
# expects: a yacht without images shows the placeholder photo (yachts.tsx: SearchYachtsPage) -> Open results
# expects: a tile links to the yacht with the from, to and guests of the URL (yachts.tsx: SearchYachtsPage) -> Open results
# expects: the yacht search is called with the dates of the URL and page 0 (use-search-results.ts: useSearchResults) -> Open results
# expects: a page that holds every result shows no Show more button (results-grid.tsx: ResultsGrid) -> Open results
# expects: the guests of the URL go into the yacht link (yachts.tsx: SearchYachtsPage) -> Link keeps URL params
# expects: without dates a yacht priced ahead is a tile without a price (yachts.tsx: SearchYachtsPage; result-tile.tsx: ResultTile) -> No dates
# expects: with no free yacht the page shows the no-result message and no tile (yachts.tsx: SearchYachtsPage) -> Empty state

a=verify-search-yacht-results-a
b=verify-search-yacht-results-b
from=2027-06-07
to=2027-06-10
none="No one is free for these dates. Try other dates or fewer filters."

cleanup() {
  yacht.sh delete "$a" > /dev/null || true
  yacht.sh delete "$b" > /dev/null || true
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
  const money = cents => page.evaluate(c => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(c / 100), cents);
  const textA = await linkA.innerText();
  const textB = await linkB.innerText();
  for (const part of ['$a', await money($total_a), 'total']) if (!textA.includes(part)) throw new Error('tile A lacks ' + part + ': ' + textA);
  for (const part of ['$b', await money($total_b), 'total']) if (!textB.includes(part)) throw new Error('tile B lacks ' + part + ': ' + textB);
  if ((await linkA.locator('p').count()) !== 1 || textA.includes('·')) throw new Error('tile A has a details line: ' + textA);
  const hrefA = await linkA.getAttribute('href');
  const hrefB = await linkB.getAttribute('href');
  if (hrefA !== '/yachts/$id_a?from=$from&to=$to&guests=1') throw new Error('tile A href ' + hrefA);
  if (hrefB !== '/yachts/$id_b?from=$from&to=$to&guests=1') throw new Error('tile B href ' + hrefB);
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
  if (href !== '/yachts/$id_a?from=$from&to=$to&guests=4') throw new Error('tile A href ' + href);
}" > /dev/null

step "No dates" "Search yachts without dates; both yachts show as tiles without a price."
pw.sh run-code "async page => {
  await page.route(/[/]api[/]search[/]yachts/, route => route.continue({ url: route.request().url() + '&size=100' }));
  await page.goto('$WEB/search/yachts');
  for (const name of ['$a', '$b']) {
    const link = page.getByRole('link', { name });
    await link.waitFor();
    if ((await link.innerText()).includes('€')) throw new Error(name + ' shows a price');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-no-dates.png" > /dev/null

step "Empty state" "Search yachts for dates outside every price window; the page shows the no-result message and no tile."
pw.sh run-code "async page => {
  await page.goto('$WEB/search/yachts?from=2028-06-07&to=2028-06-10');
  await page.getByText('$none').waitFor();
  if (await page.getByRole('heading', { level: 2 }).count()) throw new Error('a tile is shown in the empty state');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-empty.png" > /dev/null
