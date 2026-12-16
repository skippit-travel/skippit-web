# A traveller reviews a skipper or yacht booking request and sends it.
# touches: src/components/public/book/book-request.tsx src/components/public/book/offer-breakdown.tsx src/hooks/book/use-book-params.ts src/pages/book/skippers/[id].tsx src/pages/book/yachts/[id].tsx
# covers: /book/yachts/[id], /book/skippers/[id]
# expects: the skipper request page loads the offer for the product, dates, guests and departure and shows the Request to book title and a back link to the skipper profile with the search (skippers/[id].tsx: BookSkipperPage; book-request.tsx: BookRequest) -> Open skipper request
# expects: the Your trip section shows the check-in, check-out, departure name and guests of the request (book-request.tsx: BookRequest, formatDay) -> Open skipper request
# expects: the message section is titled Message your skipper and starts empty (book-request.tsx: BookRequest) -> Open skipper request
# expects: the cancellation policy section lists the full, partial and no refund dates (book-request.tsx: BookRequest) -> Open skipper request
# expects: the explanation says the booking is confirmed once the host accepts and that nothing is charged until then (book-request.tsx: BookRequest) -> Open skipper request
# expects: the price card links the skipper with the dates and lists the days, fees, VAT and total of the offer (offer-breakdown.tsx: OfferBreakdown; book-request.tsx: BookRequest) -> Open skipper request
# expects: Request to book is enabled while the dates have an offer (book-request.tsx: BookRequest) -> Open skipper request
# expects: dates with no offer, or a link with no dates, show no trip details and no price, and Request to book stays disabled (book-request.tsx: BookRequest; skippers/[id].tsx: BookSkipperPage) -> Open unavailable dates
# expects: the owner of the listing cannot request it: Request to book is disabled (book-request.tsx: BookRequest) -> Owner opens own listing
# expects: Request to book without guests in the link sends nothing (book-request.tsx: onBook) -> Request without guests
# expects: Request to book stores a pending skipper booking with the dates, guests and departure (book-request.tsx: onBook) -> Request skipper
# expects: the typed message becomes the first message of the booking's conversation (book-request.tsx: onBook) -> Request skipper
# expects: a request emails the traveller and the skipper (book-request.tsx: onBook) -> Request skipper
# expects: after the request the traveller goes to the payment page with the booking id (book-request.tsx: onBook) -> Request skipper
# expects: when the platform skips payment the traveller goes to the request sent page instead (book-request.tsx: onBook) -> Request without payment
# expects: the yacht request page shows the yacht's trip details with the yacht's home marina as departure, titles the message Message the charter company and prices the offer (yachts/[id].tsx: BookYachtPage; book-request.tsx: BookRequest; offer-breakdown.tsx: OfferBreakdown) -> Open yacht request
# expects: Request to book sends the overview's price quote, stores a pending yacht booking and goes to the payment page (book-request.tsx: onBook) -> Request yacht
# expects: when the server answers that the quote expired or changed, the page says so, stays, and fetches a fresh quote that the next Request to book uses (book-request.tsx: onFailed; yachts/[id].tsx: BookYachtPage) -> Request yacht
# expects: the skipper profile passes the dates, guests and departure on to the request page, and the yacht page passes the dates, guests and its departure (use-book-params.ts: useBookParams; yachts/[id].tsx: onBook) -> Continue from profile
# expects: a profile link without guests leaves the guests field empty (use-book-params.ts: useBookParams) -> Continue from profile
# expects: a skipper request with the departure place of the app's own link is stored with that departure point (book-request.tsx: onBook) -> Request with a departure place
# expects: a request for a departure point the skipper does not cover is refused by the server, an error shows and the page stays (book-request.tsx: onBook) -> Request refused
# shares: platform-settings: the platform's skipPayment flag

marina=$(place.sh ref 'Olympic Marina')
kos=$(place.sh ref 'Kos Marina')
marina_q=${marina/:/%3A}
prefix=verify-trips-req-$((EPOCHSECONDS % 100000))
client=$prefix-client@example.com
yacht_name=$prefix-yacht

