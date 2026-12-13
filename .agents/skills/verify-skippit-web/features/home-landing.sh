# Visit the home page as a stranger: read the hero, pick a featured place tile that opens the skipper or yacht search, and read how booking works.
# touches: src/pages/index.tsx src/components/public/home/marina-tiles.tsx src/components/public/home/booking-steps.tsx src/hooks/use-place-search.ts
# covers: /
# expects: the home page shows the hero title and subtitle (index.tsx: Home) -> Open home
# expects: the marina section shows its title and text, and one tile per place with skippers or yachts, alternating the skipper and yacht places so both have tiles, with its parent places (marina-tiles.tsx: MarinaTiles; use-place-search.ts: useFeaturedPlaces) -> Marina tiles
# expects: a tile links to the skipper search and the yacht search for that place, each only when that place has such supply, named for its place (marina-tiles.tsx: MarinaTiles; use-place-search.ts: useFeaturedPlaces) -> Marina tiles
# expects: a tile's Skippers link opens the skipper search and its Yachts link the yacht search, with its place chosen (marina-tiles.tsx: MarinaTiles) -> Open marina search
# expects: the marina section shows at most six tiles, in the order the backend lists each product's places, and leaves countries out (marina-tiles.tsx: MarinaTiles; use-place-search.ts: useFeaturedPlaces) -> Six tiles at most
# expects: the marina section is left out when no place has skippers (marina-tiles.tsx: MarinaTiles) -> No marinas
# expects: the booking steps section shows its title, its note and three numbered steps with a title and a text each (booking-steps.tsx: BookingSteps) -> Booking steps

prefix=verify-hl-$((EPOCHSECONDS % 100000))
cleanup() { skipper.sh delete "$prefix" > /dev/null || true; yacht.sh delete "$prefix-yacht" > /dev/null || true; }
featured() {
  jq -nc --argjson skippers "$(api.sh GET '/api/places?product=SKIPPER&locale=en')" --argjson yachts "$(api.sh GET '/api/places?product=YACHT&locale=en')" '
    def has($list; $ref): any($list[]; .ref == $ref);
    [([range(0; [($skippers | length), ($yachts | length)] | max) as $i | $skippers[$i], $yachts[$i]] | map(select(. != null))) | reduce .[] as $place ([]; if any(.[]; .ref == $place.ref) then . else . + [$place] end) | .[] | select(.kind != "COUNTRY")] | .[0:6]
    | map(. + {products: ([if has($skippers; .ref) then "SKIPPER" else empty end, if has($yachts; .ref) then "YACHT" else empty end])})'
}
mock_places() {
  echo "async page => {
    const origin = await page.evaluate(() => location.origin);
    await page.route('**/api/places?*', route => route.fulfill({
      json: $1,
      headers: { 'access-control-allow-origin': origin, 'access-control-allow-credentials': 'true' },
    }));
    try {
      const answered = Promise.all(['SKIPPER', 'YACHT'].map(product => page.waitForResponse(response => response.url().includes('/api/places?') && response.url().includes('product=' + product))));
      await page.reload();
      await answered;
      await page.getByRole('heading', { name: 'How booking works', level: 2 }).waitFor();
      $2
    } finally {
      await page.unrouteAll({ behavior: 'ignoreErrors' });
    }
  }"
}

step "Open home" "A visitor opens /; the page shows the hero title and the subtitle."
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Find a skipper for your week at sea', level: 1 }).waitFor();
  await page.getByText('Hire a licensed skipper or charter a yacht, and set sail from a Greek marina.', { exact: true }).waitFor();
  const title = await page.title();
  if (title !== 'Skippers and yacht charters in Greece | Skippit') throw new Error('document title is ' + title);
}" > /dev/null

step "Marina tiles" "Under the hero, the marina section has its title and text, and a tile per place with skippers or yachts that the backend lists, with its parent places and a Skippers or Yachts link for each kind of supply it has."
cleanup
skipper.sh create "$prefix" > /dev/null
yacht.sh create "$prefix-yacht" --departure 'Alimos Marina' > /dev/null
expected=$(featured | jq -c 'map({text: ([.name] + (if (.ancestors | length) > 0 then [.ancestors | join(", ")] else [] end) | join("\n")), links: [.name as $name | .ref as $ref | .products[] | if . == "SKIPPER" then {label: ("Skippers at " + $name), href: ("/search?place=" + ($ref | @uri))} else {label: ("Yachts from " + $name), href: ("/search/yachts?place=" + ($ref | @uri))} end]})')
jq -e 'any(.[]; any(.links[]; .label | startswith("Yachts")))' <<< "$expected" > /dev/null
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  const section = page.getByRole('heading', { name: 'Where you can sail from', level: 2 }).locator('xpath=../..');
  await section.getByText('Every trip starts and ends at the same marina. Pick the one closest to the islands you want to see.', { exact: true }).waitFor();
  const items = section.getByRole('listitem');
  await items.first().getByRole('link').first().waitFor();
  const tiles = await items.evaluateAll(list => list.map(item => {
    const links = [...item.querySelectorAll('a')];
    const text = [...item.querySelectorAll(':scope > span > span.block')].map(line => line.textContent.trim()).join('\n');
    return { text, links: links.map(anchor => ({ label: anchor.getAttribute('aria-label'), href: anchor.getAttribute('href') })) };
  }));
  if (JSON.stringify(tiles) !== JSON.stringify($expected)) throw new Error('tiles are ' + JSON.stringify(tiles) + ', expected $expected');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/marina-tiles.png" > /dev/null

