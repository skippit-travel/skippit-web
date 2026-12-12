# A traveller pays a booking on the payment page and sees the request sent page.
# touches: src/pages/book/success.tsx src/pages/payments/bank.tsx
# covers: /payments/bank, /book/success
# expects: the payment page shows the Payment title, a disabled Pay now button until the card form is ready and the secure payment note (bank.tsx: BankPage) -> Open payment page
# expects: when the client token cannot be loaded the page says payments are unavailable and offers no Pay now (bank.tsx: BankPage) -> Payments unavailable
# expects: Pay now posts only the booking id and the card nonce; a booking that waits for the host's approval is only authorised, stays unpaid, and the request sent page opens (bank.tsx: onBuy) -> Pay now
# expects: a booking of a listing that skips approval is paid at once, and the page that opens says the booking is confirmed and keeps the link's query (bank.tsx: onBuy; success.tsx: PaymentSuccessPage) -> Pay without approval
# expects: Pay now is disabled while a payment is in flight, so a double click posts one checkout (bank.tsx: onBuy, BankPage) -> Double click Pay now
# expects: a card form with invalid details posts nothing, shows no failure message and enables Pay now again (bank.tsx: onBuy) -> Pay with an invalid card form
# expects: a card the backend declines shows the failure message, clears the card from the card form and stays on the page with the booking unpaid, and the next attempt hides it and succeeds (bank.tsx: onBuy, BankPage) -> Payment fails, Pay again
# expects: paying a booking that already has a payment (409) shows that it already has a payment or can no longer be paid, not a card failure (bank.tsx: onBuy, paymentFailure) -> Pay a paid booking
# expects: a checkout whose reply never arrives says the payment could not be confirmed and to check the trips (bank.tsx: onBuy, paymentFailure) -> Payment unconfirmed
# expects: a checkout that Nausys refuses (424) says that the yacht could not be held and the card was not charged (bank.tsx: onBuy, paymentFailure) -> Yacht not held
# expects: paying another traveller's booking (404) shows that it already has a payment or can no longer be paid (bank.tsx: onBuy, paymentFailure) -> Pay another traveller's booking
# expects: the request sent page shows the title, the explanation, the booking number and the amount (success.tsx: PaymentSuccessPage) -> Open request sent
# expects: View your trip opens the booking's details (success.tsx: PaymentSuccessPage) -> View your trip
# expects: the request sent page without a booking id, or for a booking that is not the traveller's, shows Not Found (success.tsx: PaymentSuccessPage) -> Request sent without a booking

marina=$(place.sh ref 'Olympic Marina')
prefix=verify-trips-pay-bank-$((EPOCHSECONDS % 100000))
client=$prefix-client@example.com
other=$prefix-other@example.com

cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }
eur() { awk -v c="$1" 'BEGIN { printf "€%.2f", c / 100 }'; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'
frames='await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));'
fake_card() {
  echo "await page.getByRole('button', { name: 'Pay now' }).evaluate(el => { const key = Object.keys(el).find(k => k.startsWith('__reactFiber')); let fiber = el[key]; while (fiber.return) fiber = fiber.return; const todo = [fiber]; while (todo.length) { const node = todo.pop(); if (node.memoizedProps && typeof node.memoizedProps.onInstance === 'function') { node.memoizedProps.onInstance({ requestPaymentMethod: async () => $1, clearSelectedPaymentMethod: () => { window.verifyClearedPaymentMethods = (window.verifyClearedPaymentMethods || 0) + 1; } }); return; } if (node.sibling) todo.push(node.sibling); if (node.child) todo.push(node.child); } throw new Error('no Drop-in element found'); });"
}
valid_card='({ nonce: "verify-fake-nonce" })'
declined_card='({ nonce: "stub-declined-nonce" })'
invalid_card='Promise.reject(new Error("invalid card"))'
book() {
  api.sh --as "$client" POST /api/bookings "$(jq -nc --argjson p "$sid" --arg f "$(date -d "$from + $1 days" +%F)" --arg t "$(date -d "$from + $(($1 + 1)) days" +%F)" --arg d "$marina" '{product: $p, from: $f, to: $t, guests: 2, departure: $d}')" | jq -er .bookingId
}

step "Open payment page" "The traveller opens /payments/bank for a booking; the Payment title and secure note show and Pay now is disabled because the card form never becomes ready."
trips-settings.sh seasons
account.sh create "$client" user Verify Traveller > /dev/null
account.sh create "$other" user Verify Other > /dev/null
skipper=$(skipper.sh create "$prefix")
sid=$(jq -r .skipperId <<< "$skipper")
from=$(jq -r .from <<< "$skipper")
paid=$(book 0)
refused=$(book 4)
double=$(book 6)
foreign=$(book 8)
signin.sh "$client" "/payments/bank?bookingId=$paid"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Payment', level: 1 }).waitFor();
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  await page.getByText('Payments are processed securely by Braintree.', { exact: true }).waitFor();
  if (!await page.getByRole('button', { name: 'Pay now' }).isDisabled()) throw new Error('Pay now is enabled before the card form is ready');
  if (await page.getByText('Payments are unavailable right now. Please try again later.').count()) throw new Error('payments show as unavailable');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/payment-page.png" > /dev/null

step "Payments unavailable" "Make the client token request fail and open the payment page; it says payments are unavailable and offers no Pay now."
pw.sh run-code "async page => {
  await page.route('**/api/payments/braintree/client_token', route => route.fulfill({ status: 500, contentType: 'application/json', body: '{}' }));
  await page.goto('$WEB/payments/bank?bookingId=$paid');
  await page.getByText('Payments are unavailable right now. Please try again later.', { exact: true }).waitFor();
  if (await page.getByRole('button', { name: 'Pay now' }).count()) throw new Error('Pay now shows without a client token');
  await page.unroute('**/api/payments/braintree/client_token');
}" > /dev/null

step "Pay now" "Open the payment page of a booking that waits for approval, let the card form return a nonce and choose Pay now; the checkout request carries only the booking and the nonce, the booking stays unpaid with its transaction stored, and the request sent page opens."
pw.sh run-code "async page => {
  await page.goto('$WEB/payments/bank?bookingId=$paid');
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  $(fake_card "$valid_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  const posted = page.waitForRequest(r => r.url().includes('/braintree/checkout'));
  await page.getByRole('button', { name: 'Pay now' }).click();
  const query = await page.evaluate(u => Object.fromEntries(new URL(u).searchParams), (await posted).url());
  await page.waitForURL('**/book/success?bookingId=$paid');
  return query;
}" | tee "$EVIDENCE/checkout-paid.json" | jq -e --arg b "$paid" '. == {bookingId: $b, nonce: "verify-fake-nonce"}' > /dev/null
test -n "$(db.sh "select braintree_id from skp_booking where id = $paid")"
api.sh --as "$client" GET "/api/bookings/$paid" | tee "$EVIDENCE/booking-paid.json" | jq -e '.paymentStatus == "PAYMENT_PENDING"' > /dev/null

step "Pay without approval" "Let the host turn approval off, book again, open the payment page with requireApproval=false and pay; the booking is paid at once, and the page that opens says it is confirmed and keeps the link's query."
api.sh --as "$(jq -r .ownerEmail <<< "$skipper")" POST "/api/business/listings/skippers/$sid/availability" '{"requireApproval":false}' | jq -e '.requireApproval == false' > /dev/null
direct=$(book 2)
pw.sh run-code "async page => {
  await page.goto('$WEB/payments/bank?bookingId=$direct&requireApproval=false');
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  $(fake_card "$valid_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  await page.getByRole('button', { name: 'Pay now' }).click();
  await page.waitForURL('**/book/success?bookingId=$direct&requireApproval=false');
  await page.getByRole('heading', { name: 'Booking confirmed', level: 1 }).waitFor();
  await page.getByText('Your dates are booked. You’ll find the details in your trips.', { exact: true }).waitFor();
}" > /dev/null
wait_for 15 bash -c 'api.sh --as "$0" GET "/api/bookings/$1" | jq -e ".paymentStatus == \"PAYMENT_CONFIRMED\""' "$client" "$direct"