cleanup() {
  trips-settings.sh skip-payment false > /dev/null || true
  skipper.sh delete "$prefix" > /dev/null || true
  yacht.sh delete "$yacht_name" > /dev/null 2>&1 || true
}
eur() { awk -v c="$1" 'BEGIN { printf "€%.2f", c / 100 }'; }
day() { LC_ALL=C date -d "$1" '+%a, %-d %b %Y'; }
refund() { LC_ALL=C date -d "$1" '+%-d %B'; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'
fact='const fact = async label => (await page.locator("dt", { hasText: label }).locator("xpath=following-sibling::dd").first().textContent()).trim();'
frames='await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));'
count_mail() { mail.sh count "$1"; }

step "Open skipper request" "The traveller opens a skipper's request page with dates, guests and the departure code; the trip, message, cancellation and price sections show the offer."
trips-settings.sh seasons
trips-settings.sh skip-payment false
account.sh create "$client" user Verify Traveller > /dev/null
skipper=$(skipper.sh create "$prefix")
sid=$(jq -r .skipperId <<< "$skipper")
owner=$(jq -r .ownerEmail <<< "$skipper")
from=$(jq -r .from <<< "$skipper")
a=$(date -d "$from + 10 days" +%F)
b=$(date -d "$from + 13 days" +%F)
overview=$(api.sh --as "$client" GET "/api/bookings/overview?product=$sid&from=$a&to=$b&guests=2&departure=$marina")
full=$(refund "$(jq -r .cancellation.fullRefundDate <<< "$overview")")
partial=$(refund "$(jq -r .cancellation.partialRefundDate <<< "$overview")")
signin.sh "$client" "/book/skippers/$sid?from=$a&to=$b&guests=2&departure=$marina"
pw.sh run-code "async page => {
  $fact
  await page.getByRole('heading', { name: 'Your trip' }).waitFor();
  await page.getByRole('heading', { name: 'Request to book', level: 1 }).waitFor();
  const back = await page.getByRole('link', { name: 'Back', exact: true }).getAttribute('href');
  if (back !== '/profiles/$sid?from=$a&to=$b&guests=2&departure=$marina_q') throw new Error('Back links ' + back);
  if (await fact('Check-in') !== '$(day "$a")') throw new Error('check-in ' + await fact('Check-in'));
  if (await fact('Check-out') !== '$(day "$b")') throw new Error('check-out ' + await fact('Check-out'));
  if (await fact('Departure') !== 'Olympic Marina, Lavrio') throw new Error('departure ' + await fact('Departure'));
  if (await fact('Guests') !== '2') throw new Error('guests ' + await fact('Guests'));
  await page.getByRole('heading', { name: 'Message your skipper' }).waitFor();
  if (await page.getByRole('textbox').inputValue() !== '') throw new Error('the message starts filled');
  await page.getByRole('heading', { name: 'Cancellation policy' }).waitFor();
  await page.getByText('Full refund until $full', { exact: true }).waitFor();
  await page.getByText('50% refund until $partial', { exact: true }).waitFor();
  await page.getByText('No refund after $partial', { exact: true }).waitFor();
  await page.getByText('Your booking is confirmed once the host accepts your request, within 24 hours.', { exact: true }).waitFor();
  await page.getByText('You won’t be charged until then.', { exact: true }).waitFor();
  const product = page.getByRole('link', { name: /Skipper · New member/ });
  if (await product.getAttribute('href') !== '/profiles/$sid?from=$a&to=$b') throw new Error('product links ' + await product.getAttribute('href'));
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  for (const [label, amount] of [['3 days trip', '$(eur "$(jq .offer.amount <<< "$overview")")'], ['Skippit fees', '$(eur "$(jq .offer.commission <<< "$overview")")'], ['VAT', '$(eur "$(jq .offer.vat <<< "$overview")")'], ['Total', '$(eur "$(jq .offer.total <<< "$overview")")']]) {
    if (await fact(label) !== amount) throw new Error(label + ' is ' + await fact(label) + ', not ' + amount);
  }
  if (!await page.getByRole('button', { name: 'Request to book' }).isEnabled()) throw new Error('Request to book is disabled');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/skipper-request.png" > /dev/null

step "Open unavailable dates" "Open the request page for dates the skipper is not bookable; no trip details or price show and Request to book is disabled, and so for a link with no dates, which asks for no offer."
soon=$(date -d '+5 days' +%F)
later=$(date -d '+8 days' +%F)
pw.sh run-code "async page => {
  const answered = page.waitForResponse(r => r.url().includes('/api/bookings/overview'));
  await page.goto('$WEB/book/skippers/$sid?from=$soon&to=$later&guests=2');
  const response = await answered;
  if (response.status() !== 404) throw new Error('overview for unavailable dates answered ' + response.status());
  await page.getByRole('heading', { name: 'Request to book', level: 1 }).waitFor();
  $frames
  if (await page.getByRole('heading', { name: 'Your trip' }).count() || await page.getByRole('heading', { name: 'Price details' }).count()) throw new Error('unavailable dates show an offer');
  if (!await page.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('Request to book is enabled');
  let overviews = 0;
  page.on('request', r => { if (r.url().includes('/api/bookings/overview')) overviews++; });
  await page.goto('$WEB/book/skippers/$sid');
  await page.getByRole('heading', { name: 'Request to book', level: 1 }).waitFor();
  $frames
  if (overviews) throw new Error('a link with no dates asked for ' + overviews + ' offers');
  if (!await page.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('Request to book is enabled without dates');
}" > /dev/null

step "Owner opens own listing" "The skipper opens the request page of their own listing; the price shows but Request to book stays disabled."
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" "/book/skippers/$sid?from=$a&to=$b&guests=2"
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Request to book' && b.disabled));
}" > /dev/null

step "Request without guests" "Open the request page without guests and see a prompt to finish the trip details with booking disabled; nothing is sent, the page stays and no booking exists."
pw.sh run-code "async page => {
  await page.goto('$WEB/book/skippers/$sid?from=$a&to=$b&departure=$marina');
  await page.getByText('Go back to choose your dates and number of guests.', { exact: true }).waitFor();
  $loaded
  let posts = 0;
  page.on('request', r => { if (r.method() === 'POST' && r.url().includes('/api/bookings')) posts++; });
  if (!await page.getByRole('button', { name: 'Request to book' }).isDisabled()) throw new Error('booking is enabled without guests');
  $frames
  if (posts) throw new Error('a request without guests posted ' + posts + ' bookings');
  if (!page.url().includes('/book/skippers/$sid')) throw new Error('page moved to ' + page.url());
}" > /dev/null
api.sh --as "$client" GET /api/user/bookings | jq -e '.page.totalElements == 0' > /dev/null

