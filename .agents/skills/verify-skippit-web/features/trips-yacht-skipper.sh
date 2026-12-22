# A traveller asks for a yacht and a skipper as one trip, gives one card for both, and everyone sees that the two belong together.
# touches: src/components/public/book/skipper-picker.tsx src/components/public/book/book-request.tsx src/pages/payments/bank.tsx src/pages/book/success.tsx src/components/bookings/details/companion-booking.tsx src/components/bookings/details/booking-details-page.tsx src/components/bookings/details/booking-details-content.tsx src/hooks/booking/use-cancel-booking.ts src/hooks/cms/use-admin-bookings.ts src/components/cms/bookings-table.tsx src/utils/transform/booking/transform-booking.ts src/components/public/book/skipper-picker.tsx
# covers: /book/yachts/[id], /payments/bank, /book/success, /trips/[id], /business/bookings/[id], /admin/bookings
# shares: platform-settings: the platform's skipPayment flag
# expects: the yacht request page offers the skippers the server finds eligible for the yacht's marina, dates and guests, five at a time with their trip price, and starts with no skipper (skipper-picker.tsx: SkipperPicker) -> Pick a skipper
# expects: with a skipper picked the page says that both have to accept, retitles the message, and prices the whole trip; going back to no skipper undoes that (book-request.tsx: BookRequest) -> Pick a skipper
# expects: the selected skipper links to their profile and the phone action bar updates as the traveller adds and removes a skipper (skipper-picker.tsx: SkipperPicker; book-request.tsx: BookRequest) -> Pick a skipper
# expects: a failure to load skippers offers a retry without claiming that none are available (skipper-picker.tsx: SkipperPicker) -> No skipper
# expects: with no skipper picked, Request to book still asks for the yacht alone (book-request.tsx: onBook) -> Yacht alone
# expects: a marina without a free skipper says so, and skippers who depart from another marina are not offered (skipper-picker.tsx: SkipperPicker) -> No skipper
# expects: a trip the server refuses shows an error, the page stays, nothing is booked, and once the server no longer quotes the skipper the choice goes back to No skipper with the list fetched again without the refused skipper (book-request.tsx: onBookTrip, BookRequest) -> Refused
# expects: a chosen skipper stays chosen while the server still quotes them, also when a refreshed list no longer holds them on the loaded pages (book-request.tsx: BookRequest; skipper-picker.tsx: SkipperPicker) -> Price changes
# expects: a trip request with no answer keeps the chosen skipper, so trying again cannot book the yacht alone (book-request.tsx: onBookTrip) -> Refused
# expects: a skipper quote with no answer keeps the skipper chosen with Request to book disabled, and the quote is fetched again (book-request.tsx: BookRequest, isRefused) -> Refused
# expects: a refusal while the chosen skipper is still free keeps that skipper chosen (book-request.tsx: BookRequest) -> Refused
# expects: Request to book sends one trip with the message, and the payment page asks for one card, shows the trip's total and says it covers both and is held until both accept, then the request sent page shows both booking numbers and that total (book-request.tsx: onBookTrip; bank.tsx: BankPage, BankForm, onPaid; booking-helpers.ts: paysForTrip; success.tsx: PaymentSuccessPage) -> Request and pay
# expects: each trip page names the other booking with its status, links it and says that the two end together (companion-booking.tsx: CompanionBooking; booking-details-content.tsx: BookingDetailsContent) -> View the trip
# expects: the skipper sees the yacht of the trip without a link (companion-booking.tsx: CompanionBooking) -> The skipper's view
# expects: the admin's list names the other booking of a trip with its status, Reject that the other booking is canceled too, and Approve whether the customer is charged now or once both are approved (bookings-table.tsx: BookingsTable; use-admin-bookings.ts: useAdminBookings) -> The admin accepts
# expects: Cancel booking asks to cancel the whole trip, and both sides are canceled (use-cancel-booking.ts: useCancelBooking; booking-details-page.tsx: useCancelBooking) -> Cancel the trip
# expects: a side that waits for the other one offers no Pay now (booking-details-page.tsx: BookingDetailsPage; booking-helpers.ts: allows) -> Cancel the trip
# expects: when the card of a trip both accepted cannot be charged, either side's page says until when to pay before the whole trip is canceled, shows the total of the one payment and offers Pay now; the skipper and the admin's list see that the customer still has to pay (booking-details-page.tsx: BookingDetailsPage, paymentDueText; bookings-table.tsx: BookingsTable) -> Card refused
# expects: paying again from the skipper's side pays for both, says the card is charged now, and neither side offers Pay now afterwards (bank.tsx: BankForm; success.tsx: PaymentSuccessPage) -> Card refused
# expects: with a skipper picked the page prices the yacht and the skipper from one server quote for both, and the trip total adds those two (book-request.tsx: BookRequest; transform-booking.ts: transformBookYachtOverview) -> Pick a skipper, Price changes
# expects: when the skipper's price changes after the page quoted it, Request to book is refused, nothing is booked, and the page shows the old and new trip totals and the skipper's new price in their row; a quote refreshed in the background with a new yacht price shows them before any request; booking again books at the new price (book-request.tsx: BookRequest, onFailed; skipper-picker.tsx: SkipperPicker) -> Price changes
# expects: when the platform skips payment the request sent page opens at once (book-request.tsx: onBookTrip) -> Skip payment

