# A traveller books an imported Nausys charter yacht: the checkout shows the price breakdown and the times, a changed price or terms is shown before the traveller books again, and the booking waits for payment.
# touches: src/components/public/book/book-request.tsx src/components/public/book/offer-breakdown.tsx src/pages/book/success.tsx src/pages/book/yachts/[id].tsx src/hooks/book/use-book-params.ts
# covers: /book/yachts/[id], /book/success
# shares: nausys: the Nausys stub's price and discount, and the days of Stub Breeze
# expects: the checkout of a supplier yacht lists the trip price, the pay-now extras, the Skippit fees, the VAT and the total, then what is included (offer-breakdown.tsx: OfferBreakdown) -> Open charter checkout
# expects: the checkout shows the check-in and check-out day with the time of the yacht's base (book-request.tsx: BookRequest, formatDay) -> Open charter checkout
# expects: the Paid at the marina block lists the extras paid at the base and the refundable security deposit (offer-breakdown.tsx: OfferBreakdown) -> Open charter checkout
# expects: a supplier discount shows as its own negative row after the list price (offer-breakdown.tsx: OfferBreakdown) -> Discounted price
# expects: when the server answers 409 quote.changed and the total is the same, the page says the terms of the trip were updated; a 409 quote.expired shows only the toast (book-request.tsx: onFailed, BookRequest) -> Updated terms
# expects: when the server answers 409 because the price changed, the page shows the old and the new total, fetches a fresh quote and stores no booking, and other dates show no change (book-request.tsx: onFailed, BookRequest) -> Changed price
# expects: booking again on the new price stores a pending booking with the new boat price and opens the payment page (book-request.tsx: onBook) -> Book again
# expects: the success page of an approved charter the company is still confirming says the payment is received and the company is confirming, and one the company could not confirm says it is not confirmed (success.tsx: PaymentSuccessPage) -> Success states

prefix=verify-tcc-$((EPOCHSECONDS % 100000))
client=$prefix@example.com
admin=verify-fixture-admin@example.com
mine="select b.id from skp_booking b join skp_user u on u.id = b.user_fk where u.email = '$client'"
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'
fact='const fact = async label => (await page.locator("dt").filter({ hasText: new RegExp("^" + label + "$") }).locator("xpath=following-sibling::dd").first().textContent()).trim();'
money() { python3 -I -c 'import sys; print(f"€{int(sys.argv[1]) / 100:,.2f}")' "$1"; }
day() { LC_ALL=C date -d "$1" '+%a, %-d %b %Y'; }
overview() { api.sh --as "$client" GET "/api/bookings/overview?product=$breeze&from=2027-06-05&to=2027-06-12&guests=4"; }

cleanup() {
  nausys-stub.sh post reset > /dev/null || true
  db.sh "delete from skp_supplier_operation where booking_fk in ($mine); delete from skp_nausys_reservation where booking_id in ($mine); delete from skp_booking where id in ($mine)" > /dev/null || true
}

step "Open charter checkout" "Open the checkout of Stub Breeze for 5-12 June 2027; it lists the 7 days' list price, the Transit log paid now, the Skippit fees, the VAT and the total of the overview, Included: Skipper insurance, check-in Sat, 5 Jun 2027, 17:00 and check-out Sat, 12 Jun 2027, 09:00, and under Paid at the marina the Final cleaning and the Refundable security deposit."
nausys-stub.sh post reset > /dev/null
account.sh create "$client" user Verify Charterer > /dev/null
breeze=$(yacht.sh id 'Stub Breeze')
if [[ -z $breeze ]]; then
  account.sh create "$admin" admin > /dev/null
  nausys=$(api.sh --as "$admin" GET /api/admin/yacht-connections | jq -er 'first(.[] | select(.provider == "NAUSYS")) | .id')
  api.sh --as "$admin" POST "/api/admin/yacht-connections/$nausys/imports" '{"mode":"SYNC","manager":"SKIPPIT"}' > /dev/null
  breeze=$(yacht.sh id 'Stub Breeze')
fi
test -n "$breeze"
cleanup
overview > "$EVIDENCE/overview.json"
signin.sh "$client" "/book/yachts/$breeze?from=2027-06-05&to=2027-06-12&guests=4"
pw.sh run-code "async page => {
  $fact
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  $loaded
  const expected = [['7 days trip', '$(money "$(jq .quote.breakdown.listPrice "$EVIDENCE/overview.json")")'], ['Transit log', '$(money 15000)'], ['Skippit fees', '$(money "$(jq .offer.commission "$EVIDENCE/overview.json")")'], ['VAT', '$(money "$(jq .offer.vat "$EVIDENCE/overview.json")")'], ['Total', '$(money "$(jq .offer.total "$EVIDENCE/overview.json")")'], ['Final cleaning', '$(money 12000)'], ['Refundable security deposit', '$(money 200000)']];
  for (const [label, amount] of expected) if (await fact(label) !== amount) throw new Error(label + ' is ' + await fact(label) + ', not ' + amount);
  if (await fact('Check-in') !== '$(day 2027-06-05), 17:00') throw new Error('check-in ' + await fact('Check-in'));
  if (await fact('Check-out') !== '$(day 2027-06-12), 09:00') throw new Error('check-out ' + await fact('Check-out'));
  await page.getByText('Included: Skipper insurance', { exact: true }).waitFor();
  await page.getByRole('heading', { name: 'Paid at the marina' }).waitFor();
  if (await page.locator('dt').filter({ hasText: /^Discount\$/ }).count()) throw new Error('a discount shows without one');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/charter-checkout.png" > /dev/null

