# A traveller cancels a booking from its trip page, and sees before and after it how much of their payment comes back.
# touches: src/hooks/booking/use-cancel-booking.ts src/components/bookings/details/booking-details-page.tsx src/components/bookings/refund-status.tsx src/pages/trips/[id].tsx
# covers: /trips/[id]
# expects: dismissing the confirmation leaves the booking as it was (use-cancel-booking.ts: useCancelBooking) -> Change your mind
# expects: the confirmation of a booking that is not charged says the card is not charged (use-cancel-booking.ts: confirmMessage) -> Change your mind
# expects: confirming cancels the booking, the trip shows Cancelled and the button goes (use-cancel-booking.ts: useCancelBooking; booking-details-page.tsx: BookingDetailsPage) -> Cancel
# expects: a booking charged while its page is open asks with the refund, not with the old note about the card (use-cancel-booking.ts: useCancelBooking, confirmMessage) -> Charged meanwhile
# expects: when the backend refuses, a message says so and the trip still shows its real status (use-cancel-booking.ts: useCancelBooking) -> Refused
# expects: canceling a paid trip shows its refund on its way, and the day it was made once it is made (refund-status.tsx: RefundStatus) -> Cancel paid
# expects: too late for a refund, the confirmation and the canceled trip say so (use-cancel-booking.ts: confirmMessage; refund-status.tsx: RefundStatus) -> No refund
# expects: the owner's view of the booking offers no Cancel booking button and shows the refund (booking-details-page.tsx: BookingDetailsPage; refund-status.tsx: RefundStatus) -> Owner

prefix=verify-trips-cancel-${EPOCHSECONDS: -5}

cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'
status_of() { db.sh "select book_status from skp_booking where id = $1"; }
charge() { db.sh "update skp_booking set book_status = 'APPROVED', payment_status = 'PAYMENT_CONFIRMED', full_refund_date = current_date - 30, partial_refund_date = current_date + $2 where id = $1" > /dev/null; }
open_trip() {
  pw.sh run-code "async page => {
    await page.getByRole('button', { name: 'Open account menu' }).waitFor();
    await page.goto('$WEB/trips/$1');
    await page.getByRole('heading', { name: 'Booking #$1', level: 1 }).waitFor();
    await page.getByRole('button', { name: 'Open account menu' }).waitFor();
    $loaded
  }" > /dev/null
}
cancel_trip() {
  pw.sh run-code "async page => {
    await page.getByRole('button', { name: 'Cancel booking', exact: true }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('heading', { name: '$1', exact: true }).waitFor();
    await page.screenshot({ path: '$EVIDENCE/$2-confirm.png' });
    await dialog.getByRole('button', { name: 'Confirm', exact: true }).click();
    await page.getByText('Cancelled', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Cancel booking', exact: true }).waitFor({ state: 'detached' });
    await page.screenshot({ path: '$EVIDENCE/$2-cancelled.png' });
  }" > /dev/null
}

booking=$(booking.sh create "$prefix")
id=$(jq -r .bookingId <<< "$booking")
client=$(jq -r .clientEmail <<< "$booking")
owner=$(jq -r .ownerEmail <<< "$booking")
paid=$(booking.sh create "$prefix" --offset 2 | jq -r .bookingId)
late=$(booking.sh create "$prefix" --offset 4 | jq -r .bookingId)

step "Change your mind" "Open the trip, choose Cancel booking and dismiss the confirmation; the booking stays pending."
signin.sh "$client" "/trips/$id"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Booking #$id', level: 1 }).waitFor();
  $loaded
  await page.getByRole('button', { name: 'Cancel booking', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByText('Cancel this booking? Your card will not be charged.').first().waitFor();
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByText('Pending approval', { exact: true }).waitFor();
}" > /dev/null
test "$(status_of "$id")" = APPROVAL_PENDING

step "Cancel" "Choose Cancel booking and confirm; the trip shows Cancelled, the button goes and the booking is canceled."
cancel_trip 'Cancel this booking? Your card will not be charged.' unpaid
test "$(status_of "$id")" = CANCELED

step "Charged meanwhile" "The booking is approved and charged while its trip page is open; Cancel booking asks with the half of the payment that comes back."
open_trip "$paid"
charge "$paid" 5
pw.sh run-code "async page => {
  await page.getByText('Pending approval', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Cancel booking', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Cancel this booking? You get back €102.30 of the €204.60 you paid.', exact: true }).waitFor();
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByText('Approved', { exact: true }).waitFor();
}" > /dev/null
test "$(status_of "$paid")" = APPROVED

step "Refused" "The backend fails while the traveller confirms; a message says so and the trip stays Approved."
pw.sh run-code "async page => {
  const fail = route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' });
  await page.route('**/api/bookings/$paid/cancel', fail);
  try {
    await page.getByRole('button', { name: 'Cancel booking', exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
    await page.getByText('Your booking could not be cancelled. Please try again.').waitFor();
    await page.getByText('Approved', { exact: true }).waitFor();
  } finally {
    await page.unroute('**/api/bookings/$paid/cancel');
  }
}" > /dev/null
test "$(status_of "$paid")" = APPROVED

step "Cancel paid" "Confirm canceling the paid trip; it shows Cancelled and its refund on its way, and once the refund is made the day it was made."
cancel_trip 'Cancel this booking? You get back €102.30 of the €204.60 you paid.' paid
test "$(status_of "$paid") $(db.sh "select refund_amount from skp_booking where id = $paid")" = "CANCELED 10230"
pw.sh run-code "async page => { await page.getByText('Refund of €102.30 on its way', { exact: true }).waitFor(); }" > /dev/null
db.sh "update skp_booking set refunded_at = '2026-12-15 10:00' where id = $paid" > /dev/null
open_trip "$paid"
pw.sh run-code "async page => { await page.getByText('€102.30 refunded on 15 Dec 2026', { exact: true }).waitFor(); }" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/refunded.png" > /dev/null

step "No refund" "After the partial refund date the confirmation says no money comes back, and the canceled trip shows No refund."
charge "$late" -1
open_trip "$late"
cancel_trip 'Cancel this booking? It is too late for a refund, so you get no money back.' late
test "$(status_of "$late") $(db.sh "select refund_amount from skp_booking where id = $late")" = "CANCELED 0"
pw.sh run-code "async page => { await page.getByText('No refund', { exact: true }).waitFor(); }" > /dev/null

step "Owner" "The owner's view of a booking shows no Cancel booking button, and the refund of the canceled one."
pending=$(booking.sh create "$prefix" --offset 6 | jq -r .bookingId)
export VERIFY_SESSION=$VERIFY_FEATURE-owner
signin.sh "$owner" "/business/bookings/$pending"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Booking #$pending', level: 1 }).waitFor();
  if (await page.getByRole('button', { name: 'Cancel booking' }).count()) throw new Error('the owner sees the customer\'s Cancel booking');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.goto('$WEB/business/bookings/$paid');
  await page.getByText('€102.30 refunded on 15 Dec 2026', { exact: true }).waitFor();
}" > /dev/null
