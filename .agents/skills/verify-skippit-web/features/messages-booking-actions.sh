# Read a booking's details beside its conversation, and approve, reject or cancel it as the skipper's owner.
# touches: src/components/messaging/booking-details.tsx src/components/messaging/business-booking-actions.tsx src/components/messaging/messages-page.tsx src/hooks/messaging/use-business-booking-actions.ts src/components/messaging/chat-box.tsx
# expects: the open conversation shows its booking in a side panel with the booking number and the book and payment status badges (booking-details.tsx: BookingDetails; messages-page.tsx: MessagesPage) -> Open details as client
# expects: the panel's product summary links to the skipper's public profile (booking-details.tsx: BookingDetails) -> Open details as client
# expects: the panel lists the check-in date, the check-out date and the guests (booking-details.tsx: BookingDetails) -> Open details as client
# expects: the panel shows the price details with the total (booking-details.tsx: BookingDetails) -> Open details as client
# expects: a client sees no Approve, Reject or Cancel booking button (booking-details.tsx: BookingDetails; messages-page.tsx: MessagesPage) -> Open details as client
# expects: a client's View booking link opens the trip (booking-details.tsx: BookingDetails) -> Open details as client
# expects: the skipper's owner sees the booking's View booking link point to the business booking (booking-details.tsx: BookingDetails) -> Open details as owner
# expects: a booking that awaits approval offers Approve and Reject to its owner, and no Cancel booking (business-booking-actions.tsx: BusinessBookingActions) -> Open details as owner
# expects: Approve asks for confirmation with the approve message (use-business-booking-actions.ts: act) -> Cancel approve
# expects: Cancel in the confirmation closes it and leaves the booking pending (use-business-booking-actions.ts: act) -> Cancel approve
# expects: Confirming Approve stores the booking as APPROVED and the panel shows it at once (messages-page.tsx: onApprove; use-business-booking-actions.ts: useBusinessBookingActions, act) -> Approve booking
# expects: an approved booking offers only Cancel booking to its owner (business-booking-actions.tsx: BusinessBookingActions) -> Approve booking
# expects: a paid trip that has ended offers no Cancel booking to its owner (business-booking-actions.tsx: BusinessBookingActions) -> Ended trip
# expects: Cancel booking asks for confirmation with the cancel message, and Cancel in it leaves the booking approved (use-business-booking-actions.ts: act) -> Keep approved booking
# expects: Confirming Cancel booking stores the booking as CANCELED and the panel shows it at once (messages-page.tsx: onCancel; use-business-booking-actions.ts: useBusinessBookingActions, act) -> Cancel approved booking
# expects: a cancelled booking offers no action to its owner (business-booking-actions.tsx: BusinessBookingActions) -> Cancel approved booking
# expects: the client sees the stored booking status when the conversation is opened again (messages-page.tsx: MessagesPage) -> Client sees the status
# expects: on a narrower screen the chat header's Booking button opens the same details in a dialog (messages-page.tsx: MessagesPage) -> Open details in dialog
# expects: Reject asks for confirmation with the reject message (use-business-booking-actions.ts: act) -> Reject request
# expects: Confirming Reject stores the booking as REJECTED and the panel shows it at once (messages-page.tsx: onReject; use-business-booking-actions.ts: useBusinessBookingActions, act) -> Reject request
# expects: a rejected booking offers no action to its owner (business-booking-actions.tsx: BusinessBookingActions) -> Reject request
# expects: an approve or reject the backend fails shows "The booking could not be approved. Please try again." or "The booking could not be rejected. Please try again." and leaves the booking pending (use-business-booking-actions.ts: act) -> Show failed approve and reject
# expects: closing a failure toast keeps the booking details drawer open (chat-box.tsx: ChatBox; notification.tsx: keepOpenOnToast) -> Open details in dialog
# expects: a cancel the backend fails shows "The booking could not be cancelled. Please try again." and leaves the booking approved (use-business-booking-actions.ts: act) -> Show failed cancel

prefix=verify-msg-actions-$EPOCHSECONDS

cleanup() { skipper.sh delete "$prefix" || true; }