prefix=verify-ys-$((EPOCHSECONDS % 100000))
client=$prefix-client@example.com
admin=verify-adm-yacht-admin@example.com
yacht_name=$prefix-yacht
adrift=$prefix-adrift
skipper=$prefix-1
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")
mine="from skp_booking where user_fk = (select id from skp_user where email = '$client')"

cleanup() {
  trips-settings.sh skip-payment false > /dev/null || true
  db.sh "delete $mine" > /dev/null || true
  for n in 1 2 3 4 5 6; do skipper.sh delete "$prefix-$n" > /dev/null || true; done
  yacht.sh delete "$yacht_name" > /dev/null || true
  yacht.sh delete "$adrift" > /dev/null || true
}
eur() { awk -v c="$1" 'BEGIN { printf "€%.2f", c / 100 }'; }
shown() { awk -v c="$1" 'BEGIN { s = sprintf("%.2f", c / 100); n = index(s, "."); i = substr(s, 1, n - 1); g = ""; while (length(i) > 3) { g = "," substr(i, length(i) - 2) g; i = substr(i, 1, length(i) - 3) } printf "€%s%s%s", i, g, substr(s, n) }'; }
request_page() { echo "$WEB/book/yachts/$yacht?from=$1&to=$2&guests=4"; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'
pay="await page.getByRole('button', { name: 'Pay now' }).waitFor();
  await page.getByRole('button', { name: 'Pay now' }).evaluate(el => { const key = Object.keys(el).find(k => k.startsWith('__reactFiber')); let fiber = el[key]; while (fiber.return) fiber = fiber.return; const todo = [fiber]; while (todo.length) { const node = todo.pop(); if (node.memoizedProps && typeof node.memoizedProps.onInstance === 'function') { node.memoizedProps.onInstance({ requestPaymentMethod: async () => ({ nonce: 'verify-fake-nonce' }), clearSelectedPaymentMethod: () => {} }); return; } if (node.sibling) todo.push(node.sibling); if (node.child) todo.push(node.child); } throw new Error('no Drop-in element found'); });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  await page.getByRole('button', { name: 'Pay now' }).click();"
pick="const option = page.getByRole('radio', { name: /$skipper v\\./ });
  await page.getByRole('radio').nth(1).waitFor();
  while (!await option.count()) {
    const shown = await page.getByRole('radio').count();
    await page.getByRole('button', { name: 'Show more skippers' }).click();
    await page.waitForFunction(count => document.querySelectorAll('input[type=radio]').length > count, shown);
  }
  await option.check();"

step "Pick a skipper" "The traveller opens the request page of a yacht at Olympic Marina for 8-11 June. Five free skippers show with their prices, and Show more skippers brings the rest. Picking one prices the trip and says that both have to accept; No skipper undoes it."
trips-settings.sh seasons
trips-settings.sh skip-payment false
account.sh create "$client" user Verify Traveller > /dev/null
account.sh create "$admin" admin Verify Admin > /dev/null
yacht=$(yacht.sh create "$yacht_name" | jq -er .yachtId)
for n in 6 5 4 3 2 1; do listing=$(skipper.sh create "$prefix-$n" --from 2027-06-05 --to 2027-06-20 --amount "15$n"); done
sid=$(jq -er .skipperId <<< "$listing")
owner=$(jq -er .ownerEmail <<< "$listing")
price=$(api.sh --as "$client" GET "/api/bookings/overview?product=$sid&from=2027-06-08&to=2027-06-11&guests=4&departure=$(place.sh ref 'Olympic Marina')" | jq -e .offer.total)
yacht_price=$(api.sh --as "$client" GET "/api/bookings/overview?product=$yacht&from=2027-06-08&to=2027-06-11&guests=4" | jq -e .offer.total)
signin.sh "$client" "/book/yachts/$yacht?from=2027-06-08&to=2027-06-11&guests=4"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Add a skipper' }).waitFor();
  await page.getByText('These skippers sail from Olympic Marina and are free on your dates.', { exact: true }).waitFor();
  if (await page.getByRole('radio').count() !== 6) throw new Error('not No skipper and five skippers: ' + await page.getByRole('radio').count());
  if (!await page.getByRole('radio', { name: 'No skipper' }).isChecked()) throw new Error('a skipper is picked already');
  $pick
  await page.getByRole('heading', { name: 'Message the charter company and your skipper' }).waitFor();
  await page.getByText('Your trip is confirmed once the charter company and the skipper both accept, within 24 hours.', { exact: true }).waitFor();
  await page.locator('label').filter({ has: option }).getByText('$(eur "$price")', { exact: true }).waitFor();
  const total = (await page.locator('p', { hasText: 'Trip total' }).innerText()).replace(/,/g, '');
  if (!total.includes('$(eur $((price + yacht_price)))')) throw new Error('the trip total says ' + total);
}" > /dev/null
pw.sh screenshot --full-page --filename="$EVIDENCE/picked.png" > /dev/null
pw.sh run-code "async page => {
  await page.locator('a[href=\"/profiles/$sid\"]').waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  const price = page.getByRole('link', { name: /Price details/ });
  await price.filter({ hasText: '$(shown $((price + yacht_price)))' }).waitFor();
  await page.getByRole('radio', { name: 'No skipper' }).check();
  await price.filter({ hasText: '$(shown "$yacht_price")' }).waitFor();
  const button = await page.getByRole('button', { name: 'Request to book' }).boundingBox();
  if (!button || button.y < 0 || button.y + button.height > 844) throw new Error('the phone action is out of view');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.getByRole('heading', { name: 'Message the charter company', exact: true }).waitFor();
  if (await page.getByText('Trip total').count()) throw new Error('the trip total stays');
}" > /dev/null

