# A traveller reads their trips list, loads more, and opens a booking's details page.
# touches: src/components/bookings/list/booking-day.tsx src/components/bookings/list/booking-filters.tsx src/components/bookings/list/bookings-status.tsx src/components/bookings/list/user-bookings-list.tsx src/components/bookings/list/user-booking-teaser.tsx src/components/bookings/details/booking-details-content.tsx src/components/bookings/details/booking-details-page.tsx src/hooks/booking/use-user-bookings.ts src/pages/trips/[id].tsx src/pages/trips/index.tsx src/components/public/book/offer-breakdown.tsx
# covers: /trips, /trips/[id]
# expects: the trips page shows the Trips title and the traveller's bookings, newest first, ten to a page (trips/index.tsx: UserBookingsPage; use-user-bookings.ts: useUserBookings) -> Open trips
# expects: a traveller with no bookings sees the empty message and no Show more (user-bookings-list.tsx: UserBookingsList) -> Open empty trips
# expects: the trips list asks the backend in the browser's time zone (use-user-bookings.ts: fetchInTimezone) -> Open trips
# expects: each trip shows the product name, the check-in and check-out dates, the guests, the status badges, the total and its #id, and links to its details (user-booking-teaser.tsx: UserBookingTeaser) -> Open trips
# expects: the trips filters select matching bookings and the All button restores the list (user-bookings-list.tsx: UserBookingsList) -> Show more
# expects: Show more appears while another page exists, loads it and then disappears (use-user-bookings.ts: useUserBookings; user-bookings-list.tsx: UserBookingsList) -> Open trips, Show more
# expects: a trip opens its details at /trips/<id> with the Booking #id title and the status badges (trips/[id].tsx: ClientBookingDetailsPage; booking-details-page.tsx: BookingDetailsPage) -> Open skipper trip
# expects: the details name the skipper with the Skipper role (booking-details-page.tsx: BookingDetailsPage) -> Open skipper trip
# expects: a skipper trip has a Message button that opens the conversation of the booking (booking-details-content.tsx: BookingDetailsContent) -> Open skipper trip, Open message
# expects: the Trip details section shows the guests and the day the booking was requested (booking-details-content.tsx: BookingDetailsContent, formatDay) -> Open skipper trip
# expects: a low season trip shows the Low season note and the full, partial and no refund dates (booking-details-content.tsx: BookingDetailsContent) -> Open skipper trip
# expects: the side card links the skipper's profile and lists the price details of the booking (booking-details-page.tsx: BookingDetailsPage) -> Open skipper trip
# expects: a yacht trip has no Message button, links the yacht and shows the High season note (booking-details-page.tsx: BookingDetailsPage; booking-details-content.tsx: BookingDetailsContent) -> Open yacht trip
# expects: a booking of another account shows no details (booking-details-page.tsx: BookingDetailsPage) -> Open another traveller's trip
# expects: the trip details show the requested check-in and check-out and the number of days priced (booking-details-content.tsx: BookingDetailsContent, formatDay; booking-details-page.tsx: BookingDetailsPage; offer-breakdown.tsx: OfferBreakdown) -> Check trip dates
# shares: platform-settings: the high season dates that decide a booking's season

marina=$(place.sh ref 'Olympic Marina')
prefix=verify-trips-my-trips-$((EPOCHSECONDS % 100000))
client=$prefix-client@example.com
other=$prefix-other@example.com
yacht_name=$prefix-yacht

