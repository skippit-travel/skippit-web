# Read a customer's request for a Nausys yacht as an admin: what the customer wrote and which charter company to call.
# touches: src/hooks/cms/use-admin-bookings.ts src/utils/vars/commons/http.ts src/components/cms/bookings-table.tsx src/utils/shapes/cms/admin-booking-def.ts src/components/public/book/book-request.tsx src/pages/admin/bookings.tsx
# covers: /admin/bookings, /book/yachts/[id]
# shares: nausys: the days of the Nausys yacht
# expects: the message a customer writes to the charter company goes with the request (book-request.tsx: BookRequest) -> Ask for a yacht
# expects: a request for a yacht from Nausys shows the customer's message and the charter company's name, with its phone and email as links, all in view on a 1280px wide screen (bookings-table.tsx: BookingsTable) -> Read the request
# expects: Approve also says the yacht is booked with its supplier (use-admin-bookings.ts: confirmation) -> Nausys refuses, Nausys books
# expects: when Nausys refuses the yacht, the booking closes and its row shows that the supplier booking failed with the task (bookings-table.tsx: SupplierProgress) -> Nausys refuses
# expects: approving a paid request books the yacht with Nausys and the row shows it booked with the supplier and its reference (bookings-table.tsx: SupplierProgress) -> Nausys books
# expects: a canceled booking still booked at Nausys stays in the Needs action list and says the operator must cancel it at the supplier (bookings-table.tsx: SupplierProgress, BookingsTable) -> Canceled booking
# expects: the search finds a request by its charter company (bookings-table.tsx: BookingsTable) -> Read the request

prefix=verify-adm-yacht-$((EPOCHSECONDS % 100000))
admin=verify-adm-yacht-admin@example.com
customer=$prefix@example.com
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")
message='Hello, we are four friends and would love to visit Paros and Naxos. We land late on Saturday.'
mine="select id from skp_booking where user_fk = (select id from skp_user where email = '$customer')"

cleanup() {
  nausys-stub.sh post reset > /dev/null || true
  db.sh "delete from skp_supplier_operation where booking_fk in ($mine); delete from skp_nausys_reservation where booking_id in ($mine); delete from skp_booking where id in ($mine)" > /dev/null || true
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

step "Nausys refuses" "The customer gives a card. Nausys refuses to hold the yacht: after a confirmation that says the yacht is booked with its supplier, the booking closes, the card is not charged, and its row under All says the supplier booking failed with the task."
api.sh --as "$customer" POST "/api/payments/braintree/checkout?bookingId=$booking&nonce=stub-tx-$prefix-1" > /dev/null
total=$(db.sh "select total from skp_booking where id = $booking" | LC_ALL=C awk '{ printf "€%.2f", $1 / 100 }')
nausys-stub.sh post fail/booking/v6/createOption > /dev/null
on_page "
  await press('Approve');
  await confirmation('Approve booking #$booking and charge $total to the customer’s card? The yacht is then booked with its supplier, and only the operator can cancel that.');
  await confirmDialog(page, 'Confirm');
" > /dev/null
closed() { test "$(db.sh "select book_status || '|' || coalesce(supplier_status, '-') from skp_booking where id = $booking")" = "CANCELED|FAILED"; }
wait_for 20 closed
on_page "
  await page.reload();
  await search(page, 'Stub Charter');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await row.getByText(/^Supplier booking failed/).waitFor();
  await row.getByText(/refused/).waitFor();
" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/refused.png" > /dev/null
nausys-stub.sh post pass/booking/v6/createOption > /dev/null

step "Nausys books" "A second paid request for 26 June - 3 July is approved after the confirmation; Nausys holds and books the yacht, the card is charged, and the row shows it booked with the supplier."
quote=$(yacht.sh quote "$customer" "$yacht" 2027-06-26 2027-07-03 4)
second=$(api.sh --as "$customer" POST /api/bookings "$(jq -nc --argjson p "$yacht" --arg q "$quote" '{product: $p, from: "2027-06-26", to: "2027-07-03", guests: 4, quote: $q}')" | jq -er .bookingId)
api.sh --as "$customer" POST "/api/payments/braintree/checkout?bookingId=$second&nonce=stub-tx-$prefix-2" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  $lib
  await page.reload();
  await search(page, 'Stub Charter');
  await page.getByRole('button', { name: 'Needs action', exact: true }).click();
  const row = rowById(page, $second);
  await row.getByRole('button', { name: 'Approve', exact: true }).click();
  await confirmDialog(page, 'Confirm');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await row.getByText(/^Booked with the supplier #/).waitFor();
  const table = await page.locator('table').evaluate(el => ({ needs: el.scrollWidth, has: el.parentElement.clientWidth }));
  if (table.needs > table.has) throw new Error('the table is cut off: it needs ' + table.needs + 'px and has ' + table.has);
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/booked.png" > /dev/null
test "$(db.sh "select book_status || '|' || payment_status || '|' || supplier_status from skp_booking where id = $second")" = "APPROVED|PAYMENT_CONFIRMED|CONFIRMED"

step "Canceled booking" "The admin cancels the booked request; the Needs action list says the operator must cancel it at the supplier."
api.sh --as "$admin" PUT "/api/bookings/$second/cancel" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  $lib
  await page.reload();
  await search(page, 'Stub Charter');
  const row = rowById(page, $second);
  await row.getByText(/^Operator must cancel at the supplier/).waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/canceled.png" > /dev/null
