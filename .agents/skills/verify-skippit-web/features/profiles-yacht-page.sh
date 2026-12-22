# Open a yacht's public page, browse its photos and details, and from it start a booking request.
# touches: src/components/public/product/product-availability-widget-mobile.tsx src/utils/helpers/booking-helpers.ts src/components/general/photo/gallery.tsx src/components/public/product/yacht/yacht.tsx src/components/public/product/yacht/yacht-specifications.tsx src/components/public/product/yacht/yacht-departure.tsx src/pages/yachts/[id].tsx src/components/public/product/product-availability-form.tsx
# covers: /yachts/[id]
# expects: an unknown yacht id shows the Not Found image and no yacht (yachts/[id].tsx: BoatPage) -> Open unknown yacht
# expects: the page shows the yacht's name and its departure point with the places above it (yacht.tsx: Yacht) -> Open yacht page
# expects: the introduction lists boat type, charter type, guests, cabins, berths and bathrooms (yacht.tsx: Yacht) -> Open yacht page
# expects: equipment is listed under its category (yacht.tsx: Yacht) -> Open yacht page
# expects: check-in and check-out times show in 24-hour form with their days (yacht-departure.tsx: YachtDeparture) -> Open yacht page
# expects: a yacht whose departure point has coordinates shows a link to its coordinates (yacht-departure.tsx: YachtDeparture) -> Open yacht page
# expects: Space on board lists length, beam, draught, main sail type, engine, fuel tank and water tank with units (yacht-specifications.tsx: YachtSpecifications) -> Open yacht page
# expects: the extra services and extra options sections are hidden when the yacht has none (yacht.tsx: Yacht) -> Open yacht page
# expects: more than four photos show as a mosaic of five tiles with a Show all button counting every photo (gallery.tsx: Gallery) -> Open yacht page
# expects: a yacht with four photos shows three tiles and a Show all button counting four (gallery.tsx: Gallery) -> Open four-photo yacht
# expects: a return before the arrival or guests that are not a positive whole number are left out of the details request, so the page still shows ([id].tsx: detailsQuery) -> Open four-photo yacht
# expects: a yacht with one photo shows one tile and no Show all button (gallery.tsx: Gallery) -> Open one-photo yacht
# expects: Show all opens the lightbox on the first photo, a tile opens it on that photo, next and previous wrap around the full list, and closing hides it (gallery.tsx: Gallery) -> Browse photos
# expects: on a phone only the first tile shows next to the Show all button (gallery.tsx: Gallery) -> Open yacht on a phone
# expects: while the price of the chosen dates loads, the phone booking bar shows the dates, not Add dates (product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile) -> Open yacht on a phone
# expects: a yacht without photos has no gallery (yacht.tsx: Yacht) -> Open bare yacht
# expects: a yacht without capacity or equipment hides those parts, and one whose departure point has no coordinates shows no map link (yacht.tsx: Yacht) -> Open bare yacht
# expects: facts without a value are left out of the check-in and specification lists (yacht.tsx: Yacht) -> Open bare yacht
# expects: Request to book opens the yacht booking page with the dates and guests of the address and the departure shown on the page (yachts/[id].tsx: BoatPage, onBook) -> Request to book a yacht
# expects: a yacht with two departures offers a Departure choice and shows the departure of its first season without dates (yachts/[id].tsx: BoatPage; product-availability-form.tsx: ProductAvailabilityForm) -> Two departures
# expects: picking new dates keeps the departure shown, so a yacht opened on its dated trip's marina stays there ([id].tsx: BoatPage; product-availability-form.tsx: onRangeChange) -> Two departures
# expects: choosing a departure on a yacht shows that marina, puts it in the address and clears the dates (product-availability-form.tsx: onDepartureChange; yachts/[id].tsx: BoatPage) -> Two departures
# expects: the date picker offers only the arrival days of the chosen departure (yachts/[id].tsx: BoatPage) -> Two departures
# expects: dates with a trip from another departure show Not available, and dates in the chosen departure's season show its price (yachts/[id].tsx: BoatPage) -> Two departures
# expects: dates without a departure in the address show the departure of the matching trip (yachts/[id].tsx: BoatPage) -> Two departures
# expects: the Guests field takes at most the yacht's capacity; more guests show Up to 8 guests and leave Request to book disabled, with or without dates, also on the phone bar (product-availability-form.tsx: ProductAvailabilityForm; product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile; booking-helpers.ts: exceedsCapacity) -> Too many guests
# expects: a yacht without a guest limit takes any number in the Guests field (product-availability-form.tsx: ProductAvailabilityForm) -> Too many guests
# expects: a yacht handed over on Saturdays only offers Saturdays as arrivals and, after one is chosen, Saturdays as returns (yachts/[id].tsx: BoatPage) -> Saturday yacht
# expects: the booking page summarises the yacht with a link back to it (product-summary.tsx: ProductSummary) -> Request to book a yacht
# shares: platform-settings: the platform high season dates, set when missing

