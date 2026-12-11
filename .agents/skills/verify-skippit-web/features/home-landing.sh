# Visit the home page as a stranger: read the hero, pick a departure marina tile that opens the skipper search, and read how booking works.
# touches: src/pages/index.tsx src/components/public/home/marina-tiles.tsx src/components/public/home/booking-steps.tsx
# covers: /
# expects: the home page shows the hero title and subtitle (index.tsx: Home) -> Open home
# expects: the marina section shows its title and text, and one tile per departure marina, each linking to the skipper search for that marina (marina-tiles.tsx: MarinaTiles) -> Marina tiles
# expects: a tile opens the skipper search with its marina chosen (marina-tiles.tsx: MarinaTiles) -> Open marina search
# expects: the marina section shows at most six tiles, in the order the backend lists the marinas (marina-tiles.tsx: MarinaTiles) -> Six tiles at most
# expects: the marina section is left out when there is no marina (marina-tiles.tsx: MarinaTiles) -> No marinas
# expects: the booking steps section shows its title, its note and three numbered steps with a title and a text each (booking-steps.tsx: BookingSteps) -> Booking steps

mock_locations() {
  echo "async page => {
    const origin = await page.evaluate(() => location.origin);
    await page.route('**/api/commons/locations?*', route => route.fulfill({
      json: $1,
      headers: { 'access-control-allow-origin': origin, 'access-control-allow-credentials': 'true' },
    }));
    try {
      const answered = page.waitForResponse(response => response.url().includes('/api/commons/locations'));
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

step "Marina tiles" "Under the hero, the marina section has its title and text, and a tile per marina the backend lists, each linking to the skipper search for that marina."
expected=$(api.sh GET /api/commons/locations | jq -c '.[0:6] | map({name, href: ("/search?locations=" + .code)})')
pw.sh run-code "async page => {
  const section = page.getByRole('heading', { name: 'Where you can sail from', level: 2 }).locator('xpath=../..');
  await section.getByText('Every trip starts and ends at the same marina. Pick the one closest to the islands you want to see.', { exact: true }).waitFor();
  const links = section.getByRole('listitem').getByRole('link');
  await links.first().waitFor();
  const tiles = await links.evaluateAll(anchors => anchors.map(anchor => ({ name: anchor.textContent.trim(), href: anchor.getAttribute('href') })));
  if (JSON.stringify(tiles) !== JSON.stringify($expected)) throw new Error('tiles are ' + JSON.stringify(tiles));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/marina-tiles.png" > /dev/null

step "Open marina search" "Choose the first marina tile; the skipper search opens with that marina in the query and chosen in the Where field."
code=$(jq -r '.[0].code' <<< "$(api.sh GET /api/commons/locations)")
name=$(jq -r '.[0].name' <<< "$(api.sh GET /api/commons/locations)")
pw.sh run-code "async page => {
  const section = page.getByRole('heading', { name: 'Where you can sail from', level: 2 }).locator('xpath=../..');
  await section.getByRole('listitem').getByRole('link').first().click();
  await page.waitForURL('**/search?locations=$code');
  const where = page.getByRole('combobox', { name: 'Where' });
  await where.waitFor();
  const chosen = await where.evaluate(select => Array.from(select.selectedOptions).map(option => option.textContent));
  if (!chosen.includes('$name')) throw new Error('Where holds ' + JSON.stringify(chosen));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/marina-search.png" > /dev/null

step "Six tiles at most" "With eight marinas listed, the home page shows only the first six tiles, in the listed order."
locations=$(jq -nc '[range(1; 9) | {id: (900 + .), code: ("VHL" + tostring), name: ("verify-home-landing-marina-" + tostring)}]')
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "$(mock_locations "$locations" "
      const section = page.getByRole('heading', { name: 'Where you can sail from', level: 2 }).locator('xpath=../..');
      await section.getByRole('listitem').getByRole('link').first().waitFor();
      const tiles = await section.getByRole('listitem').getByRole('link').evaluateAll(anchors => anchors.map(anchor => anchor.textContent.trim() + ' ' + anchor.getAttribute('href')));
      const wanted = [1, 2, 3, 4, 5, 6].map(number => 'verify-home-landing-marina-' + number + ' /search?locations=VHL' + number);
      if (JSON.stringify(tiles) !== JSON.stringify(wanted)) throw new Error('tiles are ' + JSON.stringify(tiles));
    ")" > /dev/null

step "No marinas" "With no marina listed, the home page leaves the marina section out and still shows the rest of the page."
pw.sh run-code "$(mock_locations '[]' "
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