step "Request skipper" "Type a message and choose Request to book; a pending booking is stored with the dates, guests and message, both parties get an email and the payment page opens."
message="$prefix hello skipper"
client_mail=$(count_mail "$client")
owner_mail=$(count_mail "$owner")
pw.sh run-code "async page => {
  await page.goto('$WEB/book/skippers/$sid?from=$a&to=$b&guests=2&departure=$marina');
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  $loaded
  await page.getByRole('textbox').fill('$message');
  const posted = page.waitForRequest(r => r.method() === 'POST' && r.url().includes('/api/bookings'));
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().includes('/api/bookings'));
  await page.getByRole('button', { name: 'Request to book' }).click();
  const body = (await posted).postData();
  const status = (await answered).status();
  await page.waitForURL('**/payments/bank?bookingId=*');
  return { body, status, url: page.url() };
}" | tee "$EVIDENCE/request.json" | jq -e --arg a "$a" --arg b "$b" --arg m "$message" '.status == 201 and (.body | fromjson | .from == $a and .to == $b and .message == $m and .guests == "2")' > /dev/null
booking=$(jq -r '.url | split("bookingId=")[1]' "$EVIDENCE/request.json")
booking_json=$(api.sh --as "$client" GET "/api/bookings/$booking")
jq -e --arg a "$a" --argjson s "$sid" '.productType == "SKIPPER" and .product.id == $s and .from == $a and .guests == 2 and .bookStatus == "APPROVAL_PENDING" and .paymentStatus == "PAYMENT_PENDING"' <<< "$booking_json" > /dev/null
api.sh --as "$client" GET "/api/conversations/$(jq -r .conversation.id <<< "$booking_json")/messages" | jq -e --arg m "$message" '.content | map(.content) | index($m) != null' > /dev/null
wait_for 30 test "$(count_mail "$client")" -gt "$client_mail"
wait_for 30 test "$(count_mail "$owner")" -gt "$owner_mail"