step "Yacht alone" "With No skipper picked, the traveller requests the yacht; one booking is stored and the payment page asks for one card."
pw.sh run-code "async page => {
  $loaded
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL('**/payments/bank?bookingId=*');
  await page.getByRole('heading', { name: 'Payment', level: 1, exact: true }).waitFor();
}" > /dev/null
test "$(db.sh "select count(*) || '|' || count(companion_fk) $mine")" = "1|0"
db.sh "delete $mine" > /dev/null

step "No skipper" "When the search finds no free skipper the page says so, and a yacht at Kos Marina offers none of the Olympic Marina skippers."
adrift_id=$(yacht.sh create "$adrift" --departure 'Kos Marina' | jq -er .yachtId)
pw.sh run-code "async page => {
  await page.route('**/api/product/yachts/*/skippers*', route => route.fulfill({ status: 503 }), { times: 1 });
  await page.goto('$(request_page 2027-06-08 2027-06-11)');
  await page.getByText('We couldn’t load the available skippers.').waitFor();
  await page.getByRole('button', { name: 'Try again' }).click();
  await page.getByRole('radio', { name: 'No skipper' }).waitFor();
  await page.route('**/api/product/yachts/*/skippers*', route => route.fulfill({ json: { content: [], page: { number: 0, size: 5, totalElements: 0, totalPages: 0 } } }));
  await page.goto('$(request_page 2027-06-08 2027-06-11)');
  await page.getByText('No skipper from Olympic Marina is free on your dates.', { exact: true }).waitFor();
  if (await page.getByRole('radio').count()) throw new Error('a skipper is offered');
  await page.unroute('**/api/product/yachts/*/skippers*');
  await page.goto('$WEB/book/yachts/$adrift_id?from=2027-06-08&to=2027-06-11&guests=4');
  await page.getByText('No skipper from Kos Marina is free on your dates.', { exact: true }).waitFor();
  if (await page.getByRole('radio').count()) throw new Error('a yacht at Kos Marina offers Olympic Marina skippers');
}" > /dev/null

