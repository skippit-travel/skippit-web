# Read a customer's request for a Nausys yacht as an admin: what the customer wrote and which charter company to call.
# touches: src/hooks/cms/use-admin-bookings.ts src/utils/vars/commons/http.ts src/components/cms/bookings-table.tsx src/utils/shapes/cms/admin-booking-def.ts src/components/public/book/book-request.tsx src/pages/admin/bookings.tsx
# covers: /admin/bookings, /book/yachts/[id]
# shares: nausys: the days of the Nausys yacht
# expects: the message a customer writes to the charter company goes with the request (book-request.tsx: BookRequest) -> Ask for a yacht
# expects: a request for a yacht from Nausys shows the customer's message and the charter company's name, with its phone and email as links, all in view on a 1280px wide screen (bookings-table.tsx: BookingsTable) -> Read the request
# expects: Approve also says the yacht is booked with its supplier, and when Nausys refuses the page says the supplier did not confirm it and the request stays (use-admin-bookings.ts: useAdminBookings) -> Nausys refuses
# expects: a yacht Nausys only held shows until when the supplier holds it, stays in the Needs action list once the customer paid, and Book with supplier books it after a confirmation (bookings-table.tsx: BookingsTable, SupplierStatus; use-admin-bookings.ts: useAdminBookings) -> Book with supplier
# expects: a canceled booking still booked at Nausys stays in the Needs action list and says to ask the operator (bookings-table.tsx: SupplierStatus) -> Canceled booking
# expects: the search finds a request by its charter company (bookings-table.tsx: BookingsTable) -> Read the request

prefix=verify-adm-yacht-$((EPOCHSECONDS % 100000))
admin=verify-adm-yacht-admin@example.com
customer=$prefix@example.com
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")
message='Hello, we are four friends and would love to visit Paros and Naxos. We land late on Saturday.'
stub=http://$(docker port "$(cat "$VERIFY_RUN_DIR/backend-project")-nausys-stub-1" 8080 | head -1)/stub

cleanup() {
  curl -fsS -X POST "$stub/reset" > /dev/null || true
  db.sh "delete from skp_nausys_reservation where booking_id in (select id from skp_booking where user_fk = (select id from skp_user where email = '$customer'))" > /dev/null || true
  db.sh "delete from skp_booking where user_fk = (select id from skp_user where email = '$customer')" > /dev/null || true
  yacht.sh delete "$prefix" || true
}

step "Ask for a yacht" "The customer opens the request page of the yacht from Nausys, writes to the charter company and sends the request."
trips-settings.sh seasons
account.sh create "$admin" admin Verify Admin > /dev/null
account.sh create "$customer" user Verify Sailor > /dev/null
yacht.sh create "$prefix" > /dev/null
yacht=$(yacht.sh id 'Stub Breeze')
signin.sh "$customer" "/book/yachts/$yacht?from=2027-06-19&to=2027-06-21&guests=4"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Message the charter company', exact: true }).waitFor();
  await page.getByRole('textbox').fill('$message');
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/api/bookings'));
  await page.getByRole('main').getByRole('button', { name: 'Request to book', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('the request answered ' + response.status());
}" > /dev/null
booking=$(db.sh "select b.id from skp_booking b join skp_user u on u.id = b.user_fk where u.email = '$customer'")

step "Read the request" "The admin searches the bookings for the charter company; the request shows the customer's message and the charter company's name, with its phone and email as links."
VERIFY_SESSION=$VERIFY_FEATURE-admin signin.sh "$admin" /admin/bookings
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  $lib
  await search(page, 'Stub Charter');
  const row = rowById(page, $booking);
  await row.waitFor();
  const table = await page.locator('table').evaluate(el => ({ needs: el.scrollWidth, has: el.parentElement.clientWidth }));
  if (table.needs > table.has) throw new Error('the table is cut off: it needs ' + table.needs + 'px and has ' + table.has);
  return { row: await texts(row), links: await row.getByRole('link').evaluateAll(links => links.map(link => link.getAttribute('href'))) };
}" > "$EVIDENCE/request.json"
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/request.png" > /dev/null
jq -e --arg message "“$message”" '(.row[1] | contains($message))
  and (.row[2] | split("\n") | map(select(. != "")))[1:] == ["Stub Charter", "+30 210 000 1001", "bookings-1001@example.test"]
  and .links == ["tel:+30 210 000 1001", "mailto:bookings-1001@example.test"]' "$EVIDENCE/request.json" > /dev/null