cleanup() {
  skipper.sh delete "$prefix" > /dev/null || true
  yacht.sh delete "$yacht_name" > /dev/null 2>&1 || true
}
eur() { awk -v c="$1" 'BEGIN { printf "€%.2f", c / 100 }'; }
day() { LC_ALL=C date -d "$1" '+%a, %-d %b %Y'; }
refund() { LC_ALL=C date -d "$1" '+%-d %B'; }
post_booking() { api.sh --as "$client" POST /api/bookings "$1" | jq -er .bookingId; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'

step "Set up bookings" "Twelve booking requests of one traveller exist: ten one-night skipper trips, one three-night skipper trip and one yacht trip."
trips-settings.sh seasons
account.sh create "$client" user Verify Traveller > /dev/null
account.sh create "$other" user Verify Other > /dev/null
skipper=$(skipper.sh create "$prefix")
sid=$(jq -r .skipperId <<< "$skipper")
from=$(jq -r .from <<< "$skipper")
for offset in 0 1 2 3 4 5 6 7 8 9; do
  first=$(date -d "$from + $offset days" +%F)
  last=$(date -d "$first + 1 day" +%F)
  post_booking "$(jq -nc --argjson p "$sid" --arg f "$first" --arg t "$last" --arg m "$prefix night $offset" --arg d "$marina" '{product: $p, from: $f, to: $t, guests: 2, departure: $d, message: $m}')" > /dev/null
done
trip_from=$(date -d "$from + 12 days" +%F)
trip_to=$(date -d "$from + 15 days" +%F)
trip=$(post_booking "$(jq -nc --argjson p "$sid" --arg f "$trip_from" --arg t "$trip_to" --arg m "$prefix three nights" --arg d "$marina" '{product: $p, from: $f, to: $t, guests: 3, departure: $d, message: $m}')")
yid=$(yacht.sh create "$yacht_name" | jq -er .yachtId)
yacht_booking=$(post_booking "$(jq -nc --argjson p "$yid" --arg q "$(yacht.sh quote "$client" "$yid" 2027-06-08 2027-06-11 4)" '{product: $p, from: "2027-06-08", to: "2027-06-11", guests: 4, quote: $q}')")
api.sh --as "$client" GET '/api/user/bookings?size=50' | jq -e '.page.totalElements == 12' > /dev/null
trip_json=$(api.sh --as "$client" GET "/api/bookings/$trip")
yacht_json=$(api.sh --as "$client" GET "/api/bookings/$yacht_booking")
conversation=$(jq -r .conversation.id <<< "$trip_json")

step "Open empty trips" "A traveller with no bookings opens /trips; the Trips title and the empty message show, with no Show more button."
VERIFY_SESSION=$VERIFY_FEATURE-other signin.sh "$other" /trips
VERIFY_SESSION=$VERIFY_FEATURE-other pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Trips', level: 1 }).waitFor();
  await page.getByText('No trips yet. Your booking requests will show up here.', { exact: true }).waitFor();
  if (await page.getByRole('button', { name: 'Show more' }).count()) throw new Error('an empty trips list offers Show more');
}" > /dev/null