step "Refused" "When the skipper's quote first gets no answer (a 503) the skipper stays chosen, Request to book waits, and the quote is fetched again and priced. A trip request with no answer (a 502), or a refusal while the skipper is still free (a 400), shows the error and keeps the chosen skipper. Then, while the page is open, the skipper's days are taken. Requesting the trip shows an error, the page stays, nothing is booked, and the choice is back on No skipper with a list that no longer offers that skipper."
pw.sh run-code "async page => {
  await page.goto('$(request_page 2027-06-08 2027-06-11)');
  const skipperQuote = url => /[/]api[/]bookings[/]overview[?].*skipper=/.test(String(url));
  await page.route(skipperQuote, route => route.fulfill({ status: 503, body: '' }), { times: 1 });
  const unanswered = page.waitForResponse(response => skipperQuote(response.url()) && response.status() === 503);
  const answered = page.waitForResponse(response => skipperQuote(response.url()) && response.status() === 200, { timeout: 30000 });
  $pick
  await unanswered;
  if (!(await option.isChecked())) throw new Error('the skipper is dropped when the quote gets no answer');
  if (await page.getByRole('button', { name: 'Request to book' }).isEnabled()) throw new Error('Request to book is enabled without the skipper quote');
  await answered;
  await page.getByText('Trip total').waitFor();
  if (!(await option.isChecked())) throw new Error('the skipper is dropped after the quote was fetched again');
  $loaded
  await page.route('**/api/bookings/trips', route => route.fulfill({ status: 502, body: '' }), { times: 1 });
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.getByText('We could not send your booking request. Please try again.').waitFor();
  if (!(await page.getByRole('radio', { name: /$skipper v\\./ }).isChecked())) throw new Error('the skipper is dropped after a request with no answer');
  await page.route('**/api/bookings/trips', route => route.fulfill({ status: 400, body: '' }), { times: 1 });
  const reloaded = page.waitForResponse(response => response.url().includes('/skippers?') && response.url().includes('page=0'));
  await page.getByRole('button', { name: 'Request to book' }).click();
  await reloaded;
  await page.getByRole('radio', { name: /$skipper v\\./, checked: true }).waitFor({ timeout: 5000 });
}" > /dev/null
db.sh "delete from skp_availability_date where availability_fk = (select id from skp_availability where product_fk = $sid)" > /dev/null
pw.sh run-code "async page => {
  $loaded
  const reloaded = page.waitForResponse(response => response.url().includes('/skippers?') && response.url().includes('page=0'));
  const refused = page.waitForResponse(response => response.url().endsWith('/api/bookings/trips'));
  await page.getByRole('button', { name: 'Request to book' }).click();
  if ((await refused).status() >= 500) throw new Error('the trip request was not refused');
  await page.getByText('We could not send your booking request. Please try again.').last().waitFor();
  if (!page.url().includes('/book/yachts/$yacht')) throw new Error('page moved to ' + page.url());
  await page.getByRole('radio', { name: 'No skipper', checked: true }).waitFor({ timeout: 5000 });
  await reloaded;
  await page.getByRole('radio').nth(5).waitFor();
  if (await page.getByRole('button', { name: 'Show more skippers' }).count()) throw new Error('more skippers than the five still free');
  if (await page.getByRole('radio', { name: /$skipper v\\./ }).count()) throw new Error('the refused skipper is still offered');
}" > /dev/null
test "$(db.sh "select count(*) $mine")" = 0
skipper.sh create "$skipper" --from 2027-06-05 --to 2027-06-20 --amount 151 > /dev/null