base=verify-profiles-yacht-page
traveller=$base-user@example.com

admin=verify-fixture-admin@example.com
cleanup() {
  for suffix in full four one bare; do yacht.sh delete "$base-$suffix" || true; done
  for id in $(api.sh --as "$admin" GET /api/admin/places | jq -r --arg n "$base-marina" '.[] | select(.name == $n) | .id'); do api.sh --as "$admin" DELETE "/api/admin/places/$id" > /dev/null || true; done
}

step "Open unknown yacht" "Open /yachts/999999999; the Not Found image shows, with no yacht heading."
cleanup
trips-settings.sh seasons > /dev/null
account.sh create "$admin" admin > /dev/null
api.sh --as "$admin" POST /api/admin/places "$(jq -nc --arg n "$base-marina" --arg parent "$(place.sh ref Lavrio)" '{status: "ACTIVE", kind: "DEPARTURE_POINT", parent: $parent, nameTranslations: {textEN: $n}, latitude: 37.71, longitude: 24.06}')" > /dev/null
full_id=$(yacht.sh create "$base-full" --images 6 --departure "$base-marina" | jq -er .yachtId)
four_id=$(yacht.sh create "$base-four" --images 4 | jq -er .yachtId)
one_id=$(yacht.sh create "$base-one" --images 1 | jq -er .yachtId)
bare_id=$(yacht.sh create "$base-bare" --bare | jq -er .yachtId)
pw.sh open "$WEB/legal/cookies" > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/yachts/999999999');
  await page.getByRole('img', { name: 'Not Found' }).waitFor();
  if (await page.getByRole('heading', { level: 1 }).count()) throw new Error('a missing yacht shows a yacht heading');
}" > /dev/null

step "Open yacht page" "Open the yacht with six photos at a marina with coordinates; it shows the name, the marina with the places above it, capacity, equipment by category, check-in and check-out facts, a map link, the specifications and a five-tile gallery with Show all 6 photos."
pw.sh run-code "async page => {
  await page.goto('$WEB/yachts/$full_id');
  await page.getByRole('heading', { level: 1, name: '$base-full' }).waitFor();
  await page.getByText('$base-marina, Lavrio, Attica, Greece', { exact: true }).waitFor();
  for (const label of ['Sailing yacht / Bareboat', '8 guests', '3 cabins', '8 berths', '2 bathrooms']) await page.getByText(label, { exact: true }).waitFor();
  await page.getByRole('heading', { level: 2, name: 'Equipment on board' }).waitFor();
  const equipment = (await page.getByText('Navigation', { exact: true }).locator('xpath=..').getByRole('listitem').allTextContents()).join();
  if (equipment !== 'GPS') throw new Error('Navigation lists ' + equipment);
  const fact = async label => (await page.locator('dt').filter({ hasText: new RegExp('^' + label + '\$') }).locator('xpath=following-sibling::dd').innerText()).trim();
  const expected = { 'Check-in': '17:00 Every day', 'Check-out': '09:00 Every day', 'Length': '12 m', 'Beam': '4 m', 'Draught': '2 m', 'Main sail type': 'Full batten', 'Engine': '40 hp', 'Fuel tank': '150 L', 'Water tank': '300 L' };
  for (const [label, value] of Object.entries(expected)) {
    const shown = (await fact(label)).replaceAll(/\\s+/g, ' ');
    if (shown !== value) throw new Error(label + ' shows ' + shown + ', expected ' + value);
  }
  const map = page.getByRole('link', { name: 'View map' });
  await map.waitFor();
  if (await map.evaluate(link => new URL(link.href).searchParams.get('query')) !== '37.71,24.06') throw new Error('map does not point to the departure');
  for (const title of ['Extra services', 'Extra options']) {
    if (await page.getByRole('heading', { name: title }).count()) throw new Error('the page shows ' + title);
  }
  if (await page.getByRole('button', { name: /^Open photo/ }).count() !== 5) throw new Error('expected five photo tiles');
  await page.getByRole('button', { name: 'Show all 6 photos' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-page.png" > /dev/null

step "Browse photos" "Choose Show all 6 photos; the lightbox opens on photo 1, next and previous move through the photos and wrap from the first to the sixth and back, Escape closes it, and choosing tile 3 opens photo 3."
pw.sh run-code "async page => {
  const shows = number => page.waitForFunction(number => { const current = document.querySelector('.ril-image-current'); return !!current && (current.getAttribute('src') ?? '').endsWith('?photo=' + number) && current.style.transition === ''; }, number);
  await page.getByRole('button', { name: 'Show all 6 photos' }).click();
  await shows(1);
  await page.locator('.ril-next-button').click();
  await shows(2);
  await page.locator('.ril-prev-button').click();
  await shows(1);
  await page.locator('.ril-prev-button').click();
  await shows(6);
  await page.locator('.ril-next-button').click();
  await shows(1);
  await page.keyboard.press('Escape');
  await page.locator('.ril-image-current').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Open photo 3' }).click();
  await shows(3);
  await page.locator('.ril-close').click();
  await page.locator('.ril-image-current').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Open photo 3' }).waitFor();
}" > /dev/null

step "Open four-photo yacht" "Open the yacht with four photos and, in the address, dates that are not days, then a return before the arrival and guests of abc, then a day that does not exist and guests of -2; the page still shows, with three tiles and Show all 4 photos."
pw.sh run-code "async page => {
  await page.goto('$WEB/yachts/$four_id?from=abc&to=abd');
  await page.getByRole('heading', { level: 1, name: '$base-four' }).waitFor();
  await page.goto('$WEB/yachts/$four_id?from=2027-06-13&to=2027-06-10&guests=abc');
  await page.getByRole('heading', { level: 1, name: '$base-four' }).waitFor();
  for (const query of ['from=abc&to=abd', 'from=2027-06-13&to=2027-06-10&guests=abc', 'from=2027-02-31&to=2027-03-02&guests=-2']) {
    const response = await page.request.get('$WEB/yachts/$four_id?' + query);
    if (response.status() !== 200) throw new Error('the server render of ' + query + ' answers ' + response.status());
  }
  await page.getByRole('button', { name: 'Show all 4 photos' }).waitFor();
  const tiles = await page.getByRole('button', { name: /^Open photo/ }).count();
  if (tiles !== 3) throw new Error('expected three photo tiles, found ' + tiles);
}" > /dev/null