step "Discounted price" "With a 10% discount at Nausys, reload the checkout; a Discount row shows the discount after the list price and the total follows the new overview."
nausys-stub.sh post discount/10 > /dev/null
overview > "$EVIDENCE/discounted.json"
pw.sh run-code "async page => {
  $fact
  await page.reload();
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  $loaded
  if (await fact('Discount') !== '-$(money "$(jq .quote.breakdown.discount "$EVIDENCE/discounted.json")")') throw new Error('Discount shows ' + await fact('Discount'));
  if (await fact('Total') !== '$(money "$(jq .offer.total "$EVIDENCE/discounted.json")")') throw new Error('Total shows ' + await fact('Total'));
}" > /dev/null
nausys-stub.sh post discount/0 > /dev/null

step "Updated terms" "The server answers 409 quote.expired to the booking: only the toast says the price or availability changed. It then answers 409 quote.changed while the total stays the same: the page says the terms of this trip were updated. No booking is stored."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  $loaded
  const reasons = ['quote.expired', 'quote.changed'];
  await page.route('**/api/bookings', route => route.request().method() === 'POST'
    ? route.fulfill({ status: 409, contentType: 'application/json', headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: JSON.stringify({ message: reasons.shift() }) })
    : route.continue());
  try {
    const refreshed = () => page.waitForResponse(r => r.request().method() === 'GET' && r.url().includes('/api/bookings/overview'));
    let overview = refreshed();
    await page.getByRole('button', { name: 'Request to book' }).click();
    await page.getByRole('alert').filter({ hasText: 'The price or availability of this trip changed.' }).first().waitFor();
    await overview;
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    if (await page.getByRole('status').filter({ hasText: 'The terms of this trip were updated.' }).count()) throw new Error('an expired quote says the terms were updated');
    overview = refreshed();
    await page.getByRole('button', { name: 'Request to book' }).click();
    await overview;
    await page.getByRole('status').filter({ hasText: 'The terms of this trip were updated.' }).waitFor();
  } finally {
    await page.unroute('**/api/bookings');
  }
}" > /dev/null
test "$(db.sh "select count(*) from skp_booking where id in ($mine)")" = 0

step "Changed price" "Nausys asks 1,500 EUR for the week; choose Request to book on the page loaded with the old quote. The server answers 409, the page shows The price changed from the old total to the new one, shows the new total, and stores no booking. Moving to other dates in the page shows no price change, and the page goes back to the first dates."
before=$(jq .offer.total "$EVIDENCE/overview.json")
nausys-stub.sh post price/1500 > /dev/null
overview > "$EVIDENCE/repriced.json"
after=$(jq .offer.total "$EVIDENCE/repriced.json")
test "$after" -gt "$before"
pw.sh run-code "async page => {
  $fact
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.getByRole('status').filter({ hasText: 'The price changed from $(money "$before") to $(money "$after"). ' }).waitFor();
  if (await fact('Total') !== '$(money "$after")') throw new Error('Total shows ' + await fact('Total'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/price-changed.png" > /dev/null
pw.sh run-code "async page => {
  await page.evaluate(() => window.next.router.push('/book/yachts/$breeze?from=2027-06-19&to=2027-06-26&guests=4'));
  await page.waitForURL(url => url.search.includes('from=2027-06-19'));
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  $loaded
  if (await page.getByRole('status').filter({ hasText: 'The price changed' }).count()) throw new Error('the change of another trip is shown');
  await page.evaluate(() => window.next.router.push('/book/yachts/$breeze?from=2027-06-05&to=2027-06-12&guests=4'));
  await page.waitForURL(url => url.search.includes('from=2027-06-05'));
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  $loaded
}" > /dev/null
test "$(db.sh "select count(*) from skp_booking where id in ($mine)")" = 0

step "Book again" "Choose Request to book again; a pending booking is stored with the 1,500 EUR boat price and the next page opens (the payment page, or the success page while another feature has the platform skip payment)."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(url => /\\/(payments\\/bank|book\\/success)\\?bookingId=/.test(url.pathname + url.search));
  return page.url();
}" | tee "$EVIDENCE/booking-url.txt" > /dev/null
booking=$(sed 's/.*bookingId=//; s/".*//' "$EVIDENCE/booking-url.txt")
api.sh --as "$client" GET "/api/bookings/$booking" | tee "$EVIDENCE/booking.json" | jq -e --argjson y "$breeze" '.productType == "YACHT" and .product.id == $y and .from == "2027-06-05" and .guests == 4 and .bookStatus == "APPROVAL_PENDING" and .breakdown.boatPrice == 150000' > /dev/null

step "Success states" "With the booking approved and the charter company still confirming it (set in the database), its success page says Payment received and that the company is confirming the yacht. Once the company could not confirm it and the booking is canceled, the page says Booking not confirmed."
db.sh "update skp_booking set book_status = 'APPROVED', supplier_status = 'HOLDING' where id = $booking" > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/book/success?bookingId=$booking');
  await page.getByRole('heading', { level: 1, name: 'Payment received', exact: true }).waitFor();
  await page.getByText('The charter company is confirming the yacht.', { exact: false }).waitFor();
}" > /dev/null
db.sh "update skp_booking set book_status = 'CANCELED', supplier_status = 'FAILED' where id = $booking" > /dev/null
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('heading', { level: 1, name: 'Booking not confirmed', exact: true }).waitFor();
  await page.getByText('The charter company could not confirm this yacht', { exact: false }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/not-confirmed.png" > /dev/null