step "Request and pay" "The traveller picks the skipper, writes a message and requests the trip. The payment page asks for one card, shows the trip's total and says it covers both, and the request sent page shows both booking numbers and the total."
pw.sh run-code "async page => {
  await page.goto('$(request_page 2027-06-08 2027-06-11)');
  $pick
  $loaded
  await page.getByRole('textbox').fill('$prefix hello both');
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.getByRole('heading', { name: 'Payment', level: 1, exact: true }).waitFor();
  await page.getByText('One payment covers the yacht and the skipper. We hold it on your card now and charge it only when both accept.', { exact: true }).waitFor();
  await page.getByText('$(shown $((price + yacht_price)))', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  return page.evaluate(() => Object.fromEntries(new URL(location.href).searchParams));
}" > "$EVIDENCE/bookings.json"
pw.sh screenshot --filename="$EVIDENCE/payment.png" > /dev/null
y=$(jq -er 'if keys == ["bookingId"] then .bookingId else error("the link names more than one booking") end' "$EVIDENCE/bookings.json")
s=$(db.sh "select companion_fk from skp_booking where id = $y")
pw.sh run-code "async page => {
  $pay
  await page.getByRole('heading', { name: 'Request sent', level: 1 }).waitFor();
  await page.getByText('The charter company and the skipper will reply within 24 hours. We’ll email you as soon as both have accepted.', { exact: true }).waitFor();
  await page.getByText('#$y, #$s', { exact: true }).waitFor();
  await page.getByText('$(shown $((price + yacht_price)))', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/sent.png" > /dev/null
test "$(db.sh "select count(distinct braintree_id) from skp_booking where id in ($y, $s)")" = 1
test "$(db.sh "select count(*) from skp_booking where id in ($y, $s) and braintree_id is not null and payment_status = 'PAYMENT_PENDING' and companion_fk in ($y, $s)")" = 2
test "$(db.sh "select distinct message from skp_booking where id in ($y, $s)")" = "$prefix hello both"

step "View the trip" "The yacht's trip page names the skipper's booking as pending, says that the two end together, and links it; that page links the yacht's."
pw.sh run-code "async page => {
  $loaded
  await page.getByRole('link', { name: 'View your trip' }).click();
  await page.getByRole('heading', { name: 'Booking #$y', level: 1 }).waitFor();
  await page.getByRole('heading', { name: 'Also on this trip' }).waitFor();
  await page.getByText(/^The trip is one payment, charged only when both the charter company and the skipper accept/).waitFor();
}" > /dev/null
pw.sh screenshot --full-page --filename="$EVIDENCE/trip.png" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('link', { name: /^Skipper: / }).click();
  await page.getByRole('heading', { name: 'Booking #$s', level: 1 }).waitFor();
  const href = await page.getByRole('link', { name: 'Yacht: $yacht_name' }).getAttribute('href');
  if (href !== '/trips/$y') throw new Error('the yacht links ' + href);
}" > /dev/null

step "The skipper's view" "The skipper opens their side of the trip; it names the yacht, without a link."
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" "/business/bookings/$s"
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.getByText('Yacht: $yacht_name', { exact: true }).waitFor();
  if (await page.getByRole('link', { name: 'Yacht: $yacht_name' }).count()) throw new Error('the skipper gets a link to the customer’s trip');
}" > /dev/null

step "The admin accepts" "The admin finds the yacht's request, which names the skipper's booking. Reject says that the skipper's is canceled too, and Approve that the customer is charged once both are approved. After it nothing is charged, and Approve of the skipper's booking says that the customer is charged now."
VERIFY_SESSION=$VERIFY_FEATURE-admin signin.sh "$admin" /admin/bookings
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  $lib
  await search(page, '$yacht_name');
  const row = rowById(page, $y);
  await row.getByText('Trip with booking #$s: Pending approval', { exact: true }).waitFor();
  await row.getByRole('button', { name: 'Reject', exact: true }).click();
  await page.getByRole('dialog').getByText(/Booking #$s of the same trip is canceled too\.\$/).waitFor();
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await row.getByRole('button', { name: 'Approve', exact: true }).click();
  await page.getByRole('dialog').getByText('Approve booking #$y? It is one trip with booking #$s: the customer is not charged until that is approved too.').waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/admin.png" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  $lib
  await confirmDialog(page, 'Confirm');
  await rowById(page, $y).waitFor({ state: 'detached' });
  await search(page, '$skipper');
  await rowById(page, $s).getByRole('button', { name: 'Approve', exact: true }).click();
  await page.getByRole('dialog').getByText('Approve booking #$s? Booking #$y of the same trip is already approved, so the customer is now charged for the trip. If there is no card to charge, they get 24 hours to pay.').waitFor();
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel', exact: true }).click();
}" > /dev/null
test "$(db.sh "select book_status || '|' || payment_status from skp_booking where id = $y")" = "APPROVED|PAYMENT_PENDING"

