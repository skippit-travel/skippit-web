# Use the booking bar of a skipper profile and a yacht page on a phone: pick dates, enter departure and guests in its dialog, and request to book.
# touches: src/components/public/product/product-availability-widget-mobile.tsx src/components/public/product/product-availability-widget.tsx src/components/public/product/product-availability-form.tsx
# expects: on a phone the bar shows Add dates and a disabled Request to book while the wide widget is hidden (product-availability-widget.tsx: ProductAvailabilityWidget; product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile) -> Open phone bar
# expects: choosing a range on the phone bar puts from and to in the address (product-availability-widget-mobile.tsx: onRangeChange) -> Pick dates on phone
# expects: with dates the phone bar shows the total and the date range (product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile) -> Pick dates on phone
# expects: Request to book on the phone bar without a departure or guests opens a dialog with the widget's dates, Departure and Guests fields (product-availability-widget-mobile.tsx: onBookLocal) -> Request on phone
# expects: Request to book in the phone dialog without a departure keeps the dialog open, focuses Departure and tints its field (product-availability-form.tsx: onBookLocal) -> Request on phone
# expects: Request to book in the phone dialog with dates, a departure and guests opens the booking page with all four (product-availability-form.tsx: onBookLocal) -> Request on phone
# expects: Trip details reopens the current offer and travel fields even when all selections are complete (product-availability-widget-mobile.tsx: BookingDetailsContent trip button) -> Request on phone with everything
# expects: Request to book on the phone bar with dates, a departure and guests in the address opens the booking page directly (product-availability-widget-mobile.tsx: onBookLocal) -> Request on phone with everything
# expects: on a yacht with one departure the phone dialog asks for guests without a Departure field and opens the yacht booking page with that departure (product-availability-widget-mobile.tsx: onBookLocal) -> Request yacht on phone
# expects: unavailable dates show Not available on the phone bar with a disabled Request to book (product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile) -> Open unavailable on phone
# shares: platform-settings: the platform high season dates, set when missing

skp=verify-profiles-avail-phone
yacht=$skp-y$((EPOCHSECONDS % 100000))
traveller=$skp-user@example.com
phone=$VERIFY_FEATURE

cleanup() { skipper.sh delete "$skp" || true; yacht.sh delete "$yacht" || true; }

step "Open phone bar" "On a 390 px wide screen the skipper profile shows the bottom bar with Add dates and a disabled Request to book, and the wide widget's fields are hidden."
cleanup
trips-settings.sh seasons > /dev/null
marina=$(place.sh ref 'Olympic Marina')
info=$(skipper.sh create "$skp" --area Attica)
id=$(jq -r .skipperId <<< "$info")
from=$(jq -r .from <<< "$info")
to=$(jq -r .to <<< "$info")
d1=$(date -d "$from +2 days" +%F)
d2=$(date -d "$from +5 days" +%F)
d3=$(date -d "$from +10 days" +%F)
d4=$(date -d "$from +13 days" +%F)
gone1=$(date -d "$to +10 days" +%F)
gone2=$(date -d "$to +13 days" +%F)
label1=$(LC_ALL=C date -d "$d1" +'%-d %b %Y')
label2=$(LC_ALL=C date -d "$d2" +'%-d %b %Y')
yacht_id=$(yacht.sh create "$yacht" | jq -er .yachtId)
account.sh create "$traveller" user Verify Traveller > /dev/null
offer=$(api.sh GET "/api/availability/check/$id?from=$d1&to=$d2" | tee "$EVIDENCE/offer.json")
money() { LC_ALL=C printf '€%.2f' "$(jq -r ".offer.$1 / 100" <<< "$offer")"; }
VERIFY_SESSION=$phone signin.sh "$traveller" "/profiles/$id"
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('$WEB/profiles/$id');
  await page.getByRole('button', { name: 'Add dates' }).waitFor();
  if (!await page.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('Request to book is enabled without dates');
  if (await page.getByRole('button', { name: /^Check-in/ }).count()) throw new Error('the wide widget shows on a phone');
}" > /dev/null

step "Pick dates on phone" "On the phone bar choose Add dates and pick two days; the address gets from and to, and the bar shows the total and the date range."
VERIFY_SESSION=$phone pick-dates.sh '^Add dates$' "$d1" "$d2"
range="$(LC_ALL=C date -d "$d1" +'%-d %b') – $(LC_ALL=C date -d "$d2" +'%-d %b')"
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  await page.getByRole('button', { name: '$(money total) $range' }).waitFor();
  const query = await page.evaluate(() => Object.fromEntries(new URL(location.href).searchParams));
  if (query.from !== '$d1' || query.to !== '$d2') throw new Error('address query is ' + JSON.stringify(query));
}" > /dev/null

