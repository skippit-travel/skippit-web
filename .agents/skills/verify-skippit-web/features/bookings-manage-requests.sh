# A skipper's owner reviews booking requests on /business/bookings: filter them, load more, approve or reject with a confirmation.
# touches: src/components/bookings/list/booking-day.tsx src/components/bookings/list/booking-filters.tsx src/components/bookings/list/bookings-status.tsx src/components/bookings/list/business-booking-teaser.tsx src/components/bookings/list/business-bookings-list.tsx src/hooks/booking/use-business-bookings.ts src/pages/business/bookings/index.tsx
# covers: /business/bookings
# expects: the page opens on the Pending approval filter with that button pressed and lists the pending requests, ten to a page (use-business-bookings.ts: useBusinessBookings; business-bookings-list.tsx: BusinessBookingsList; bookings/index.tsx: BusinessBookingsPage) -> Open pending list
# expects: Show more appears while another page exists, loads it and then disappears (business-bookings-list.tsx: BusinessBookingsList; use-business-bookings.ts: useBusinessBookings) -> Open pending list, Show more
# expects: a request shows the client's name linked to the booking, the product name, the dates, the guests (singular and plural), the book and payment status badges, the total and the #id link (business-booking-teaser.tsx: BusinessBookingTeaser) -> Read teaser
# expects: Approve and Reject buttons show only on a request that awaits approval (business-booking-teaser.tsx: BusinessBookingTeaser) -> Open pending list, Filter upcoming
# expects: Approve asks for confirmation with the approve message (business-bookings-list.tsx: BusinessBookingsList, confirm) -> Cancel approve
# expects: Cancel in the confirmation closes it and leaves the request pending (business-bookings-list.tsx: confirm) -> Cancel approve
# expects: an approve the backend fails shows "The booking could not be approved. Please try again." and leaves the request pending (use-business-bookings.ts: onApprove; business-bookings-list.tsx: confirm) -> Show failed approve and reject
# expects: a reject the backend fails shows "The booking could not be rejected. Please try again." and leaves the request pending (use-business-bookings.ts: onReject; business-bookings-list.tsx: confirm) -> Show failed approve and reject
# expects: approved requests appear in the upcoming departures preview below the pending list (business-bookings-list.tsx: BusinessBookingsList) -> Approve request
# expects: Confirming Approve stores the booking as APPROVED and drops it from the pending list (use-business-bookings.ts: onApprove; bookings/index.tsx: onApprove) -> Approve request
# expects: approving a request emails the client (use-business-bookings.ts: onApprove) -> Approve request
# expects: Reject asks for confirmation with the reject message (business-bookings-list.tsx: BusinessBookingsList, confirm) -> Reject request
# expects: Confirming Reject stores the booking as REJECTED and drops it from the pending list (use-business-bookings.ts: onReject; bookings/index.tsx: onReject) -> Reject request
# expects: rejecting a request emails the client (use-business-bookings.ts: onReject) -> Reject request
# expects: the Upcoming filter lists approved requests that start after today, marks its button pressed and leaves out the rejected one (use-business-bookings.ts: onFilterChange; bookings/index.tsx: onFilterChange) -> Filter upcoming
# expects: a filter with no booking shows the Nothing to show empty state and no Show more (business-bookings-list.tsx: BusinessBookingsList) -> Filter current
# expects: the Currently on trip filter lists an approved booking that checks in today and checks out tomorrow (use-business-bookings.ts: onFilterChange) -> Current trip
# expects: the All filter lists every booking whatever its status, ten to a page (use-business-bookings.ts: onFilterChange; business-bookings-list.tsx: BusinessBookingsList) -> Filter all

marina=$(place.sh ref 'Olympic Marina')
prefix=verify-bookings-manage-$((EPOCHSECONDS % 100000))
owner=$prefix-owner@example.com
client=$prefix-client@example.com

cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }

dates_of() {
  local from to
  read -r from to < <(api.sh --as "$owner" GET "/api/business/bookings/$1" | jq -r '"\(.from) \(.to)"')
  echo "$(LC_ALL=C date -d "$from" '+%-d %b') – $(LC_ALL=C date -d "$to" '+%-d %b %Y')"
}
total_of() { api.sh --as "$owner" GET "/api/business/bookings/$1" | jq -r '.offer.total as $t | "€\($t / 100 | floor).\(("0" + ($t % 100 | tostring))[-2:])"'; }
status_is() { api.sh --as "$owner" GET "/api/business/bookings/$1" | jq -e --arg s "$2" '.bookStatus == $s' > /dev/null; }
mail_above() { test "$(mail.sh count "$client")" -gt "$1"; }