step "Cancel the trip" "The yacht is approved and the skipper has not answered, so the trip page offers no Pay now. Cancel booking asks to cancel the whole trip, and both bookings are canceled."
pw.sh run-code "async page => {
  await page.goto('$WEB/trips/$y');
  const cancel = page.getByRole('button', { name: 'Cancel booking', exact: true });
  await cancel.waitFor();
  $loaded
  if (await page.getByRole('link', { name: 'Pay now' }).count()) throw new Error('a side that waits for the other one offers Pay now');
  await cancel.click();
  await page.getByRole('dialog').getByText('Cancel the whole trip, both the yacht and the skipper? Your card will not be charged.').waitFor();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
  await cancel.waitFor({ state: 'detached' });
}" > /dev/null
test "$(db.sh "select string_agg(book_status, ' ') from skp_booking where id in ($y, $s)")" = "CANCELED CANCELED"

step "Card refused" "Both sides accept a trip whose card cannot be charged. The yacht's trip page says until when to pay and what the one payment comes to, the skipper's page and the admin's list say that the customer still has to pay. Paying from the skipper's side pays for both."
trip=$(api.sh --as "$client" POST /api/bookings/trips "{\"yacht\": $yacht, \"skipper\": $sid, \"from\": \"2027-06-12\", \"to\": \"2027-06-14\", \"guests\": 4, \"quote\": \"$(yacht.sh quote "$client" "$yacht" 2027-06-12 2027-06-14 4 "$sid")\"}")
y=$(jq -er .yachtBookingId <<< "$trip")
s=$(jq -er .skipperBookingId <<< "$trip")
api.sh --as "$client" POST "/api/payments/braintree/checkout?bookingId=$y&nonce=stub-tx-stubnosettle-$prefix" > /dev/null
api.sh --as "$admin" PUT "/api/bookings/$y/approve" > /dev/null
api.sh --as "$owner" PUT "/api/bookings/$s/approve" > /dev/null
trip_sum=$(shown "$(db.sh "select sum(total) from skp_booking where id in ($y, $s)")")
pw.sh run-code "async page => {
  await page.goto('$WEB/trips/$y');
  await page.getByText(/^The yacht and the skipper are both accepted, but the trip is not paid yet\. Pay by .+, \d\d:\d\d, or the whole trip is canceled\.\$/).waitFor();
  await page.getByText('One payment covers the yacht and the skipper: $trip_sum', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Pay now' }).waitFor();
}" > /dev/null
pw.sh screenshot --full-page --filename="$EVIDENCE/card-refused.png" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.goto('$WEB/business/bookings/$s');
  await page.getByText(/^The customer has not paid yet\. If they do not pay by .+, this booking is canceled\.\$/).waitFor();
  if (await page.getByText('$trip_sum').count()) throw new Error('the skipper sees what the whole trip costs');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh screenshot --full-page --filename="$EVIDENCE/card-refused-skipper.png" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  $lib
  await page.goto('$WEB/admin/bookings');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await search(page, '$yacht_name');
  await rowById(page, $y).getByText(/^Customer must pay by /).waitFor();
}" > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/trips/$s');
  await page.getByRole('link', { name: 'Pay now' }).click();
  await page.waitForURL('**/payments/bank?bookingId=$s');
  await page.getByText('One payment covers the yacht and the skipper. Both have accepted, so your card is charged now.', { exact: true }).waitFor();
  $pay
  await page.getByRole('heading', { name: 'Booking confirmed', level: 1 }).waitFor();
  await page.getByText('$trip_sum', { exact: true }).waitFor();
  for (const id of [$y, $s]) {
    await page.goto('$WEB/trips/' + id);
    await page.getByText('Payment confirmed', { exact: true }).waitFor();
    if (await page.getByRole('link', { name: 'Pay now' }).count()) throw new Error('a paid side offers Pay now');
    if (await page.getByText(/is not paid yet/).count()) throw new Error('a paid side still asks for a payment');
  }
}" > /dev/null