step "Open one-photo yacht" "Open the yacht with one photo; one tile shows and there is no Show all button."
pw.sh run-code "async page => {
  await page.goto('$WEB/yachts/$one_id');
  await page.getByRole('heading', { level: 1, name: '$base-one' }).waitFor();
  await page.getByRole('button', { name: 'Open photo 1' }).waitFor();
  if (await page.getByRole('button', { name: /^Open photo/ }).count() !== 1) throw new Error('expected one photo tile');
  if (await page.getByRole('button', { name: /Show all/ }).count()) throw new Error('one photo offers Show all');
}" > /dev/null

step "Open yacht on a phone" "On a 390 px wide screen the six-photo yacht shows its first tile and Show all 6 photos, and the other tiles are hidden. While the price of newly chosen dates loads, the booking bar shows the dates, not Add dates."
VERIFY_SESSION=$VERIFY_FEATURE-phone pw.sh open "$WEB/legal/cookies" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-phone pw.sh run-code "async page => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('$WEB/yachts/$full_id');
  await page.getByRole('button', { name: 'Open photo 1' }).waitFor();
  await page.getByRole('button', { name: 'Show all 6 photos' }).waitFor();
  const tiles = await page.getByRole('button', { name: /^Open photo/ }).count();
  if (tiles !== 1) throw new Error('expected one visible photo tile on a phone, found ' + tiles);
  await page.getByRole('button', { name: 'Add dates' }).waitFor();
  await page.route(/[/]api[/]product[/]yachts[/]$full_id[?].*from=/, () => {});
  await page.evaluate(() => window.next.router.push('/yachts/$full_id?from=2027-06-10&to=2027-06-13&guests=3'));
  await page.getByRole('button', { name: '10 Jun – 13 Jun' }).waitFor();
  if (await page.getByRole('button', { name: 'Add dates' }).count()) throw new Error('the phone bar asks for dates while the price loads');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-phone pw.sh screenshot --filename="$EVIDENCE/yacht-phone.png" > /dev/null

