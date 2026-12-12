# A skipper turns on instant booking, and a customer's booking is then confirmed by paying, without the skipper's approval.
# touches: src/pages/business/listings/skippers/[id]/availability.tsx src/components/general/switch.tsx src/components/bookings/booking-badges.tsx src/utils/helpers/booking-helpers.ts src/components/public/book/book-request.tsx src/pages/book/success.tsx src/components/public/product/product-availability-form.tsx src/components/public/product/product-availability-widget-mobile.tsx src/components/public/product/crew/business-profile.tsx src/utils/transform/transform-profile.ts src/components/bookings/list/business-booking-teaser.tsx src/components/messaging/business-booking-actions.tsx src/components/messaging/booking-details.tsx src/components/bookings/list/user-booking-teaser.tsx src/components/bookings/details/booking-details-page.tsx src/components/cms/bookings-table.tsx
# expects: the Instant booking switch is off for a listing that requires approval; turning it on and off stores it, keeps the listing's minimum and maximum days, and survives a reload (availability.tsx: saveInstant; switch.tsx: Switch) -> Turn on, Turn off
# expects: a change the backend fails shows an error and leaves the switch as it was (availability.tsx: saveInstant) -> Show a failed change
# expects: an instant skipper's profile says Book now instead of Request to book, on a wide screen and on a phone (product-availability-form.tsx: ProductAvailabilityForm; product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile; business-profile.tsx: BusinessProfile; transform-profile.ts: transformProfile) -> Open profile
# expects: the booking page of an instant skipper says that paying confirms the booking and that the dates are held for 30 minutes (book-request.tsx: BookRequest) -> Book now
# expects: a booking the server refuses says the booking could not be made (book-request.tsx: onBook) -> Book now
# expects: an unpaid instant booking shows only Pending payment, to the customer, its owner and the admin, and nobody is offered to approve it (booking-badges.tsx: BookingBadges; booking-helpers.ts: awaitsApproval, isUnpaidInstant; user-booking-teaser.tsx: UserBookingTeaser; booking-details-page.tsx: BookingDetailsPage; booking-details.tsx: BookingDetails; business-booking-teaser.tsx: BusinessBookingTeaser; business-booking-actions.tsx: BusinessBookingActions; bookings-table.tsx: BookingsTable) -> See it unpaid
# expects: after the payment the customer reads Booking confirmed, and the customer and the owner see it approved and paid (success.tsx: PaymentSuccessPage) -> See it confirmed
# shares: platform-settings: the platform high season dates and skipPayment

marina=$(place.sh ref 'Olympic Marina')
prefix=verify-book-inst-$((EPOCHSECONDS % 100000))
client=$prefix-client@example.com
admin=verify-book-inst-admin@example.com
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")

cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }
as_owner() { VERIFY_SESSION=$VERIFY_FEATURE-owner "$@"; }
as_admin() { VERIFY_SESSION=$VERIFY_FEATURE-admin "$@"; }
options() { api.sh --as "$owner" GET "/api/business/listings/skippers/$sid/availability" | jq -c '[.minDays, .maxDays, .requireApproval]'; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'
only_pending_payment="
  await scope.getByText('Pending payment', { exact: true }).first().waitFor();
  if (await scope.getByText('Pending approval', { exact: true }).count()) throw new Error('an unpaid instant booking shows Pending approval');
  if (await scope.getByRole('button', { name: 'Approve', exact: true }).count()) throw new Error('an unpaid instant booking can be approved');"
confirmed="
  await scope.getByText('Approved', { exact: true }).first().waitFor();
  await scope.getByText('Payment confirmed', { exact: true }).first().waitFor();"

step "Turn on" "The owner of a listing with day limits opens its availability page and turns on Instant booking; the backend stores it with the day limits, and after a reload the switch is still on."
trips-settings.sh seasons
trips-settings.sh skip-payment false
account.sh create "$client" user Verify Traveller > /dev/null
account.sh create "$admin" admin Verify Admin > /dev/null
skipper=$(skipper.sh create "$prefix")
sid=$(jq -r .skipperId <<< "$skipper")
owner=$(jq -r .ownerEmail <<< "$skipper")
start=$(jq -r .from <<< "$skipper")
from=$(date -d "$start + 1 day" +%F) to=$(date -d "$start + 4 days" +%F)
api.sh --as "$owner" POST "/api/business/listings/skippers/$sid/availability" '{"minDays":2,"maxDays":9,"requireApproval":true}' > /dev/null
as_owner signin.sh "$owner" "/business/listings/skippers/$sid/availability"
as_owner pw.sh run-code "async page => {
  const toggle = page.getByRole('switch', { name: 'Instant booking' });
  await toggle.waitFor();
  $loaded
  if (await toggle.getAttribute('aria-checked') !== 'false') throw new Error('instant booking starts on');
  await toggle.click();
  await page.getByRole('switch', { name: 'Instant booking', checked: true }).waitFor();
}" > /dev/null
test "$(options)" = '[2,9,false]'
as_owner pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('switch', { name: 'Instant booking', checked: true }).waitFor();
}" > /dev/null
as_owner pw.sh screenshot --filename="$EVIDENCE/instant-booking-on.png" > /dev/null

step "Show a failed change" "The backend fails while the owner turns Instant booking off; an error shows and the switch stays on."
as_owner pw.sh run-code "async page => {
  const url = '**/api/business/listings/skippers/$sid/availability';
  await page.route(url, route => route.request().method() === 'POST' ? route.abort('failed') : route.continue());
  $loaded
  await page.getByRole('switch', { name: 'Instant booking' }).click();
  await page.getByText('Instant booking could not be changed. Please try again.', { exact: true }).waitFor();
  await page.getByRole('switch', { name: 'Instant booking', checked: true }).waitFor();
  await page.unroute(url);
}" > /dev/null
test "$(options)" = '[2,9,false]'

