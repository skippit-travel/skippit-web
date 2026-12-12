# Visit the home page as a stranger: read the hero, pick a featured place tile that opens the skipper search, and read how booking works.
# touches: src/pages/index.tsx src/components/public/home/marina-tiles.tsx src/components/public/home/booking-steps.tsx src/hooks/use-place-search.ts
# covers: /
# expects: the home page shows the hero title and subtitle (index.tsx: Home) -> Open home
# expects: the marina section shows its title and text, and one tile per place with skippers, with its parent places, each linking to the skipper search for that place (marina-tiles.tsx: MarinaTiles; use-place-search.ts: useFeaturedPlaces) -> Marina tiles
# expects: a tile opens the skipper search with its place chosen (marina-tiles.tsx: MarinaTiles) -> Open marina search
# expects: the marina section shows at most six tiles, in the order the backend lists the places, and leaves countries out (marina-tiles.tsx: MarinaTiles; use-place-search.ts: useFeaturedPlaces) -> Six tiles at most
# expects: the marina section is left out when no place has skippers (marina-tiles.tsx: MarinaTiles) -> No marinas
# expects: the booking steps section shows its title, its note and three numbered steps with a title and a text each (booking-steps.tsx: BookingSteps) -> Booking steps

prefix=verify-hl-$((EPOCHSECONDS % 100000))
cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }
featured() { api.sh GET '/api/places?product=SKIPPER&locale=en' | jq -c '[.[] | select(.kind != "COUNTRY")] | .[0:6]'; }
mock_places() {
  echo "async page => {
    const origin = await page.evaluate(() => location.origin);
    await page.route('**/api/places?*', route => route.fulfill({
      json: $1,
      headers: { 'access-control-allow-origin': origin, 'access-control-allow-credentials': 'true' },
    }));
    try {
      const answered = page.waitForResponse(response => response.url().includes('/api/places?'));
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

step "Marina tiles" "Under the hero, the marina section has its title and text, and a tile per place with skippers that the backend lists, with its parent places, each linking to the skipper search for that place."
cleanup
skipper.sh create "$prefix" > /dev/null
expected=$(featured | jq -c 'map({name: ([.name] + (if (.ancestors | length) > 0 then [.ancestors | join(", ")] else [] end) | join("\n")), href: ("/search?place=" + (.ref | @uri))})')
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  const section = page.getByRole('heading', { name: 'Where you can sail from', level: 2 }).locator('xpath=../..');
  await section.getByText('Every trip starts and ends at the same marina. Pick the one closest to the islands you want to see.', { exact: true }).waitFor();
  const links = section.getByRole('listitem').getByRole('link');
  await links.first().waitFor();
  const tiles = await links.evaluateAll(anchors => anchors.map(anchor => ({ name: anchor.innerText.trim(), href: anchor.getAttribute('href') })));
  if (JSON.stringify(tiles) !== JSON.stringify($expected)) throw new Error('tiles are ' + JSON.stringify(tiles));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/marina-tiles.png" > /dev/null

step "Open marina search" "Choose the first place tile; the skipper search opens with that place in the query and shown in the Where field."
ref=$(featured | jq -r '.[0].ref | @uri')
name=$(featured | jq -r '.[0].name')
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  const section = page.getByRole('heading', { name: 'Where you can sail from', level: 2 }).locator('xpath=../..');
  await section.getByRole('listitem').getByRole('link').first().click();
  await page.waitForURL('**/search?place=$ref');
  await page.getByText('Where', { exact: true }).locator('xpath=..').getByRole('button').filter({ hasText: '$name' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/marina-search.png" > /dev/null

step "Six tiles at most" "With a country and eight marinas listed, the home page leaves the country out and shows only the first six marinas, in the listed order."
places=$(jq -nc '[{ref: "country:900", id: 900, kind: "COUNTRY", name: "verify-home-landing-country", ancestors: []}] + [range(1; 9) | {ref: ("place:" + (900 + . | tostring)), id: (900 + .), kind: "DEPARTURE_POINT", name: ("verify-home-landing-marina-" + tostring), ancestors: []}]')
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "$(mock_places "$places" "
      const section = page.getByRole('heading', { name: 'Where you can sail from', level: 2 }).locator('xpath=../..');
      await section.getByRole('listitem').getByRole('link').first().waitFor();
      const tiles = await section.getByRole('listitem').getByRole('link').evaluateAll(anchors => anchors.map(anchor => anchor.textContent.trim() + ' ' + anchor.getAttribute('href')));
      const wanted = [1, 2, 3, 4, 5, 6].map(number => 'verify-home-landing-marina-' + number + ' /search?place=place%3A' + (900 + number));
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