step "Open details as client" "A client opens the conversation of a pending booking; the side panel shows the booking number, both status badges, the skipper's profile link, the dates, the guests and the price with the total, and no action buttons."
first=$(booking.sh create "$prefix" --offset 0 --message "$prefix-approve")
second=$(booking.sh create "$prefix" --offset 2 --message "$prefix-reject")
client=$(jq -r .clientEmail <<< "$first")
owner=$(jq -r .ownerEmail <<< "$first")
skipper=$(jq -r .skipperId <<< "$first")
id1=$(jq -r .bookingId <<< "$first")
conv1=$(jq -r .conversationId <<< "$first")
id2=$(jq -r .bookingId <<< "$second")
conv2=$(jq -r .conversationId <<< "$second")
detail=$(api.sh --as "$client" GET "/api/conversations/$conv1")
checkin=$(LC_ALL=C date -d "$(jq -r .booking.from <<< "$detail")" '+%a, %-d %b %Y')
checkout=$(LC_ALL=C date -d "$(jq -r .booking.to <<< "$detail")" '+%a, %-d %b %Y')
total=$(jq -r '.booking.offer.total | "€\(. / 100 | floor).\(("0" + (. % 100 | tostring))[-2:])"' <<< "$detail")
signin.sh "$client" /settings
pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const info = page.waitForResponse(r => r.url().includes('/api/bookings/$id1/me-info'));
  await page.goto('$WEB/messages/$conv1');
  await info;
  const panel = page.locator('aside');
  await panel.getByRole('heading', { name: 'Booking #$id1' }).waitFor();
  await panel.getByText('Pending approval', { exact: true }).waitFor();
  await panel.getByText('Pending payment', { exact: true }).waitFor();
  await panel.locator('a[href=\"/profiles/$skipper\"]').waitFor();
  const fact = async label => (await panel.getByText(label, { exact: true }).locator('xpath=..').innerText()).replace(/\s+/g, ' ');
  if (await fact('Check-in') !== 'Check-in $checkin') throw new Error('check-in shows: ' + await fact('Check-in'));
  if (await fact('Check-out') !== 'Check-out $checkout') throw new Error('check-out shows: ' + await fact('Check-out'));
  if (await fact('Guests') !== 'Guests 2') throw new Error('guests show: ' + await fact('Guests'));
  await panel.getByRole('heading', { name: 'Price details' }).waitFor();
  if (await fact('Total') !== 'Total $total') throw new Error('total shows: ' + await fact('Total'));
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (await panel.getByRole('button').count()) throw new Error('a client sees action buttons in the booking panel');
  await panel.locator('a[href=\"/trips/$id1\"]').waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/client-details.png" > /dev/null

step "Open details as owner" "The skipper's owner opens the same conversation; the panel offers Approve and Reject, no Cancel booking, and View booking points to the business booking."
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" /settings
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('$WEB/business/messages/$conv1');
  const panel = page.locator('aside');
  await panel.getByRole('heading', { name: 'Booking #$id1' }).waitFor();
  await panel.getByRole('button', { name: 'Approve', exact: true }).waitFor();
  await panel.getByRole('button', { name: 'Reject', exact: true }).waitFor();
  if (await panel.getByRole('button', { name: 'Cancel booking' }).count()) throw new Error('a pending booking offers Cancel booking');
  await panel.locator('a[href=\"/business/bookings/$id1\"]').waitFor();
}" > /dev/null

step "Cancel approve" "The owner chooses Approve; a confirmation with the approve message opens; Cancel closes it and the booking stays pending."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').first().waitFor({ state: 'detached' });
  const panel = page.locator('aside');
  await panel.getByRole('button', { name: 'Approve', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'You are about to approve this book request. Are you sure?' }).waitFor();
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await panel.getByText('Pending approval', { exact: true }).waitFor();
  await panel.getByRole('button', { name: 'Approve', exact: true }).waitFor();
}" > /dev/null
test "$(db.sh "select book_status from skp_booking where id = $id1")" = APPROVAL_PENDING

