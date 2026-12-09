# The owner of a listing opens one booking request from its teaser on /business/bookings and reads it on the business booking page.
# touches: src/pages/business/bookings/[id].tsx
# covers: /business/bookings/[id]
# expects: the teaser's client link opens /business/bookings/<id> inside the business layout, with the business navigation (business/bookings/[id].tsx: BusinessBookingDetailsPage) -> Open from teaser
# expects: the page loads the booking from the business booking endpoint and shows it to its owner with the client as the other party, the trip dates and the price details (business/bookings/[id].tsx: BusinessBookingDetailsPage) -> Open from teaser
# expects: another business account that does not own the listing sees no booking, as the business endpoint answers 404 (business/bookings/[id].tsx: BusinessBookingDetailsPage) -> Other business
# expects: a traveller account is sent back to the home page (business/bookings/[id].tsx: BusinessBookingDetailsPage) -> Traveller refused

prefix=verify-bookings-details-$((EPOCHSECONDS % 100000))
owner=$prefix-owner@example.com
client=$prefix-client@example.com
other=$prefix-other@example.com

cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }

step "Open from teaser" "The owner opens /business/bookings and chooses the client's name on a request; /business/bookings/<id> shows Booking #<id> in the business layout with the client, trip dates and total."
booking=$(booking.sh create "$prefix")
id=$(jq -r .bookingId <<< "$booking")
detail=$(api.sh --as "$owner" GET "/api/business/bookings/$id")
checkin=$(LC_ALL=C date -d "$(jq -r .from <<< "$detail")" '+%a, %-d %b %Y')
checkout=$(LC_ALL=C date -d "$(jq -r .to <<< "$detail")" '+%a, %-d %b %Y')
total=$(jq -r '.offer.total as $t | "€\($t / 100 | floor).\(("0" + ($t % 100 | tostring))[-2:])"' <<< "$detail")
signin.sh "$owner" /business/bookings
pw.sh run-code "async page => {
  await page.getByRole('link', { name: 'Verify C.' }).click();
  await page.waitForURL('**/business/bookings/$id');
  await page.getByRole('heading', { name: 'Booking #$id', exact: true }).waitFor();
  await page.getByRole('banner').getByRole('link', { name: 'Bookings', exact: true }).waitFor();
  await page.getByRole('banner').getByRole('link', { name: 'Listings', exact: true }).waitFor();
  const main = page.locator('main');
  await main.getByText('Verify C.', { exact: true }).waitFor();
  await main.getByText('Client', { exact: true }).waitFor();
  await main.getByRole('link', { name: 'Message' }).waitFor();
  const text = await main.innerText();
  for (const part of ['$checkin', '$checkout', '2', '$total', 'Pending approval']) if (!text.includes(part)) throw new Error('the booking page lacks \"' + part + '\" in: ' + text);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/details.png" > /dev/null
jq -e --arg id "$id" '(.id | tostring) == $id and .user.name == "Verify C."' <<< "$detail" > /dev/null

step "Other business" "Another business account opens the same /business/bookings/<id>; the business endpoint answers 404 and the page shows no booking."
account.sh create "$other" business Verify Other > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-other signin.sh "$other" /business/bookings
VERIFY_SESSION=$VERIFY_FEATURE-other pw.sh run-code "async page => {
  const answer = page.waitForResponse(response => response.url().includes('/api/business/bookings/$id'));
  await page.goto('$WEB/business/bookings/$id');
  const response = await answer;
  if (response.status() !== 404) throw new Error('the business booking endpoint answered ' + response.status() + ' for another business');
  await page.getByRole('banner').getByRole('link', { name: 'Bookings', exact: true }).waitFor();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await page.getByRole('heading', { name: 'Booking #$id', exact: true }).count()) throw new Error('another business sees the booking');
}" > /dev/null
API_STATUS_OK=404 api.sh --as "$other" GET "/api/business/bookings/$id" > /dev/null

step "Traveller refused" "A traveller account opens /business/bookings/<id>; the app sends it to the home page and shows no booking."
VERIFY_SESSION=$VERIFY_FEATURE-client signin.sh "$client" /settings
VERIFY_SESSION=$VERIFY_FEATURE-client pw.sh run-code "async page => {
  await page.goto('$WEB/business/bookings/$id');
  await page.waitForURL('$WEB/');
  if (await page.getByRole('heading', { name: 'Booking #$id', exact: true }).count()) throw new Error('a traveller sees the business booking');
}" > /dev/null
