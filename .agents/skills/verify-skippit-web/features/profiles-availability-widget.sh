# Use the availability widget of a skipper profile and a yacht page: pick dates, departure and guests, see the price, and request to book.
# touches: src/components/public/product/product-availability-widget-mobile.tsx src/components/public/product/product-availability-widget.tsx
# expects: without an offer the widget asks for dates, shows empty check-in and check-out fields, a Departure field with the marina placeholder and an empty Guests field (product-availability-widget.tsx: ProductAvailabilityWidget) -> Open without dates
# expects: Request to book is disabled while there is no offer (product-availability-widget.tsx: ProductAvailabilityWidget) -> Open without dates
# expects: only days the listing is available on can be picked (product-availability-widget.tsx: ProductAvailabilityWidget; use-check-availability.ts: useCheckAvailability) -> Pick dates
# expects: choosing a range puts from and to in the address and keeps the other parameters (product-availability-widget.tsx: onRangeChange) -> Pick dates
# expects: the chosen dates show in the fields and the offer lists the days, Skippit fees, VAT and total (product-availability-widget.tsx: ProductAvailabilityWidget) -> Pick dates
# expects: choosing a departure puts it in the address (product-availability-widget.tsx: onLocationChange) -> Choose departure and guests
# expects: typing guests puts the number in the address (product-availability-widget.tsx: onGuestsChange) -> Choose departure and guests
# expects: Request to book without a departure focuses the Departure field and stays on the page (product-availability-widget.tsx: onBookLocal) -> Request without departure
# expects: Request to book without guests focuses the Guests field and stays on the page (product-availability-widget.tsx: onBookLocal) -> Request without guests
# expects: Request to book with departure, guests and dates opens the booking page of the skipper (product-availability-widget.tsx: onBookLocal) -> Request with everything
# expects: dates the listing is not available on show Not available, no offer and a disabled Request to book (product-availability-widget.tsx: ProductAvailabilityWidget) -> Open unavailable dates
# expects: the owner of the listing sees the offer but cannot request to book it, on the wide widget and on the phone bar (product-availability-widget.tsx: ProductAvailabilityWidget; product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile) -> Open as owner
# expects: a yacht widget has no Departure field (product-availability-widget.tsx: ProductAvailabilityWidget) -> Open yacht widget
# expects: on a yacht Request to book asks for guests without asking for a departure and stays on the page (product-availability-widget.tsx: onBookLocal) -> Open yacht widget
# expects: on a phone the bar shows Add dates and a disabled Request to book while the wide widget is hidden (product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile) -> Open phone bar
# expects: choosing a range on the phone bar puts from and to in the address (product-availability-widget-mobile.tsx: onRangeChange) -> Pick dates on phone
# expects: with dates the phone bar shows the total and the date range (product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile) -> Pick dates on phone
# expects: Request to book on the phone bar opens the booking page with the dates (product-availability-widget-mobile.tsx: onBookLocal) -> Pick dates on phone
# expects: unavailable dates show Not available on the phone bar with a disabled Request to book (product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile) -> Open unavailable on phone
# shares: platform-settings: the platform high season dates, set when missing

skp=verify-profiles-avail-widget
yacht=$skp-yacht
traveller=$skp-user@example.com
owner=$skp-owner@example.com
phone=$VERIFY_FEATURE-phone
ownerphone=$VERIFY_FEATURE-owner

cleanup() { skipper.sh delete "$skp" || true; yacht.sh delete "$yacht" || true; }

step "Open without dates" "A traveller opens a skipper profile with no dates; the widget asks to add dates, shows empty check-in, check-out, Departure and Guests fields, and Request to book is disabled."
cleanup
trips-settings.sh seasons > /dev/null
info=$(skipper.sh create "$skp")
id=$(jq -r .skipperId <<< "$info")
from=$(jq -r .from <<< "$info")
to=$(jq -r .to <<< "$info")
d1=$(date -d "$from +2 days" +%F)
d2=$(date -d "$from +5 days" +%F)
gone1=$(date -d "$to +10 days" +%F)
gone2=$(date -d "$to +13 days" +%F)
label1=$(LC_ALL=C date -d "$d1" +'%-d %b %Y')
label2=$(LC_ALL=C date -d "$d2" +'%-d %b %Y')
yacht_id=$(yacht.sh create "$yacht" | jq -er .yachtId)
account.sh create "$traveller" user Verify Traveller > /dev/null
signin.sh "$traveller" "/profiles/$id"
pw.sh run-code "async page => {
  const widget = page.getByRole('complementary');
  await widget.getByText('Add your dates to see the price').waitFor();
  await widget.getByRole('button', { name: 'Check-in Add date' }).waitFor();
  await widget.getByRole('button', { name: 'Check-out Add date' }).waitFor();
  const departure = widget.getByRole('combobox', { name: 'Departure' });
  await departure.waitFor();
  await departure.locator('option', { hasText: 'Lavrio' }).waitFor({ state: 'attached' });
  if (await departure.inputValue() !== '') throw new Error('Departure starts as ' + await departure.inputValue());
  const placeholder = departure.locator('option').first();
  const placeholderText = await placeholder.textContent();
  const placeholderDisabled = await placeholder.getAttribute('disabled');
  if (placeholderText !== 'Choose a departure marina' || placeholderDisabled === null) throw new Error('the Departure placeholder is ' + placeholderText + ', disabled: ' + placeholderDisabled);
  const guests = widget.getByRole('spinbutton', { name: 'Guests' });
  if (await guests.inputValue() !== '' || await guests.getAttribute('placeholder') !== 'Add guests') throw new Error('Guests is not empty with its placeholder');
  if (!await widget.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('Request to book is enabled without an offer');
  if (await widget.getByText('Total').count()) throw new Error('an offer shows without dates');
}" > /dev/null