step "Open bare yacht" "Open the yacht with no photos, capacity, equipment or times at a marina without coordinates; it shows the name, marina, departure heading without times and three specifications."
pw.sh run-code "async page => {
  await page.goto('$WEB/yachts/$bare_id');
  await page.getByRole('heading', { level: 1, name: '$base-bare' }).waitFor();
  await page.getByText('Olympic Marina, Lavrio, Attica, Greece', { exact: true }).waitFor();
  if (await page.getByRole('button', { name: /Open photo|Show all/ }).count()) throw new Error('a yacht without photos shows a gallery');
  if (await page.getByRole('link', { name: 'View map' }).count()) throw new Error('the page shows a map link without coordinates');
  for (const title of ['Equipment on board', 'Extra services', 'Extra options']) {
    if (await page.getByRole('heading', { name: title }).count()) throw new Error('the page shows ' + title);
  }
  if (await page.getByText(/guests|cabins|berths|bathrooms/).count()) throw new Error('the page shows a capacity line');
  await page.getByRole('heading', { level: 2, name: 'Departure & return' }).waitFor();
  const labels = (await page.locator('dt').allTextContents()).sort().join();
  if (labels !== 'Beam,Length,Main sail type') throw new Error('facts shown: ' + labels);
}" > /dev/null

step "Request to book a yacht" "A signed-in traveller opens the six-photo yacht with dates and guests in the address and chooses Request to book; /book/yachts/<id> opens with the same dates and guests, the yacht's marina as departure, and a summary of the yacht."
marina_ref=$(place.sh ref "$base-marina")
account.sh create "$traveller" user Verify Traveller > /dev/null
signin.sh "$traveller" "/yachts/$full_id?from=2027-06-10&to=2027-06-13&guests=3"
pw.sh run-code "async page => {
  await page.getByRole('heading', { level: 1, name: '$base-full' }).waitFor();
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(/\/book\/yachts\/$full_id\?/);
  const query = await page.evaluate(() => JSON.stringify(Object.fromEntries([...new URL(location.href).searchParams].sort())));
  const expected = JSON.stringify({ departure: '$marina_ref', from: '2027-06-10', guests: '3', to: '2027-06-13' });
  if (query !== expected) throw new Error('booking address query is ' + query + ', expected ' + expected);
  await page.getByRole('heading', { level: 1, name: 'Request to book' }).waitFor();
  const link = page.getByRole('link', { name: '$base-full Yacht' });
  await link.waitFor();
  const href = await link.getAttribute('href');
  if (!href.startsWith('/yachts/$full_id')) throw new Error('summary link is ' + href);
  if (await link.getAttribute('target') !== '_blank') throw new Error('summary link does not open a new tab');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-booking-page.png" > /dev/null

step "Two departures" "Open the stub yacht that sails from Alimos Marina until July 2027 and from Kos Marina after; it shows Alimos and a Departure choice of both. Choosing Kos shows Kos and clears the dates, the picker offers 1 July and not 30 June, Kos dates in July show a price and June dates at Kos show Not available. July dates with no departure show Kos, and picking a new date there writes Kos into the address."
drift=$(yacht.sh id 'Stub Drift')
alimos=$(place.sh ref 'Alimos Marina')
kos=$(place.sh ref 'Kos Marina')
kos_total=$(api.sh GET "/api/product/yachts/$drift?from=2027-07-05&to=2027-07-08&guests=2" | jq -er --arg kos "$kos" '.trips[] | select(.departure.ref == $kos) | .offer.total')
pw.sh run-code "async page => {
  await page.goto('$WEB/yachts/$drift?from=2027-06-10&to=2027-06-13&guests=2');
  await page.getByText(/^Alimos Marina, /).waitFor();
  const choice = page.getByRole('combobox', { name: 'Departure' });
  const options = (await choice.locator('option:not([disabled])').allTextContents()).map(text => text.split(' · ')[0]);
  if (options.join('|') !== 'Alimos Marina|Kos Marina') throw new Error('departures offered: ' + options.join('|'));
  await choice.selectOption('$kos');
  await page.waitForFunction(() => { const query = new URL(location.href).searchParams; return query.get('departure') === '$kos' && !query.has('from') && !query.has('to'); });
  await page.getByText(/^Kos Marina, /).waitFor();
}" > /dev/null
pick-dates.sh check '^Check-in' 2027-06-30 2027-07-01
pw.sh run-code "async page => {
  const money = cents => page.evaluate(c => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(c / 100), cents);
  await page.goto('$WEB/yachts/$drift?departure=$kos&from=2027-07-05&to=2027-07-08&guests=2');
  await page.getByText(await money($kos_total), { exact: true }).first().waitFor();
  await page.goto('$WEB/yachts/$drift?departure=$kos&from=2027-06-10&to=2027-06-13&guests=2');
  await page.getByText('Not available', { exact: true }).first().waitFor();
  await page.goto('$WEB/yachts/$drift?from=2027-07-05&to=2027-07-08&guests=2');
  await page.getByText(/^Kos Marina, /).waitFor();
  if ((await page.getByRole('combobox', { name: 'Departure' }).inputValue()) !== '$kos') throw new Error('the Departure choice does not show Kos');
  await page.getByRole('button', { name: /^Check-in/ }).click();
  await page.getByRole('button', { name: /July 10th, 2027/ }).click();
  await page.waitForFunction(() => new URL(location.href).searchParams.get('departure') === '$kos');
  await page.getByText(/^Kos Marina, /).waitFor();
}" > /dev/null
pw.sh run-code "async page => { await page.goto('$WEB/yachts/$drift?departure=$alimos'); await page.getByText(/^Alimos Marina, /).waitFor(); }" > /dev/null
pick-dates.sh check '^Check-in' 2027-07-01 2027-06-30
pw.sh screenshot --filename="$EVIDENCE/yacht-two-departures.png" > /dev/null