step "Request without payment" "With the platform skipping payment, request another skipper trip; the request sent page opens instead of the payment page."
trips-settings.sh skip-payment true
c=$(date -d "$from + 20 days" +%F)
d=$(date -d "$from + 22 days" +%F)
pw.sh run-code "async page => {
  await page.goto('$WEB/book/skippers/$sid?from=$c&to=$d&guests=2&departure=$marina');
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  $loaded
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL('**/book/success?bookingId=*');
  await page.getByRole('heading', { name: 'Request sent', level: 1 }).waitFor();
}" > /dev/null
trips-settings.sh skip-payment false
pw.sh screenshot --filename="$EVIDENCE/request-without-payment.png" > /dev/null

step "Open yacht request" "Open a yacht's request page; it shows the trip with the yacht's home marina as departure, the yacht owner message title and the priced offer."
yid=$(yacht.sh create "$yacht_name" | jq -er .yachtId)
yacht_overview=$(api.sh --as "$client" GET "/api/bookings/overview?product=$yid&from=2027-06-08&to=2027-06-11&guests=3")
pw.sh run-code "async page => {
  $fact
  await page.goto('$WEB/book/yachts/$yid?from=2027-06-08&to=2027-06-11&guests=3');
  await page.getByRole('heading', { name: 'Your trip' }).waitFor();
  await page.getByRole('heading', { name: 'Message the charter company' }).waitFor();
  if (await fact('Check-in') !== '$(day 2027-06-08), 17:00') throw new Error('check-in ' + await fact('Check-in'));
  if (await fact('Check-out') !== '$(day 2027-06-11), 09:00') throw new Error('check-out ' + await fact('Check-out'));
  if (await fact('Guests') !== '3') throw new Error('guests ' + await fact('Guests'));
  if (await fact('Departure') !== 'Olympic Marina, Lavrio') throw new Error('yacht departure ' + await fact('Departure'));
  const back = await page.getByRole('link', { name: 'Back', exact: true }).getAttribute('href');
  if (back !== '/yachts/$yid?from=2027-06-08&to=2027-06-11&guests=3') throw new Error('Back links ' + back);
  for (const [label, amount] of [['3 days trip', '$(eur "$(jq .offer.amount <<< "$yacht_overview")")'], ['Total', '$(eur "$(jq .offer.total <<< "$yacht_overview")")']]) {
    if (await fact(label) !== amount) throw new Error(label + ' is ' + await fact(label) + ', not ' + amount);
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-request.png" > /dev/null

step "Request yacht" "The page's price quote expires before the traveller chooses Request to book: the page says the price or availability changed, stays, and fetches a new quote. Choosing Request to book again stores a pending yacht booking with the new quote and opens the payment page."
db.sh "update skp_quote set expires_at = now() - interval '1 minute' where product_fk = $yid" > /dev/null
pw.sh run-code "async page => {
  $loaded
  const refreshed = page.waitForResponse(r => r.url().includes('/api/bookings/overview') && r.ok());
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.getByRole('alert').filter({ hasText: 'The price or availability of this trip changed. Check the updated details and try again.' }).waitFor();
  await refreshed;
  if (!page.url().includes('/book/yachts/$yid')) throw new Error('the page left after a stale quote: ' + page.url());
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-quote-changed.png" > /dev/null
test "$(db.sh "select count(*) from skp_booking where product_fk = $yid")" = 0
pw.sh run-code "async page => {
  $loaded
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL('**/payments/bank?bookingId=*');
  return page.url();
}" | tee "$EVIDENCE/yacht-request.txt" > /dev/null
yacht_booking=$(sed 's/.*bookingId=//; s/".*//' "$EVIDENCE/yacht-request.txt")
api.sh --as "$client" GET "/api/bookings/$yacht_booking" | jq -e --argjson y "$yid" '.productType == "YACHT" and .product.id == $y and .from == "2027-06-08" and .guests == 3 and .bookStatus == "APPROVAL_PENDING"' > /dev/null
test "$(db.sh "select q.expires_at > now() from skp_booking b join skp_quote q on q.id = b.quote_fk where b.id = $yacht_booking")" = t