step "Show failed approve and reject" "The owner confirms Approve, then Reject, while the backend fails both; each shows its error toast and the booking stays pending with both buttons."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const panel = page.locator('aside');
  const fail = route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' });
  await page.route(/[/]api[/]bookings[/]$id1[/](approve|reject)\$/, fail);
  try {
    for (const [button, message] of [['Approve', 'The booking could not be approved. Please try again.'], ['Reject', 'The booking could not be rejected. Please try again.']]) {
      await panel.getByRole('button', { name: button, exact: true }).click();
      const dialog = page.getByRole('dialog');
      await dialog.getByRole('button', { name: 'Confirm' }).click();
      await dialog.waitFor({ state: 'detached' });
      await page.getByRole('alert').filter({ hasText: message }).waitFor();
      await panel.getByRole('button', { name: button, exact: true }).waitFor();
    }
  } finally {
    await page.unroute(/[/]api[/]bookings[/]$id1[/](approve|reject)\$/);
  }
  await panel.getByText('Pending approval', { exact: true }).waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh screenshot --filename="$EVIDENCE/owner-approve-failed.png" > /dev/null
test "$(db.sh "select book_status from skp_booking where id = $id1")" = APPROVAL_PENDING

step "Approve booking" "The owner chooses Approve and confirms; the panel shows Approved and only Cancel booking, and the booking is stored as approved."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const panel = page.locator('aside');
  await panel.getByRole('button', { name: 'Approve', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Confirm' }).click();
  await dialog.waitFor({ state: 'detached' });
  await panel.getByText('Approved', { exact: true }).waitFor();
  await panel.getByRole('button', { name: 'Cancel booking' }).waitFor();
  if (await panel.getByRole('button', { name: /^(Approve|Reject)\$/ }).count()) throw new Error('an approved booking still offers Approve or Reject');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh screenshot --filename="$EVIDENCE/owner-approved.png" > /dev/null
test "$(db.sh "select book_status from skp_booking where id = $id1")" = APPROVED

step "Keep approved booking" "The owner chooses Cancel booking; a confirmation with the cancel message opens; Cancel closes it and the booking stays approved."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const panel = page.locator('aside');
  await panel.getByRole('button', { name: 'Cancel booking' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'You are about to cancel this booking. If the customer has paid, they get all their money back. Are you sure?' }).waitFor();
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await panel.getByText('Approved', { exact: true }).waitFor();
  await panel.getByRole('button', { name: 'Cancel booking' }).waitFor();
}" > /dev/null
test "$(db.sh "select book_status from skp_booking where id = $id1")" = APPROVED

step "Ended trip" "The customer paid and the trip ended yesterday; the owner reloads the conversation and sees no Cancel booking."
dates() { db.sh "update skp_booking set payment_status = '$1', date_from = '$2', date_to = '$3' where id = $id1" > /dev/null; }
dates PAYMENT_CONFIRMED "$(date -d '-3 days' +%F)" "$(date -d '-1 day' +%F)"
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.reload();
  const panel = page.locator('aside');
  await panel.getByText('Payment confirmed', { exact: true }).waitFor();
  await panel.getByRole('link', { name: 'View booking' }).waitFor();
  if (await panel.getByRole('button', { name: 'Cancel booking' }).count()) throw new Error('an ended trip still offers Cancel booking');
}" > /dev/null
dates PAYMENT_PENDING "$(jq -r .from <<< "$first")" "$(jq -r .to <<< "$first")"
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.reload();
  await page.locator('aside').getByRole('button', { name: 'Cancel booking' }).waitFor();
  await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').waitFor({ state: 'detached' });
}" > /dev/null

step "Show failed cancel" "The owner confirms Cancel booking while the backend fails it; an error toast shows and the booking stays approved with Cancel booking."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const panel = page.locator('aside');
  const fail = route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' });
  await page.route('**/api/bookings/$id1/cancel', fail);
  try {
    await panel.getByRole('button', { name: 'Cancel booking' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: 'Confirm' }).click();
    await dialog.waitFor({ state: 'detached' });
    await page.getByRole('alert').filter({ hasText: 'The booking could not be cancelled. Please try again.' }).waitFor();
  } finally {
    await page.unroute('**/api/bookings/$id1/cancel');
  }
  await panel.getByText('Approved', { exact: true }).waitFor();
  await panel.getByRole('button', { name: 'Cancel booking' }).waitFor();
}" > /dev/null
test "$(db.sh "select book_status from skp_booking where id = $id1")" = APPROVED