step "Double click Pay now" "Double-click Pay now while the checkout is held unanswered; Pay now is disabled until it answers, one checkout is sent and the request sent page opens."
pw.sh run-code "async page => {
  let checkouts = 0;
  let release;
  const held = new Promise(done => { release = done; });
  await page.route('**/api/payments/braintree/checkout*', async route => {
    checkouts++;
    await held;
    await route.continue();
  });
  await page.goto('$WEB/payments/bank?bookingId=$double');
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  $(fake_card "$valid_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  await page.getByRole('button', { name: 'Pay now' }).dblclick();
  const disabledInFlight = await page.getByRole('button', { name: 'Pay now' }).isDisabled();
  release();
  await page.waitForURL('**/book/success?bookingId=$double');
  await page.unroute('**/api/payments/braintree/checkout*');
  return { checkouts, disabledInFlight };
}" | tee "$EVIDENCE/double-click.json" | jq -e '.checkouts == 1 and .disabledInFlight' > /dev/null
test -n "$(db.sh "select braintree_id from skp_booking where id = $double")"

step "Pay with an invalid card form" "Let the card form refuse to give a nonce and choose Pay now; no checkout request is sent, no failure message shows, the page stays and Pay now is enabled again."
pw.sh run-code "async page => {
  await page.goto('$WEB/payments/bank?bookingId=$refused');
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  $(fake_card "$invalid_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  let checkouts = 0;
  page.on('request', r => { if (r.url().includes('/braintree/checkout')) checkouts++; });
  await page.getByRole('button', { name: 'Pay now' }).click();
  $frames
  if (checkouts) throw new Error('an invalid card form sent ' + checkouts + ' checkouts');
  if (await page.getByText('The payment didn’t go through. Check your card details and try again.').count()) throw new Error('an invalid card form shows the failure message');
  if (!page.url().includes('/payments/bank')) throw new Error('page moved to ' + page.url());
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
}" > /dev/null