step "Pick dates" "Open the picker from /profiles/<id>?guests=2; days before the window are disabled and its days are enabled; picking two days puts from and to in the address with guests kept, fills both fields and shows the price rows."
pw.sh run-code "async page => { await page.goto('$WEB/profiles/$id?guests=2'); await page.getByRole('complementary').getByRole('button', { name: 'Check-in Add date' }).waitFor(); }" > /dev/null
pick-dates.sh check '^Check-in' "$(date -d "$from -1 day" +%F)" "$d1"
pick-dates.sh '^Check-in' "$d1" "$d2"
offer=$(api.sh GET "/api/availability/check/$id?from=$d1&to=$d2" | tee "$EVIDENCE/offer.json")
money() { LC_ALL=C printf '€%.2f' "$(jq -r ".offer.$1 / 100" <<< "$offer")"; }
pw.sh run-code "async page => {
  const query = await page.evaluate(() => JSON.stringify(Object.fromEntries([...new URL(location.href).searchParams].sort())));
  const expected = JSON.stringify({ from: '$d1', guests: '2', to: '$d2' });
  if (query !== expected) throw new Error('address query is ' + query + ', expected ' + expected);
  const widget = page.getByRole('complementary');
  await widget.getByRole('button', { name: 'Check-in $label1' }).waitFor();
  await widget.getByRole('button', { name: 'Check-out $label2' }).waitFor();
  await widget.getByText('Price for your dates').waitFor();
  const amount = async label => (await widget.locator('dt', { hasText: label }).locator('xpath=following-sibling::dd').innerText()).trim();
  const expectedRows = { '3 days trip': '$(money amount)', 'Skippit fees': '$(money commission)', 'VAT': '$(money vat)', 'Total': '$(money total)' };
  for (const [label, value] of Object.entries(expectedRows)) {
    const shown = await amount(label);
    if (shown !== value) throw new Error(label + ' shows ' + shown + ', expected ' + value);
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/widget-offer.png" > /dev/null

step "Choose departure and guests" "Choose Lavrio as the departure and type 3 guests; the address gains departure=LAV and guests=3, and the fields show them."
pw.sh run-code "async page => {
  const widget = page.getByRole('complementary');
  await widget.getByRole('combobox', { name: 'Departure' }).selectOption({ label: 'Lavrio' });
  await page.waitForFunction(() => location.search.includes('departure=LAV'));
  await widget.getByRole('spinbutton', { name: 'Guests' }).fill('3');
  await page.waitForFunction(() => location.search.includes('guests=3'));
  const query = await page.evaluate(() => JSON.stringify(Object.fromEntries([...new URL(location.href).searchParams].sort())));
  const expected = JSON.stringify({ departure: 'LAV', from: '$d1', guests: '3', to: '$d2' });
  if (query !== expected) throw new Error('address query is ' + query + ', expected ' + expected);
  if (await widget.getByRole('combobox', { name: 'Departure' }).inputValue() !== 'LAV') throw new Error('the Departure field does not show Lavrio');
  if (await widget.getByRole('spinbutton', { name: 'Guests' }).inputValue() !== '3') throw new Error('the Guests field does not show 3');
}" > /dev/null

step "Request without departure" "With dates and guests but no departure, choose Request to book; nothing opens and the Departure field has focus."
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id?from=$d1&to=$d2&guests=2');
  const widget = page.getByRole('complementary');
  await widget.getByText('Price for your dates').waitFor();
  await widget.getByRole('button', { name: 'Request to book' }).click();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const state = await page.evaluate(() => ({ path: location.pathname, focused: document.activeElement?.tagName + ':' + (document.activeElement?.getAttribute('aria-label') ?? '') }));
  if (state.path !== '/profiles/$id') throw new Error('the page moved to ' + state.path);
  if (!state.focused.startsWith('SELECT')) throw new Error('focus is on ' + state.focused);
}" > /dev/null

step "Request without guests" "With dates and a departure but no guests, choose Request to book; nothing opens and the Guests field has focus."
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id?from=$d1&to=$d2&departure=LAV');
  const widget = page.getByRole('complementary');
  await widget.getByText('Price for your dates').waitFor();
  await widget.getByRole('button', { name: 'Request to book' }).click();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const state = await page.evaluate(() => ({ path: location.pathname, focused: document.activeElement?.tagName + ':' + document.activeElement?.getAttribute('name') }));
  if (state.path !== '/profiles/$id') throw new Error('the page moved to ' + state.path);
  if (state.focused !== 'INPUT:guests') throw new Error('focus is on ' + state.focused);
}" > /dev/null