step "Open marina search" "Choose Skippers on the first tile with skippers; the skipper search opens with that place in the query and in the Where field. Yachts on a tile with yachts opens the yacht search for its place."
ref=$(featured | jq -r 'first(.[] | select(.products | index("SKIPPER"))) | .ref | @uri')
name=$(featured | jq -r 'first(.[] | select(.products | index("SKIPPER"))) | .name')
yacht_ref=$(featured | jq -r 'first(.[] | select(.products | index("YACHT"))) | .ref | @uri')
yacht_name=$(featured | jq -r 'first(.[] | select(.products | index("YACHT"))) | .name')
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  const section = page.getByRole('heading', { name: 'Where you can sail from', level: 2 }).locator('xpath=../..');
  await section.getByRole('link', { name: 'Skippers at $name', exact: true }).click();
  await page.waitForURL('**/search?place=$ref');
  await page.getByText('Where', { exact: true }).locator('xpath=..').getByRole('button').filter({ hasText: '$name' }).waitFor();
  await page.goBack();
  await section.getByRole('link', { name: 'Yachts from $yacht_name', exact: true }).click();
  await page.waitForURL('**/search/yachts?place=$yacht_ref');
  await page.getByText('Where', { exact: true }).locator('xpath=..').getByRole('button').filter({ hasText: '$yacht_name' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/marina-search.png" > /dev/null

step "Six tiles at most" "With a country and eight marinas listed, the home page leaves the country out and shows only the first six marinas, in the listed order."
places=$(jq -nc '[{ref: "country:900", id: 900, kind: "COUNTRY", name: "verify-home-landing-country", ancestors: []}] + [range(1; 9) | {ref: ("place:" + (900 + . | tostring)), id: (900 + .), kind: "DEPARTURE_POINT", name: ("verify-home-landing-marina-" + tostring), ancestors: []}]')
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "$(mock_places "$places" "
      const section = page.getByRole('heading', { name: 'Where you can sail from', level: 2 }).locator('xpath=../..');
      await section.getByRole('listitem').getByRole('link').first().waitFor();
      const tiles = await section.getByRole('listitem').getByRole('link', { name: /^Skippers at / }).evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('aria-label') + ' ' + anchor.getAttribute('href')));
      const wanted = [1, 2, 3, 4, 5, 6].map(number => 'Skippers at verify-home-landing-marina-' + number + ' /search?place=place%3A' + (900 + number));
      if (JSON.stringify(tiles) !== JSON.stringify(wanted)) throw new Error('tiles are ' + JSON.stringify(tiles));
    ")" > /dev/null

step "No marinas" "With no place listed, the home page leaves the marina section out and still shows the rest of the page."
pw.sh run-code "$(mock_places '[]' "
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
      if (await page.getByRole('heading', { name: 'Where you can sail from' }).count()) throw new Error('the marina section is shown without a marina');
      await page.getByRole('heading', { name: 'Find a skipper for your week at sea', level: 1 }).waitFor();
    ")" > /dev/null

step "Booking steps" "Further down, How booking works shows its note and three numbered steps with a title and a text each."
pw.sh run-code "async page => {
  await page.reload();
  const section = page.getByRole('heading', { name: 'How booking works', level: 2 }).locator('xpath=../../..');
  await section.getByText('You only pay once the skipper has said yes, unless they take instant bookings.', { exact: true }).waitFor();
  const steps = await section.getByRole('listitem').evaluateAll(items => items.map(item => item.innerText.replace(/\s+/g, ' ').trim()));
  const wanted = [
    '1 Pick your dates and marina Search by week and departure marina to see who is free.',
    '2 Send a booking request Ask the skipper you like for your dates. You won\'t be charged yet.',
    '3 Pay and meet at the marina Once the skipper accepts, you pay and meet them on the pontoon.',
  ];
  if (JSON.stringify(steps) !== JSON.stringify(wanted)) throw new Error('steps are ' + JSON.stringify(steps));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/booking-steps.png" > /dev/null
