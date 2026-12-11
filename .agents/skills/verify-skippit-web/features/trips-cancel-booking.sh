# A traveller cancels a booking that is not charged yet from its trip page.
# touches: src/hooks/booking/use-cancel-booking.ts src/components/bookings/details/booking-details-page.tsx src/pages/trips/[id].tsx
# covers: /trips/[id]
# expects: dismissing the confirmation leaves the booking as it was (use-cancel-booking.ts: useCancelBooking) -> Change your mind
# expects: when the backend refuses, a message says so and the trip still shows its real status (use-cancel-booking.ts: useCancelBooking) -> Refused
# expects: confirming cancels the booking, the trip shows Cancelled and the button goes (use-cancel-booking.ts: useCancelBooking; booking-details-page.tsx: BookingDetailsPage) -> Cancel
# expects: a paid trip and the owner's view of the booking offer no Cancel booking button (booking-details-page.tsx: BookingDetailsPage) -> No button

prefix=verify-trips-cancel-${EPOCHSECONDS: -5}

cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'
status_of() { db.sh "select book_status from skp_booking where id = $1"; }

booking=$(booking.sh create "$prefix")
id=$(jq -r .bookingId <<< "$booking")
client=$(jq -r .clientEmail <<< "$booking")
owner=$(jq -r .ownerEmail <<< "$booking")
paid=$(booking.sh create "$prefix" --offset 2 | jq -r .bookingId)
db.sh "update skp_booking set book_status = 'APPROVED', payment_status = 'PAYMENT_CONFIRMED' where id = $paid" > /dev/null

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

step "Refused" "The booking is approved and charged while its trip page is open; canceling it shows that it failed, and the trip now shows Approved and no button."
db.sh "update skp_booking set book_status = 'APPROVED', payment_status = 'PAYMENT_CONFIRMED' where id = $id" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Cancel booking', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
  await page.getByText('Your booking could not be cancelled. Please try again.').waitFor();
  await page.getByText('Approved', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Cancel booking', exact: true }).waitFor({ state: 'detached' });
}" > /dev/null
test "$(status_of "$id")" = APPROVED
db.sh "update skp_booking set book_status = 'APPROVAL_PENDING', payment_status = 'PAYMENT_PENDING' where id = $id" > /dev/null

step "Cancel" "Choose Cancel booking and confirm; the trip shows Cancelled, the button goes and the booking is canceled."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('button', { name: 'Cancel booking', exact: true }).waitFor();
  $loaded
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/before.png" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Cancel booking', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
  await page.getByText('Cancelled', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Cancel booking', exact: true }).waitFor({ state: 'detached' });
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/cancelled.png" > /dev/null
test "$(status_of "$id")" = CANCELED

step "No button" "A paid trip and the owner's view of a booking show no Cancel booking button."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.goto('$WEB/trips/$paid');
  await page.getByText('Approved', { exact: true }).waitFor();
  if (await page.getByRole('button', { name: 'Cancel booking' }).count()) throw new Error('a paid trip offers Cancel booking');
}" > /dev/null
pending=$(booking.sh create "$prefix" --offset 4 | jq -r .bookingId)
export VERIFY_SESSION=$VERIFY_FEATURE-owner
signin.sh "$owner" "/business/bookings/$pending"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Booking #$pending', level: 1 }).waitFor();
  if (await page.getByRole('button', { name: 'Cancel booking' }).count()) throw new Error('the owner sees the customer\'s Cancel booking');
}" > /dev/null
