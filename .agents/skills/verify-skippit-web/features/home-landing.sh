# Visit the home page as a stranger: read the hero, pick a departure that opens the skipper or yacht search, and read how booking works.
# touches: src/pages/index.tsx src/components/public/home/sailing-areas.tsx src/components/public/home/booking-steps.tsx src/hooks/use-place-search.ts public/img/destinations/santorini.webp public/img/destinations/corfu.webp public/img/destinations/rhodes.webp public/img/destinations/lavrion.webp public/img/destinations/lefkas.webp
# covers: /
# expects: the home page shows the hero title and subtitle (index.tsx: Home) -> Open home
# expects: All destinations searches the selected product and opens results for the chosen place (sailing-areas.tsx: SailingAreas; sailing-areas.tsx: useSearch; place-picker.tsx: PlacePicker) -> Sailing areas
# expects: the product tabs change the destination links and each link opens the matching search for its place (index.tsx: Home; search-widget.tsx: SearchWidget; sailing-areas.tsx: SailingAreas) -> Open marina search
# expects: the page shows up to three photographed destinations from the active product, excluding countries, with credit links (sailing-areas.tsx: SailingAreas; use-place-search.ts: useFeaturedPlaces) -> Three destinations
# expects: the marina section is left out when no place has skippers (sailing-areas.tsx: SailingAreas) -> No marinas
# expects: the booking steps section shows its title, its note and three numbered steps with a title and a text each (booking-steps.tsx: BookingSteps) -> Booking steps

prefix=verify-hl-$((EPOCHSECONDS % 100000))
cleanup() { skipper.sh delete "$prefix" > /dev/null || true; yacht.sh delete "$prefix-yacht" > /dev/null || true; }
mock_places() {
  echo "async page => {
    const origin = await page.evaluate(() => location.origin);
    await page.route('**/api/places?*', route => route.fulfill({
      json: $1,
      headers: { 'access-control-allow-origin': origin, 'access-control-allow-credentials': 'true' },
    }));
    try {
      const answered = page.waitForResponse(response => response.url().includes('/api/places?') && response.url().includes('product=SKIPPER'));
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
  await page.getByRole('heading', { name: 'Sail the Greek islands.', level: 1 }).waitFor();
  await page.getByText('Hire a licensed skipper or charter a yacht from a marina in Greece.', { exact: true }).waitFor();
  const title = await page.title();
  if (title !== 'Skippers and yacht charters in Greece | Skippit') throw new Error('document title is ' + title);
}" > /dev/null

step "Sailing areas" "All destinations finds a skipper departure outside the featured cards."
cleanup
skipper.sh create "$prefix" > /dev/null
yacht.sh create "$prefix-yacht" --departure 'Alimos Marina' > /dev/null
lavrio=$(place.sh ref Lavrio)
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'All destinations' }).click();
  await page.getByRole('combobox').fill('Lavrio');
  await page.getByRole('option', { name: 'Lavrio Attica, Greece', exact: true }).click();
  await page.waitForFunction(() => decodeURIComponent(location.pathname + location.search) === '/search?place=$lavrio');
}" > /dev/null

step "Open marina search" "Open a skipper destination, then switch to Yachts and open a yacht destination."
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Where to set sail' }) });
  for (const product of ['Skippers', 'Yachts']) {
    await page.getByRole('button', { name: product, exact: true }).click();
    const card = section.getByRole('link', { name: new RegExp('^' + product + ' ') }).first();
    const name = await card.locator('span').first().innerText();
    const href = await card.getAttribute('href');
    if (!href.startsWith(product === 'Skippers' ? '/search?place=' : '/search/yachts?place=')) throw new Error(href);
    await card.click();
    await page.waitForURL('$WEB' + href);
    await page.getByRole('button', { name: /^Where/ }).filter({ hasText: name }).waitFor();
    await page.goBack();
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/marina-search.png" > /dev/null

step "Three destinations" "A full directory still shows just three island photos with searchable alternatives."
places=$(jq -nc '[{ref: "country:900", id: 900, kind: "COUNTRY", name: "Greece", ancestors: []}] + [range(1; 101) | {ref: ("place:" + (900 + . | tostring)), id: (900 + .), kind: "DESTINATION", name: (["Rhodes","Corfu","Santorini"][. - 1] // ("Island " + tostring)), ancestors: ([(["Dodecanese","Ionian Islands","Cyclades"][. - 1] // "Cyclades"), "Greece"])}]')
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "$(mock_places "$places" "
      const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Where to set sail' }) });
      await section.getByRole('link', { name: 'Skippers at Santorini' }).waitFor();
      const names = await section.locator('li a').evaluateAll(cards => cards.map(a => a.getAttribute('aria-label')));
      if (names.join('|') !== 'Skippers at Santorini|Skippers at Corfu|Skippers at Rhodes') throw new Error(names.join('|'));
      await section.scrollIntoViewIfNeeded();
      await section.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
      await section.screenshot({path: '$EVIDENCE/sailing-areas.png'});
      await section.getByText('Photo credits').click();
      await section.getByRole('link', {name:'Giles Laurent'}).waitFor();
    ")" > /dev/null

step "No marinas" "With no place listed, the home page leaves the marina section out and still shows the rest of the page."
pw.sh run-code "$(mock_places '[]' "
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
      if (await page.getByRole('heading', { name: 'Where to set sail' }).count()) throw new Error('the marina section is shown without a marina');
      await page.getByRole('heading', { name: 'Sail the Greek islands.', level: 1 }).waitFor();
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