step "Open pending list" "The owner of a listing with eleven pending requests opens /business/bookings; Pending approval is pressed and ten requests show, each with Approve and Reject, and Show more."
first=$(booking.sh create "$prefix")
skipper_id=$(jq -r .skipperId <<< "$first")
start=$(jq -r .from <<< "$first")
ids=("$(jq -r .bookingId <<< "$first")")
for offset in $(seq 1 10); do
  from=$(date -d "$start + $offset days" +%F)
  to=$(date -d "$from + 1 day" +%F)
  guests=2
  ((offset == 1)) && guests=1
  body=$(jq -nc --argjson p "$skipper_id" --arg f "$from" --arg t "$to" --argjson g "$guests" --arg m "$prefix-$offset" --arg d "$marina" '{product: $p, from: $f, to: $t, guests: $g, departure: $d, message: $m}')
  ids+=("$(api.sh --as "$client" POST /api/bookings "$body" | jq -er .bookingId)")
done
approve_id=${ids[0]} reject_id=${ids[1]} pending_id=${ids[2]}
signin.sh "$owner" /business/bookings
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Pending approval', pressed: true }).waitFor();
  await page.waitForFunction(() => document.querySelectorAll('article').length === 10);
  await page.getByRole('button', { name: 'Show more' }).waitFor();
  const approve = await page.getByRole('button', { name: 'Approve' }).count();
  const reject = await page.getByRole('button', { name: 'Reject' }).count();
  if (approve !== 10 || reject !== 10) throw new Error('expected 10 Approve and 10 Reject buttons, got ' + approve + ' and ' + reject);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/pending-list.png" > /dev/null

step "Show more" "Choose Show more; the eleventh request appears and Show more goes away."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Show more' }).click();
  await page.waitForFunction(() => document.querySelectorAll('article').length === 11);
  await page.getByRole('button', { name: 'Show more' }).waitFor({ state: 'detached' });
}" > /dev/null

dates_approve=$(dates_of "$approve_id") total_approve=$(total_of "$approve_id")
dates_reject=$(dates_of "$reject_id") total_reject=$(total_of "$reject_id")

step "Read teaser" "A request shows the client's name linked to its booking, product, dates, guests, status badges, total and #id; one guest reads singular."
pw.sh run-code "async page => {
  const card = id => page.locator('article').filter({ has: page.getByRole('link', { name: '#' + id, exact: true }) });
  const check = async (id, parts) => {
    const c = card(id);
    await c.waitFor();
    const text = await c.innerText();
    for (const part of parts) if (!text.includes(part)) throw new Error('request ' + id + ' lacks \"' + part + '\" in: ' + text);
    for (const link of [c.getByRole('link', { name: 'Verify C.' }), c.getByRole('link', { name: '#' + id, exact: true })]) {
      const href = await link.getAttribute('href');
      if (href !== '/business/bookings/' + id) throw new Error('link of ' + id + ' goes to ' + href);
    }
  };
  await check($approve_id, ['Verify C.', '$prefix v. · $dates_approve · 2 guests', 'Pending approval', 'Pending payment', '$total_approve', '#$approve_id']);
  await check($reject_id, ['$prefix v. · $dates_reject · 1 guest', '$total_reject']);
  if ((await card($reject_id).innerText()).includes('1 guests')) throw new Error('one guest reads plural');
}" > /dev/null

step "Cancel approve" "Choose Approve on a request; a dialog asks to confirm approving; Cancel closes it and the request stays pending."
pw.sh run-code "async page => {
  const card = id => page.locator('article').filter({ has: page.getByRole('link', { name: '#' + id, exact: true }) });
  await card($approve_id).getByRole('button', { name: 'Approve' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'You are about to approve this book request. Are you sure?' }).waitFor();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await dialog.waitFor({ state: 'detached' });
  await card($approve_id).getByRole('button', { name: 'Approve' }).waitFor();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}" > /dev/null
status_is "$approve_id" APPROVAL_PENDING