step "Cancel approved booking" "The owner chooses Cancel booking and confirms; the panel shows Cancelled and no action button, and the booking is stored as cancelled."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const panel = page.locator('aside');
  await panel.getByRole('button', { name: 'Cancel booking' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Confirm' }).click();
  await dialog.waitFor({ state: 'detached' });
  await panel.getByText('Cancelled', { exact: true }).waitFor();
  await panel.getByRole('link', { name: 'View booking' }).waitFor();
  if (await panel.getByRole('button').count()) throw new Error('a cancelled booking still offers an action');
}" > /dev/null
test "$(db.sh "select book_status from skp_booking where id = $id1")" = CANCELED

step "Client sees the status" "The client opens the conversation again; the panel shows Cancelled and no action button."
pw.sh run-code "async page => {
  const info = page.waitForResponse(r => r.url().includes('/api/bookings/$id1/me-info'));
  await page.goto('$WEB/messages/$conv1');
  await info;
  const panel = page.locator('aside');
  await panel.getByText('Cancelled', { exact: true }).waitFor();
  if (await panel.getByRole('button').count()) throw new Error('a client sees action buttons in the booking panel');
}" > /dev/null

step "Open details in dialog" "On a narrower screen the owner opens the pending second booking's conversation; the side panel is hidden and the chat header's Booking button opens the same details with Approve and Reject in a dialog. A failed Reject shows a toast, and closing it keeps the dialog open."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1000, height: 900 });
  await page.goto('$WEB/business/messages/$conv2');
  await page.getByRole('button', { name: 'Booking', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Booking #$id2' }).waitFor();
  await dialog.getByRole('button', { name: 'Approve', exact: true }).waitFor();
  await dialog.getByRole('button', { name: 'Reject', exact: true }).waitFor();
  if (await page.locator('aside').getByRole('heading', { name: 'Booking #$id2' }).isVisible()) throw new Error('the side panel shows on a narrow screen');
  await page.route('**/api/bookings/$id2/reject', route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }));
  try {
    await dialog.getByRole('button', { name: 'Reject', exact: true }).click();
    const confirm = page.getByRole('dialog').filter({ hasText: 'You are about to reject this book request. If the customer has paid, they get all their money back. Are you sure?' });
    await confirm.getByRole('button', { name: 'Confirm' }).click();
    await confirm.waitFor({ state: 'detached' });
    const toast = page.getByRole('alert').filter({ hasText: 'The booking could not be rejected. Please try again.' });
    await toast.waitFor();
    await toast.getByRole('button', { name: 'Close' }).click();
    await toast.waitFor({ state: 'detached' });
    await dialog.getByRole('heading', { name: 'Booking #$id2' }).waitFor();
  } finally {
    await page.unroute('**/api/bookings/$id2/reject');
  }
  await dialog.getByRole('button', { name: 'Close' }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.setViewportSize({ width: 1440, height: 900 });
}" > /dev/null

step "Reject request" "The owner chooses Reject on the second booking; a confirmation with the reject message opens; Confirm shows Rejected and no action button, and the booking is stored as rejected."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const panel = page.locator('aside');
  await panel.getByRole('button', { name: 'Reject', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'You are about to reject this book request. If the customer has paid, they get all their money back. Are you sure?' }).waitFor();
  await dialog.getByRole('button', { name: 'Confirm' }).click();
  await dialog.waitFor({ state: 'detached' });
  await panel.getByText('Rejected', { exact: true }).waitFor();
  await panel.getByRole('link', { name: 'View booking' }).waitFor();
  if (await panel.getByRole('button').count()) throw new Error('a rejected booking still offers an action');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh screenshot --filename="$EVIDENCE/owner-rejected.png" > /dev/null
test "$(db.sh "select book_status from skp_booking where id = $id2")" = REJECTED