step "Too many guests" "Type 9 guests on the six-photo yacht, which takes 8; Up to 8 guests shows and Request to book stays disabled, without dates and with dates. Changing to 8 shows the price and enables it. The phone bar says the same, and the bare yacht, without a guest limit, takes 40."
pw.sh run-code "async page => {
  await page.goto('$WEB/yachts/$full_id');
  const widget = page.getByRole('complementary');
  const guests = widget.getByRole('spinbutton', { name: 'Guests' });
  const book = widget.getByRole('button', { name: 'Request to book' });
  const limit = widget.getByText('Up to 8 guests', { exact: true });
  if (await guests.getAttribute('max') !== '8') throw new Error('the Guests field allows up to ' + await guests.getAttribute('max'));
  await guests.fill('9');
  await limit.waitFor();
  if (!await book.isDisabled()) throw new Error('nine guests can request without dates');
  await page.goto('$WEB/yachts/$full_id?from=2027-06-10&to=2027-06-13&guests=9');
  await limit.waitFor();
  if (await widget.getByText('Not available', { exact: true }).count()) throw new Error('nine guests show Not available');
  if (!await book.isDisabled()) throw new Error('nine guests can request');
}" > /dev/null
pw.sh run-code "async page => { await page.getByRole('complementary').getByRole('button', { name: 'Request to book' }).scrollIntoViewIfNeeded(); }" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-too-many-guests.png" > /dev/null
pw.sh run-code "async page => {
  const widget = page.getByRole('complementary');
  await widget.getByRole('spinbutton', { name: 'Guests' }).fill('8');
  await widget.getByText('Price for your dates').waitFor();
  await widget.getByText('Up to 8 guests', { exact: true }).waitFor({ state: 'detached' });
  if (!await widget.getByRole('button', { name: 'Request to book' }).isEnabled()) throw new Error('eight guests cannot request');
  await page.goto('$WEB/yachts/$bare_id?guests=40');
  const guests = widget.getByRole('spinbutton', { name: 'Guests' });
  await guests.waitFor();
  if (await guests.getAttribute('max') !== null || await widget.getByText(/^Up to/).count()) throw new Error('a yacht without a limit shows one');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-phone pw.sh run-code "async page => {
  await page.unrouteAll();
  await page.goto('$WEB/yachts/$full_id?from=2027-06-10&to=2027-06-13&guests=9');
  await page.getByRole('button', { name: /^Up to 8 guests/ }).waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-phone pw.sh screenshot --filename="$EVIDENCE/yacht-phone-too-many-guests.png" > /dev/null

step "Saturday yacht" "Stub Gale is handed over on Saturdays: its picker offers Saturday 5 June and not Sunday 6 June as arrival and, after 5 June, Saturday 12 June and not Friday 11 June as return."
gale=$(yacht.sh id 'Stub Gale')
pw.sh run-code "async page => { await page.goto('$WEB/yachts/$gale'); await page.getByRole('heading', { level: 1, name: 'Stub Gale' }).waitFor(); }" > /dev/null
pick-dates.sh check '^Check-in' 2027-06-06 2027-06-05
pw.sh run-code "async page => { await page.goto('$WEB/yachts/$gale?from=2027-06-05'); await page.getByRole('heading', { level: 1, name: 'Stub Gale' }).waitFor(); }" > /dev/null
pick-dates.sh check '^Check-in' 2027-06-11 2027-06-12