step "Request on phone" "With dates but no departure or guests, choose Request to book on the phone bar; a dialog shows the dates, Departure and Guests; its Request to book focuses and tints Departure; choosing Olympic Marina, typing 2 guests and Request to book opens /book/skippers/<id> with all four values, whose Request to book sends the request."
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Request to book' }).click();
  const dialog = page.getByRole('dialog', { name: 'Request to book' });
  await dialog.getByRole('button', { name: 'Check-in $label1' }).waitFor();
  await dialog.getByRole('button', { name: 'Check-out $label2' }).waitFor();
  await dialog.getByRole('button', { name: 'Request to book' }).click();
  const departureField = dialog.locator('label', { has: page.getByRole('combobox', { name: 'Departure' }) });
  await page.waitForFunction(() => document.activeElement?.tagName === 'SELECT');
  const tint = await departureField.evaluate(label => getComputedStyle(label).backgroundColor);
  if (tint === 'rgba(0, 0, 0, 0)') throw new Error('the focused Departure field is not tinted');
  if (!(await page.evaluate(() => location.pathname)).startsWith('/profiles/')) throw new Error('the page moved without a departure');
  await dialog.getByRole('combobox', { name: 'Departure' }).selectOption({ label: 'Olympic Marina · Lavrio, Attica, Greece' });
  await dialog.getByRole('spinbutton', { name: 'Guests' }).fill('2');
  await page.waitForFunction(() => new URL(location.href).searchParams.get('guests') === '2');
}" > /dev/null
VERIFY_SESSION=$phone pw.sh screenshot --filename="$EVIDENCE/phone-dialog.png" > /dev/null
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog', { name: 'Request to book' });
  const departure = await dialog.getByRole('combobox', { name: 'Departure' }).inputValue();
  await dialog.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(/\/book\/skippers\/$id\?/);
  const query = await page.evaluate(() => JSON.stringify(Object.fromEntries([...new URL(location.href).searchParams].sort())));
  const expected = JSON.stringify({ departure, from: '$d1', guests: '2', to: '$d2' });
  if (query !== expected) throw new Error('booking address query is ' + query + ', expected ' + expected);
  await page.getByRole('button', { name: 'Request to book' }).waitFor();
  await page.getByText('Guests', { exact: true }).scrollIntoViewIfNeeded();
}" > /dev/null
VERIFY_SESSION=$phone pw.sh screenshot --filename="$EVIDENCE/phone-booking-page.png" > /dev/null
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(/\/(payments\/bank|book\/success)\?bookingId=\d+/);
}" > /dev/null
VERIFY_SESSION=$phone pw.sh screenshot --filename="$EVIDENCE/phone-skipper-request-sent.png" > /dev/null

step "Request on phone with everything" "On the phone-width screen open a profile with dates, a departure and guests in the address; review the price and travel fields via Trip details, then Request to book on the bar opens /book/skippers/<id> with them and no dialog."
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id?from=$d3&to=$d4&guests=4&departure=$marina');
  await page.getByRole('button', { name: '$(money total) $(LC_ALL=C date -d "$d3" +'%-d %b') – $(LC_ALL=C date -d "$d4" +'%-d %b')' }).waitFor();
  await page.getByRole('button', { name: /Trip details/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Request to book' });
  await dialog.getByText('Price for your dates').waitFor();
  if (await dialog.getByRole('spinbutton', { name: 'Guests' }).inputValue() !== '4') throw new Error('Trip details lost the guests');
  if (await dialog.getByRole('combobox', { name: 'Departure' }).inputValue() !== '$marina') throw new Error('Trip details lost the departure');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(/\/book\/skippers\/$id\?/);
  const query = await page.evaluate(() => JSON.stringify(Object.fromEntries([...new URL(location.href).searchParams].sort())));
  const expected = JSON.stringify({ departure: '$marina', from: '$d3', guests: '4', to: '$d4' });
  if (query !== expected) throw new Error('booking address query is ' + query + ', expected ' + expected);
}" > /dev/null

step "Request yacht on phone" "On the phone-width screen open the yacht page with dates; Request to book on the bar opens a dialog with Guests and no Departure; typing 3 guests and Request to book opens /book/yachts/<id> with the dates, guests and the yacht's marina, whose Request to book sends the request."
olympic=$(place.sh ref 'Olympic Marina')
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  await page.goto('$WEB/yachts/$yacht_id?from=2027-06-10&to=2027-06-13');
  await page.getByRole('button', { name: /^€/ }).waitFor();
  await page.getByRole('button', { name: 'Request to book' }).click();
  const dialog = page.getByRole('dialog', { name: 'Request to book' });
  await dialog.getByRole('spinbutton', { name: 'Guests' }).fill('3');
  await page.waitForFunction(() => new URL(location.href).searchParams.get('guests') === '3');
  if (await dialog.getByRole('combobox', { name: 'Departure' }).count()) throw new Error('the yacht dialog has a Departure field');
  await dialog.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(/\/book\/yachts\/$yacht_id\?/);
  const query = await page.evaluate(() => JSON.stringify(Object.fromEntries([...new URL(location.href).searchParams].sort())));
  const expected = JSON.stringify({ departure: '$olympic', from: '2027-06-10', guests: '3', to: '2027-06-13' });
  if (query !== expected) throw new Error('booking address query is ' + query + ', expected ' + expected);
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(/\/(payments\/bank|book\/success)\?bookingId=\d+/);
}" > /dev/null
VERIFY_SESSION=$phone pw.sh screenshot --filename="$EVIDENCE/phone-yacht-request-sent.png" > /dev/null

step "Open unavailable on phone" "On the phone-width screen open a profile with dates the skipper is not available on; the bar says Not available and Request to book is disabled."
VERIFY_SESSION=$phone pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id?from=$gone1&to=$gone2');
  await page.getByRole('button', { name: 'Not available' }).waitFor();
  if (!await page.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('Request to book is enabled for unavailable dates');
}" > /dev/null