step "Continue from profile" "Open a skipper profile and a yacht page with search dates and choose Request to book; the request page opens with the same dates, guests and departure, and a profile link without guests leaves the guests field empty."
e=$(date -d "$from + 30 days" +%F)
f=$(date -d "$from + 32 days" +%F)
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$sid?from=$e&to=$f&guests=2&departure=$marina');
  await page.getByRole('spinbutton', { name: 'Guests' }).waitFor();
  $loaded
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL('**/book/skippers/$sid?from=$e&to=$f&guests=2&departure=$marina_q');
  await page.goto('$WEB/yachts/$yid?from=2027-06-14&to=2027-06-16&guests=3');
  $loaded
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL('**/book/yachts/$yid?from=2027-06-14&to=2027-06-16&guests=3&departure=$marina_q');
  await page.goto('$WEB/profiles/$sid?from=$e&to=$f');
  await page.getByRole('spinbutton', { name: 'Guests' }).waitFor();
  if (await page.getByRole('spinbutton', { name: 'Guests' }).inputValue() !== '') throw new Error('guests are filled without a guests parameter');
}" > /dev/null

step "Request with a departure place" "Request the skipper with the departure place the app's own link carries; a booking is stored and the payment page opens."
g=$(date -d "$from + 40 days" +%F)
h=$(date -d "$from + 42 days" +%F)
pw.sh run-code "async page => {
  await page.goto('$WEB/book/skippers/$sid?from=$g&to=$h&guests=2&departure=$marina');
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  $loaded
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL('**/payments/bank?bookingId=*', { timeout: 8000 });
  return page.url();
}" | tee "$EVIDENCE/departure-place-request.txt" > /dev/null
code_booking=$(sed 's/.*bookingId=//; s/".*//' "$EVIDENCE/departure-place-request.txt")
departure_id=$(jq -r .requestParams.departure.id <<< "$overview")
db.sh "select departure_fk from skp_booking where id = $code_booking" | tee "$EVIDENCE/departure-place-departure.txt" | grep -qx "$departure_id"

step "Request refused" "Send the skipper request for a marina the skipper does not cover; the server refuses the request, an error shows and the page stays."
i=$(date -d "$from + 50 days" +%F)
j=$(date -d "$from + 52 days" +%F)
pw.sh run-code "async page => {
  await page.goto('$WEB/book/skippers/$sid?from=$i&to=$j&guests=2&departure=$marina');
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  $loaded
  await page.route('**/api/bookings', route => route.continue({ postData: JSON.stringify({ ...route.request().postDataJSON(), departure: '$kos' }) }));
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().includes('/api/bookings'));
  await page.getByRole('button', { name: 'Request to book' }).click();
  const status = (await answered).status();
  if (status !== 400) throw new Error('the refused request answered ' + status);
  await page.getByRole('alert').filter({ hasText: 'We could not send your booking request. Please try again.' }).waitFor();
  if (!page.url().includes('/book/skippers/$sid')) throw new Error('page moved to ' + page.url());
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/request-refused.png" > /dev/null