step "Open profile" "The customer opens the skipper's profile with dates; the button says Book now, on a wide screen and on a phone, and leads to the booking page."
signin.sh "$client" /settings
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$sid?from=$from&to=$to&guests=2&departure=$marina');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Book now' }).filter({ visible: true }).waitFor();
  await page.setViewportSize({ width: 1440, height: 900 });
  if (await page.getByRole('button', { name: 'Request to book' }).count()) throw new Error('an instant skipper shows Request to book');
  $loaded
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Book now' && b.offsetParent && !b.disabled));
  await page.getByRole('button', { name: 'Book now' }).filter({ visible: true }).click();
  await page.waitForURL('**/book/skippers/$sid?*');
}" > /dev/null

step "Book now" "The booking page says that paying confirms the booking; a refused booking shows an error, and Book now opens the payment page."
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Book your trip', level: 1 }).waitFor();
  await page.getByText('Your booking is confirmed as soon as you pay.', { exact: true }).waitFor();
  await page.getByText('The host doesn’t need to approve it. We hold your dates for 30 minutes.', { exact: true }).waitFor();
  $loaded
  await page.route('**/api/bookings', route => route.abort('failed'));
  await page.getByRole('button', { name: 'Book now' }).click();
  await page.getByText('We could not make your booking. Please try again.', { exact: true }).waitFor();
  await page.unroute('**/api/bookings');
}" > /dev/null
pw.sh screenshot --full-page --filename="$EVIDENCE/book-now.png" > /dev/null
pw.sh run-code "async page => {
  $loaded
  await page.getByRole('button', { name: 'Book now' }).click();
  await page.waitForURL('**/payments/bank?bookingId=*');
}" > /dev/null
booking=$(api.sh --as "$client" GET /api/user/bookings | jq -e '.content[0]')
bid=$(jq -r .id <<< "$booking") conv=$(jq -r .conversation.id <<< "$booking")
jq -e '.bookStatus == "APPROVAL_PENDING" and .requireApproval == false' <<< "$booking" > /dev/null

step "See it unpaid" "The customer's trips and trip page, the owner's bookings and conversation, and the admin's bookings show the booking only as Pending payment and offer nobody to approve it; the pending lists leave it out."
pw.sh run-code "async page => {
  const scope = page.locator('body');
  await page.goto('$WEB/trips');
  await page.getByText('#$bid', { exact: true }).waitFor();
  $only_pending_payment
  await page.goto('$WEB/trips/$bid');
  await page.getByRole('heading', { name: 'Booking #$bid', level: 1 }).waitFor();
  $only_pending_payment
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/trip-unpaid.png" > /dev/null
as_owner pw.sh run-code "async page => {
  const scope = page.locator('body');
  await page.goto('$WEB/business/bookings');
  await page.getByText('Nothing to show', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await page.getByRole('link', { name: '#$bid' }).waitFor();
  {
    const scope = page.locator('article');
    $only_pending_payment
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  const info = page.waitForResponse(r => r.url().includes('/api/bookings/$bid/me-info'));
  await page.goto('$WEB/business/messages/$conv');
  await info;
  {
    const scope = page.locator('aside');
    await scope.getByRole('heading', { name: 'Booking #$bid' }).waitFor();
    $only_pending_payment
  }
}" > /dev/null
as_admin signin.sh "$admin" /admin/bookings
as_admin pw.sh run-code "async page => {
  $lib
  await page.getByRole('button', { name: 'Needs action', pressed: true }).waitFor();
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await search(page, '$prefix');
  await rowById(page, $bid).waitFor();
  const scope = rowById(page, $bid);
  $only_pending_payment
  await page.getByRole('button', { name: 'Needs action' }).click();
  await page.getByRole('button', { name: 'Needs action', pressed: true }).waitFor();
  if (await rowById(page, $bid).count()) throw new Error('the Needs action list shows an unpaid instant booking');
}" > /dev/null

step "See it confirmed" "Once the booking is paid, the page after the payment says Booking confirmed, and the customer's trip and the owner's Upcoming list show it approved and paid."
api.sh --as "$client" POST "/api/payments/braintree/checkout?bookingId=$bid&nonce=verify-fake-nonce" > /dev/null
pw.sh run-code "async page => {
  const scope = page.locator('body');
  await page.goto('$WEB/book/success?bookingId=$bid');
  await page.getByRole('heading', { name: 'Booking confirmed', level: 1 }).waitFor();
  await page.getByText('Your dates are booked. You’ll find the details in your trips.', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/booking-confirmed.png" > /dev/null
pw.sh run-code "async page => {
  const scope = page.locator('body');
  await page.goto('$WEB/trips/$bid');
  await page.getByRole('heading', { name: 'Booking #$bid', level: 1 }).waitFor();
  $confirmed
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/trip-confirmed.png" > /dev/null
as_owner pw.sh run-code "async page => {
  await page.goto('$WEB/business/bookings');
  await page.getByRole('button', { name: 'Upcoming' }).click();
  await page.getByRole('link', { name: '#$bid' }).waitFor();
  const scope = page.locator('article');
  $confirmed
}" > /dev/null

step "Turn off" "The owner turns Instant booking off; the backend stores it and keeps the day limits."
as_owner pw.sh run-code "async page => {
  await page.goto('$WEB/business/listings/skippers/$sid/availability');
  await page.getByRole('switch', { name: 'Instant booking', checked: true }).waitFor();
  $loaded
  await page.getByRole('switch', { name: 'Instant booking' }).click();
  await page.getByRole('switch', { name: 'Instant booking', checked: false }).waitFor();
}" > /dev/null
test "$(options)" = '[2,9,true]'