step "Show failed approve and reject" "Confirm Approve, then Reject, on a request while the backend fails both; each shows its error toast, the request stays in the list and stays pending."
pw.sh run-code "async page => {
  const card = id => page.locator('article').filter({ has: page.getByRole('link', { name: '#' + id, exact: true }) });
  const fail = route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' });
  await page.route(/[/]api[/]bookings[/][0-9]+[/](approve|reject)\$/, fail);
  try {
    for (const [button, message] of [['Approve', 'The booking could not be approved. Please try again.'], ['Reject', 'The booking could not be rejected. Please try again.']]) {
      await card($approve_id).getByRole('button', { name: button }).click();
      const dialog = page.getByRole('dialog');
      await dialog.getByRole('button', { name: 'Confirm' }).click();
      await dialog.waitFor({ state: 'detached' });
      await page.getByRole('alert').filter({ hasText: message }).waitFor();
      await card($approve_id).getByRole('button', { name: button }).waitFor();
    }
  } finally {
    await page.unroute(/[/]api[/]bookings[/][0-9]+[/](approve|reject)\$/);
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/approve-failed.png" > /dev/null
status_is "$approve_id" APPROVAL_PENDING

step "Approve request" "Choose Approve and Confirm; the request leaves the pending list, the booking is APPROVED and the client gets an email."
mails=$(mail.sh count "$client")
pw.sh run-code "async page => {
  const card = id => page.locator('main section').first().locator('article').filter({ has: page.getByRole('link', { name: '#' + id, exact: true }) });
  await card($approve_id).getByRole('button', { name: 'Approve' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Confirm' }).click();
  await dialog.waitFor({ state: 'detached' });
  await card($reject_id).waitFor();
  await card($approve_id).waitFor({ state: 'detached' });
  const upcoming = page.locator('main section').filter({ has: page.getByRole('heading', { name: 'Upcoming departures' }) });
  await upcoming.getByRole('link', { name: '#$approve_id', exact: true }).waitFor();
  await page.waitForFunction(() => document.querySelector('main section').querySelectorAll('article').length === 10);
}" > /dev/null
status_is "$approve_id" APPROVED
wait_for 20 mail_above "$mails"
mail.sh text "$client" | tee "$EVIDENCE/approve-mail.txt" | grep -qi 'approved'

step "Reject request" "Choose Reject on another request; the dialog asks to confirm rejecting; Confirm removes it from the list, the booking is REJECTED and the client gets an email."
mails=$(mail.sh count "$client")
pw.sh run-code "async page => {
  const card = id => page.locator('main section').first().locator('article').filter({ has: page.getByRole('link', { name: '#' + id, exact: true }) });
  await card($reject_id).getByRole('button', { name: 'Reject' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'You are about to reject this book request. If the customer has paid, they get all their money back. Are you sure?' }).waitFor();
  await dialog.getByRole('button', { name: 'Confirm' }).click();
  await dialog.waitFor({ state: 'detached' });
  await card($pending_id).waitFor();
  await card($reject_id).waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.querySelector('main section').querySelectorAll('article').length === 9);
}" > /dev/null
status_is "$reject_id" REJECTED
wait_for 20 mail_above "$mails"
mail.sh text "$client" | tee "$EVIDENCE/reject-mail.txt" | grep -qi "rejected"

step "Filter upcoming" "Choose Upcoming; the button is pressed and only the approved request shows, with no Approve or Reject buttons."
pw.sh run-code "async page => {
  const card = id => page.locator('article').filter({ has: page.getByRole('link', { name: '#' + id, exact: true }) });
  await page.getByRole('button', { name: 'Upcoming' }).click();
  await page.getByRole('button', { name: 'Upcoming', pressed: true }).waitFor();
  await page.getByRole('button', { name: 'Pending approval', pressed: false }).waitFor();
  await card($approve_id).waitFor();
  await page.waitForFunction(() => document.querySelectorAll('article').length === 1);
  if (!(await card($approve_id).innerText()).includes('Approved')) throw new Error('the upcoming request is not badged Approved');
  const buttons = await page.getByRole('button', { name: /^(Approve|Reject)\$/ }).count();
  if (buttons !== 0) throw new Error('an approved request shows ' + buttons + ' Approve or Reject buttons');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/upcoming.png" > /dev/null

step "Filter current" "Choose Currently on trip; no booking is on a trip today, so Nothing to show appears with no requests and no Show more."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Currently on trip' }).click();
  await page.getByRole('button', { name: 'Currently on trip', pressed: true }).waitFor();
  await page.getByText('Nothing to show', { exact: true }).waitFor();
  await page.waitForFunction(() => document.querySelectorAll('article').length === 0);
  await page.getByRole('button', { name: 'Show more' }).waitFor({ state: 'detached' });
}" > /dev/null

step "Current trip" "Move the approved booking to check in today and check out tomorrow, reload and choose Currently on trip; that booking shows."
today=$(TZ=Europe/Athens date +%F) tomorrow=$(TZ=Europe/Athens date -d tomorrow +%F)
db.sh "update skp_booking set date_from = '$today', date_to = '$tomorrow' where id = $approve_id" > /dev/null
pw.sh run-code "async page => {
  const card = id => page.locator('article').filter({ has: page.getByRole('link', { name: '#' + id, exact: true }) });
  await page.reload();
  await page.getByRole('button', { name: 'Pending approval', pressed: true }).waitFor();
  await page.getByRole('button', { name: 'Currently on trip' }).click();
  await card($approve_id).waitFor();
  await page.waitForFunction(() => document.querySelectorAll('article').length === 1);
  await page.getByText('Nothing to show', { exact: true }).waitFor({ state: 'detached' });
}" > /dev/null

step "Filter all" "Choose All; ten bookings show and Show more loads the eleventh, among them one Approved and one Rejected."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'All' }).click();
  await page.getByRole('button', { name: 'All', pressed: true }).waitFor();
  await page.waitForFunction(() => document.querySelectorAll('article').length === 10);
  await page.getByRole('button', { name: 'Show more' }).click();
  await page.waitForFunction(() => document.querySelectorAll('article').length === 11);
  await page.getByRole('button', { name: 'Show more' }).waitFor({ state: 'detached' });
  const text = await page.locator('main').innerText();
  for (const badge of ['Approved', 'Rejected', 'Pending approval']) if (!text.includes(badge)) throw new Error('All does not list a booking badged ' + badge);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/all.png" > /dev/null