step "Request with everything" "With dates, a departure and guests, choose Request to book; /book/skippers/<id> opens with all four values."
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id?from=$d1&to=$d2&guests=2&departure=LAV');
  await page.getByRole('complementary').getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(/\/book\/skippers\/$id\?/);
  const query = await page.evaluate(() => JSON.stringify(Object.fromEntries([...new URL(location.href).searchParams].sort())));
  const expected = JSON.stringify({ departure: 'LAV', from: '$d1', guests: '2', to: '$d2' });
  if (query !== expected) throw new Error('booking address query is ' + query + ', expected ' + expected);
}" > /dev/null

step "Open unavailable dates" "Open a profile with dates the skipper is not available on; the widget says Not available, shows no price and Request to book is disabled."
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id?from=$gone1&to=$gone2&guests=2&departure=LAV');
  const widget = page.getByRole('complementary');
  await widget.locator('p', { hasText: 'Not available' }).waitFor();
  if (await widget.getByText('Total').count()) throw new Error('an offer shows for unavailable dates');
  if (!await widget.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('Request to book is enabled for unavailable dates');
}" > /dev/null

step "Open as owner" "The skipper opens their own profile with dates; the price shows but Request to book is disabled, also on a phone-width bar."
account.sh create "$owner" business Verify Owner > /dev/null
VERIFY_SESSION=$ownerphone signin.sh "$owner" "/profiles/$id?from=$d1&to=$d2&guests=2&departure=LAV"
VERIFY_SESSION=$ownerphone pw.sh run-code "async page => {
  const widget = page.getByRole('complementary');
  await widget.getByText('Price for your dates').waitFor();
  await page.getByRole('link', { name: 'Edit profile' }).waitFor();
  if (!await widget.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('the owner can request to book');
  try {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.getByRole('button', { name: 'Request to book' }).waitFor();
    if (!await page.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('the owner can request to book on a phone');
  } finally {
    await page.setViewportSize({ width: 1280, height: 720 });
  }
}" > /dev/null

step "Open yacht widget" "A traveller opens the yacht page with dates and no guests; the widget has no Departure field, and Request to book focuses Guests and stays on the page."
pw.sh run-code "async page => {
  await page.goto('$WEB/yachts/$yacht_id?from=2027-06-10&to=2027-06-13');
  const widget = page.getByRole('complementary');
  await widget.getByText('Price for your dates').waitFor();
  if (await widget.getByRole('combobox', { name: 'Departure' }).count()) throw new Error('a yacht widget has a Departure field');
  await widget.getByRole('button', { name: 'Request to book' }).click();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const state = await page.evaluate(() => ({ path: location.pathname, focused: document.activeElement?.tagName + ':' + document.activeElement?.getAttribute('name') }));
  if (state.path !== '/yachts/$yacht_id') throw new Error('the page moved to ' + state.path);
  if (state.focused !== 'INPUT:guests') throw new Error('focus is on ' + state.focused);
}" > /dev/null

step "Open phone bar" "On a 390 px wide screen the skipper profile shows the bottom bar with Add dates and a disabled Request to book, and the wide widget's fields are hidden."
VERIFY_SESSION=$phone signin.sh "$traveller" "/profiles/$id"
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('$WEB/profiles/$id');
  await page.getByRole('button', { name: 'Add dates' }).waitFor();
  if (!await page.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('Request to book is enabled without dates');
  if (await page.getByRole('button', { name: /^Check-in/ }).count()) throw new Error('the wide widget shows on a phone');
}" > /dev/null

step "Pick dates on phone" "On the phone bar choose Add dates and pick two days; the address gets from and to, the bar shows the total and the date range, and Request to book opens /book/skippers/<id> with the dates."
VERIFY_SESSION=$phone pick-dates.sh '^Add dates$' "$d1" "$d2"
range="$(LC_ALL=C date -d "$d1" +'%-d %b') – $(LC_ALL=C date -d "$d2" +'%-d %b')"
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  const total = '$(money total)';
  await page.getByRole('button', { name: total + ' $range' }).waitFor();
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(/\/book\/skippers\/$id\?/);
  const query = await page.evaluate(() => Object.fromEntries(new URL(location.href).searchParams));
  if (query.from !== '$d1' || query.to !== '$d2') throw new Error('booking address query is ' + JSON.stringify(query));
}" > /dev/null
VERIFY_SESSION=$phone pw.sh screenshot --filename="$EVIDENCE/phone-booking-page.png" > /dev/null

step "Open unavailable on phone" "On the phone-width screen open a profile with dates the skipper is not available on; the bar says Not available and Request to book is disabled."
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id?from=$gone1&to=$gone2');
  await page.getByRole('button', { name: 'Not available' }).waitFor();
  if (!await page.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('Request to book is enabled for unavailable dates');
}" > /dev/null