step "Payment fails" "Pay with a card the Braintree stub declines; the backend refuses it, the failure message shows and the page stays on the payment page."
pw.sh run-code "async page => {
  await page.goto('$WEB/payments/bank?bookingId=$refused');
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  $(fake_card "$declined_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  await page.getByRole('button', { name: 'Pay now' }).click();
  await page.getByText('The payment didn’t go through. Check your card details and try again.', { exact: true }).waitFor();
  if (!page.url().includes('/payments/bank?bookingId=$refused')) throw new Error('page moved to ' + page.url());
  if (await page.evaluate(() => window.verifyClearedPaymentMethods) !== 1) throw new Error('the declined card was not cleared from the card form');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/payment-failed.png" > /dev/null
api.sh --as "$client" GET "/api/bookings/$refused" | jq -e '.paymentStatus == "PAYMENT_PENDING"' > /dev/null

step "Pay again" "Pay again with a card the stub accepts; the failure message goes and the request sent page opens."
pw.sh run-code "async page => {
  $(fake_card "$valid_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  await page.getByRole('button', { name: 'Pay now' }).click();
  await page.getByText('The payment didn’t go through. Check your card details and try again.').waitFor({ state: 'detached' });
  await page.waitForURL('**/book/success?bookingId=$refused');
}" > /dev/null
test -n "$(db.sh "select braintree_id from skp_booking where id = $refused")"

step "Pay a paid booking" "Open the payment page of the booking authorized earlier and pay again; the backend refuses it and the page says the booking is already paid or no longer payable."
pw.sh run-code "async page => {
  await page.goto('$WEB/payments/bank?bookingId=$paid');
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  $(fake_card "$valid_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  await page.getByRole('button', { name: 'Pay now' }).click();
  await page.getByText('This booking already has a payment or can no longer be paid. Check it in your trips.', { exact: true }).waitFor();
  if (await page.getByText('The payment didn’t go through. Check your card details and try again.').count()) throw new Error('a paid booking shows the card failure message');
  if (!page.url().includes('/payments/bank?bookingId=$paid')) throw new Error('page moved to ' + page.url());
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/payment-not-payable.png" > /dev/null
api.sh --as "$client" GET "/api/bookings/$paid" | jq -e '.paymentStatus == "PAYMENT_PENDING"' > /dev/null

step "Payment unconfirmed" "Drop the checkout request and pay; the page says the payment could not be confirmed and to check the trips, not that the card failed."
pw.sh run-code "async page => {
  await page.route('**/api/payments/braintree/checkout*', route => route.abort('failed'));
  await page.goto('$WEB/payments/bank?bookingId=$paid');
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  $(fake_card "$valid_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  await page.getByRole('button', { name: 'Pay now' }).click();
  await page.getByText('We couldn’t confirm the payment. Check your trips before you try again.', { exact: true }).waitFor();
  if (await page.getByText('The payment didn’t go through. Check your card details and try again.').count()) throw new Error('a lost reply shows the card failure message');
  await page.unroute('**/api/payments/braintree/checkout*');
}" > /dev/null

step "Yacht not held" "Let the checkout answer that Nausys does not hold the yacht and pay; the page says that the yacht could not be held and the card was not charged."
pw.sh run-code "async page => {
  await page.route('**/api/payments/braintree/checkout*', route => route.fulfill({ status: 424, json: {} }));
  await page.goto('$WEB/payments/bank?bookingId=$paid');
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  $(fake_card "$valid_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  await page.getByRole('button', { name: 'Pay now' }).click();
  await page.getByText('The charter company couldn’t hold the yacht for your dates, so your card wasn’t charged. Please try again later.', { exact: true }).waitFor();
  await page.unroute('**/api/payments/braintree/checkout*');
}" > /dev/null

step "Open request sent" "Open the request sent page of a booking; the title, explanation, booking number and amount show."
total=$(api.sh --as "$client" GET "/api/bookings/$paid" | jq .offer.total)
pw.sh run-code "async page => {
  await page.goto('$WEB/book/success?bookingId=$paid');
  await page.getByRole('heading', { name: 'Request sent', level: 1 }).waitFor();
  await page.getByText('The host will reply within 24 hours. We’ll email you as soon as they do.', { exact: true }).waitFor();
  const fact = async label => (await page.locator('dt', { hasText: label }).locator('xpath=following-sibling::dd').first().textContent()).trim();
  if (await fact('Booking') !== '#$paid') throw new Error('booking ' + await fact('Booking'));
  if (await fact('Amount') !== '$(eur "$total")') throw new Error('amount ' + await fact('Amount'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/request-sent.png" > /dev/null

step "View your trip" "Choose View your trip; the booking's details open."
pw.sh run-code "async page => {
  $loaded
  await page.getByRole('link', { name: 'View your trip' }).click();
  await page.waitForURL('**/trips/$paid');
  await page.getByRole('heading', { name: 'Booking #$paid', level: 1 }).waitFor();
}" > /dev/null

step "Request sent without a booking" "Open the request sent page with no booking id, and with a booking of another traveller; both show Not Found."
pw.sh run-code "async page => {
  await page.goto('$WEB/book/success');
  await page.getByAltText('Not Found').waitFor();
  if (await page.getByRole('heading', { name: 'Request sent' }).count()) throw new Error('request sent shows without a booking id');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-other signin.sh "$other" /trips
VERIFY_SESSION=$VERIFY_FEATURE-other pw.sh run-code "async page => {
  await page.goto('$WEB/book/success?bookingId=$paid');
  await page.getByAltText('Not Found').waitFor();
  if (await page.getByRole('heading', { name: 'Request sent' }).count()) throw new Error('another traveller sees the request sent page');
}" > /dev/null

step "Pay another traveller's booking" "The other traveller opens the payment page of the client's unpaid booking and pays; the backend answers 404 and the page says the booking already has a payment or can no longer be paid."
VERIFY_SESSION=$VERIFY_FEATURE-other pw.sh run-code "async page => {
  await page.goto('$WEB/payments/bank?bookingId=$foreign');
  await page.getByRole('button', { name: 'Pay now' }).waitFor();
  $(fake_card "$valid_card")
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Pay now' && !b.disabled));
  $loaded
  const answered = page.waitForResponse(r => r.url().includes('/braintree/checkout'));
  await page.getByRole('button', { name: 'Pay now' }).click();
  const status = (await answered).status();
  if (status !== 404) throw new Error('checkout of another traveller\'s booking answered ' + status);
  await page.getByText('This booking already has a payment or can no longer be paid. Check it in your trips.', { exact: true }).waitFor();
}" > /dev/null
api.sh --as "$client" GET "/api/bookings/$foreign" | jq -e '.paymentStatus == "PAYMENT_PENDING"' > /dev/null