step "Price changes" "The traveller picks the skipper for 15-17 June. The skipper raises those days by 20 €: Request to book is refused, nothing is booked, and the page shows the trip total going up by the new price, with the skipper's new price in their row. Requesting again books the trip at it. On 18-20 June the yacht's owner raises its nights while the page is open; when the browser comes back online the page refreshes the quote and shows the new total before they request, and the request books it."
days_of() { db.sh "update skp_availability_date set amount = amount + 2000 where date between '$2' and '$3' and availability_fk = (select id from skp_availability where product_fk = $1)" > /dev/null; }
trip_total() { echo $(( $(api.sh --as "$client" GET "/api/bookings/overview?product=$yacht&from=$1&to=$2&guests=4&skipper=$sid" | jq -e '.offer.total + .skipperOffer.total') )); }
before=$(trip_total 2027-06-15 2027-06-17)
pw.sh run-code "async page => {
  await page.goto('$(request_page 2027-06-15 2027-06-17)');
  $pick
  $loaded
  const total = (await page.locator('p', { hasText: 'Trip total' }).innerText()).replace(/,/g, '');
  if (!total.includes('$(eur "$before")')) throw new Error('the trip total says ' + total);
}" > /dev/null
days_of "$sid" 2027-06-15 2027-06-16
after=$(trip_total 2027-06-15 2027-06-17)
test "$after" -gt "$before"
skipper_now=$(api.sh --as "$client" GET "/api/bookings/overview?product=$yacht&from=2027-06-15&to=2027-06-17&guests=4&skipper=$sid" | jq -e '.skipperOffer.total')
pw.sh run-code "async page => {
  const refused = page.waitForResponse(response => response.url().endsWith('/api/bookings/trips'));
  await page.getByRole('button', { name: 'Request to book' }).click();
  if ((await refused).status() !== 409) throw new Error('the changed trip was not refused with 409');
  await page.getByRole('status').filter({ hasText: 'The price changed from $(shown "$before") to $(shown "$after").' }).waitFor();
  const total = (await page.locator('p', { hasText: 'Trip total' }).innerText()).replace(/,/g, '');
  if (!total.includes('$(eur "$after")')) throw new Error('the trip total says ' + total);
  await page.locator('label', { has: page.getByRole('radio', { name: /$skipper v\\./ }) }).filter({ hasText: '$(shown "$skipper_now")' }).waitFor();
}" > /dev/null
pw.sh screenshot --full-page --filename="$EVIDENCE/price-changed.png" > /dev/null
test "$(db.sh "select count(*) $mine and date_from = '2027-06-15'")" = 0
pw.sh run-code "async page => {
  $loaded
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.getByRole('heading', { name: 'Payment', level: 1, exact: true }).waitFor();
}" > /dev/null
test "$(db.sh "select sum(total) $mine and date_from = '2027-06-15'")" = "$after"
before=$(trip_total 2027-06-18 2027-06-20)
pw.sh run-code "async page => {
  await page.goto('$(request_page 2027-06-18 2027-06-20)');
  $pick
  $loaded
  await page.locator('p', { hasText: 'Trip total' }).filter({ hasText: '$(eur "$before")' }).waitFor();
}" > /dev/null
days_of "$yacht" 2027-06-18 2027-06-19
after=$(trip_total 2027-06-18 2027-06-20)
pw.sh run-code "async page => {
  const notice = page.getByRole('status').filter({ hasText: 'The price changed from $(shown "$before") to $(shown "$after").' });
  for (let tries = 0; !(await notice.count()) && tries < 10; tries++) {
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await notice.waitFor({ timeout: 1000 }).catch(() => {});
  }
  await notice.waitFor();
  $loaded
}" > /dev/null
pw.sh screenshot --full-page --filename="$EVIDENCE/price-notice.png" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.getByRole('heading', { name: 'Payment', level: 1, exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --full-page --filename="$EVIDENCE/price-refreshed.png" > /dev/null
test "$(db.sh "select sum(total) $mine and date_from = '2027-06-18'")" = "$after"

step "Skip payment" "With the platform skipping payment, requesting a trip opens the request sent page at once."
trips-settings.sh skip-payment true
pw.sh run-code "async page => {
  await page.goto('$(request_page 2027-06-05 2027-06-07)');
  $pick
  $loaded
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL('**/book/success?bookingId=*');
  await page.getByRole('heading', { name: 'Request sent', level: 1 }).waitFor();
}" > /dev/null