on_page() {
  VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
    $lib
    const row = rowById(page, $booking);
    const press = name => row.getByRole('button', { name, exact: true }).click();
    const confirmation = text => page.getByRole('dialog').getByRole('heading', { name: text, exact: true }).waitFor();
    $1
  }"
}

step "Nausys refuses" "The customer gives a card. Nausys refuses to hold the yacht: after a confirmation that says the yacht is booked with its supplier, the page says the supplier did not confirm it, and the request stays pending and unpaid."
api.sh --as "$customer" POST "/api/payments/braintree/checkout?bookingId=$booking&nonce=verify-fake-nonce" > /dev/null
total=$(db.sh "select total from skp_booking where id = $booking" | LC_ALL=C awk '{ printf "€%.2f", $1 / 100 }')
curl -fsS -X POST "$stub/fail/booking/v6/createOption" > /dev/null
on_page "
  await press('Approve');
  await confirmation('Approve booking #$booking and charge $total to the customer’s card? The yacht is then booked with its supplier, and only the operator can cancel that.');
  await confirmDialog(page, 'Confirm');
  await page.getByRole('alert').filter({ hasText: 'The supplier did not confirm the yacht for these dates at this price. Try again, or ask the operator.' }).waitFor();
  await row.getByRole('button', { name: 'Approve', exact: true }).waitFor();
" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/refused.png" > /dev/null
test "$(db.sh "select book_status from skp_booking where id = $booking")" = APPROVAL_PENDING

step "Book with supplier" "Nausys holds the yacht but does not book it: the approved and paid booking stays in the Needs action list and shows until when the supplier holds the yacht. The admin chooses Book with supplier, and the list says it is booked."
curl -fsS -X POST "$stub/pass/booking/v6/createOption" > /dev/null
curl -fsS -X POST "$stub/fail/booking/v6/createBooking" > /dev/null
on_page "
  await press('Approve');
  await confirmDialog(page, 'Confirm');
  await row.getByText(/^Held with the supplier \\(#[0-9]+\\) until 01.06.2027 23:59\$/).waitFor();
  await row.getByText('Payment confirmed').waitFor();
" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/held.png" > /dev/null
curl -fsS -X POST "$stub/pass/booking/v6/createBooking" > /dev/null
on_page "
  await press('Book with supplier');
  await confirmation('Book the yacht of booking #$booking with its supplier? Only the operator can cancel that.');
  await confirmDialog(page, 'Confirm');
  await row.waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await row.getByText(/^Booked with the supplier \\(#[0-9]+\\)\$/).waitFor();
  const table = await page.locator('table').evaluate(el => ({ needs: el.scrollWidth, has: el.parentElement.clientWidth }));
  if (table.needs > table.has) throw new Error('the table is cut off: it needs ' + table.needs + 'px and has ' + table.has);
" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/booked.png" > /dev/null

step "Canceled booking" "The admin cancels the booking; the Needs action list says it is still booked with the supplier and to ask the operator to cancel it."
api.sh --as "$admin" PUT "/api/bookings/$booking/cancel" > /dev/null
on_page "
  await page.reload();
  await search(page, 'Stub Charter');
  await row.getByText(/^Still booked with the supplier \\(#[0-9]+\\)\. Ask the operator to cancel it\.\$/).waitFor();
" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/canceled.png" > /dev/null