step "Open trips" "The traveller opens /trips; ten trips show newest first, the list request carries the browser's time zone, and Show more is offered."
signin.sh "$client" /trips
pw.sh run-code "async page => {
  const trips = page.locator('main a[href^=\"/trips/\"]');
  await trips.first().waitFor();
  const requested = page.waitForRequest(r => r.url().includes('/api/user/bookings'));
  await page.reload();
  const request = await requested;
  const zone = await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  if (request.headers()['timezone'] !== zone) throw new Error('Timezone header ' + request.headers()['timezone'] + ' is not ' + zone);
  await trips.first().waitFor();
  if (await trips.count() !== 10) throw new Error('first page shows ' + await trips.count() + ' trips, not 10');
  const newest = trips.first();
  for (const text of ['$yacht_name', 'Pending approval', 'Pending payment', '#$yacht_booking', '$(eur "$(jq .offer.total <<< "$yacht_json")")', '4 guests', '8 Jun – 11 Jun 2027']) {
    if (!(await newest.innerText()).includes(text)) throw new Error('newest trip lacks ' + text + ': ' + await newest.innerText());
  }
  if (await newest.getAttribute('href') !== '/trips/$yacht_booking') throw new Error('newest trip links ' + await newest.getAttribute('href'));
  await page.getByRole('button', { name: 'Show more' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/trips-first-page.png" > /dev/null

step "Show more" "Choose Show more; the other two trips load, twelve trips show and the button goes."
pw.sh run-code "async page => {
  $loaded
  await page.getByRole('button', { name: 'Show more' }).click();
  await page.waitForFunction(() => document.querySelectorAll('main article').length === 12);
  await page.getByRole('button', { name: 'Cancelled & declined' }).click();
  await page.getByText('No trips in this group.', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await page.waitForFunction(() => document.querySelectorAll('main article').length === 12);
  await page.getByRole('button', { name: 'Show more' }).waitFor({ state: 'detached' });
}" > /dev/null

step "Open skipper trip" "Choose the three-night skipper trip; its details show the skipper, the Message button, the trip facts, the low season refund dates and the price details."
pw.sh run-code "async page => {
  await page.getByRole('main').getByRole('link').filter({ has: page.getByText('#$trip', { exact: true }) }).click();
  await page.waitForURL('**/trips/$trip');
  await page.getByRole('heading', { name: 'Booking #$trip', level: 1 }).waitFor();
  await page.getByText('Pending approval', { exact: true }).waitFor();
  await page.getByText('Pending payment', { exact: true }).waitFor();
  await page.getByText('$prefix v.', { exact: true }).first().waitFor();
  await page.getByText('Skipper', { exact: true }).waitFor();
  const fact = async label => (await page.locator('dt', { hasText: label }).locator('xpath=following-sibling::dd').first().textContent()).trim();
  if (await fact('Guests') !== '3') throw new Error('guests ' + await fact('Guests'));
  if (await fact('Requested on') !== '$(day "$(jq -r .insertedAt <<< "$trip_json" | cut -d' ' -f1)")') throw new Error('requested on ' + await fact('Requested on'));
  if (await fact('Check-in') !== '$(day "$trip_from")') throw new Error('check-in ' + await fact('Check-in'));
  await page.getByText('Low season', { exact: true }).waitFor();
  await page.getByText('Full refund until $(refund "$(jq -r .cancellation.fullRefundDate <<< "$trip_json")")', { exact: true }).waitFor();
  await page.getByText('50% refund until $(refund "$(jq -r .cancellation.partialRefundDate <<< "$trip_json")")', { exact: true }).waitFor();
  await page.getByText('No refund after $(refund "$(jq -r .cancellation.partialRefundDate <<< "$trip_json")")', { exact: true }).waitFor();
  const message = page.getByRole('link', { name: 'Message', exact: true });
  if (await message.getAttribute('href') !== '/messages/$conversation') throw new Error('Message links ' + await message.getAttribute('href'));
  const product = page.getByRole('link', { name: /Skipper · New member/ });
  if (await product.getAttribute('href') !== '/profiles/$sid') throw new Error('product links ' + await product.getAttribute('href'));
  await page.getByRole('heading', { name: 'Price details' }).waitFor();
  for (const amount of ['$(eur "$(jq .offer.amount <<< "$trip_json")")', '$(eur "$(jq .offer.commission <<< "$trip_json")")', '$(eur "$(jq .offer.vat <<< "$trip_json")")', '$(eur "$(jq .offer.total <<< "$trip_json")")']) {
    await page.getByText(amount, { exact: true }).first().waitFor();
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/skipper-trip.png" > /dev/null

step "Open message" "Choose Message on the trip; the conversation of the booking opens."
pw.sh run-code "async page => {
  $loaded
  await page.getByRole('link', { name: 'Message', exact: true }).click();
  await page.waitForURL('**/messages/$conversation');
}" > /dev/null

step "Open yacht trip" "Open the yacht trip; it has no Message button, links the yacht and shows the High season note."
pw.sh run-code "async page => {
  await page.goto('$WEB/trips/$yacht_booking');
  await page.getByRole('heading', { name: 'Booking #$yacht_booking', level: 1 }).waitFor();
  await page.getByText('$yacht_name', { exact: true }).first().waitFor();
  await page.getByText('High season', { exact: true }).waitFor();
  if (await page.getByRole('link', { name: 'Message', exact: true }).count()) throw new Error('a yacht trip offers Message');
  const product = page.getByRole('link', { name: /$yacht_name/ });
  if (await product.first().getAttribute('href') !== '/yachts/$yid') throw new Error('yacht links ' + await product.first().getAttribute('href'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/yacht-trip.png" > /dev/null

step "Open another traveller's trip" "A different traveller opens the first traveller's /trips/<id>; the backend answers 404 and no booking details show."
VERIFY_SESSION=$VERIFY_FEATURE-other signin.sh "$other" /trips
VERIFY_SESSION=$VERIFY_FEATURE-other pw.sh run-code "async page => {
  const answered = page.waitForResponse(r => r.url().split('?')[0].endsWith('/api/bookings/$trip'));
  await page.goto('$WEB/trips/$trip');
  const response = await answered;
  if (response.status() !== 404) throw new Error('booking of another account answered ' + response.status());
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  if (await page.getByRole('heading', { name: /Booking #/ }).count()) throw new Error('another traveller sees the booking');
}" > /dev/null

step "Check trip dates" "Open the three-night trip again; check-out is the requested day and the price details count three days."
pw.sh run-code "async page => {
  await page.goto('$WEB/trips/$trip');
  await page.getByRole('heading', { name: 'Booking #$trip', level: 1 }).waitFor();
  await page.getByText('$(day "$trip_to")', { exact: true }).waitFor({ timeout: 5000 });
  await page.getByText('3 days trip', { exact: true }).waitFor({ timeout: 5000 });
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/trip-dates.png" > /dev/null
