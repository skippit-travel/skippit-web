# Approve and reject customers' bookings as an admin, which for yachts nobody else can do.
# touches: src/pages/admin/bookings.tsx src/components/cms/bookings-table.tsx src/hooks/cms/use-admin-bookings.ts src/utils/shapes/cms/admin-booking-def.ts src/components/layout/cms/aside-cms.tsx
# covers: /admin/bookings
# expects: the admin menu's Bookings link opens the bookings page (bookings.tsx: AdminBookingsPage; aside-cms.tsx: AsideCms) -> Open bookings
# expects: the page opens on the bookings that await approval, each with its customer's name and email, yacht, dates, guests, total, status and payment, and the buttons Approve and Reject, all in view on a 1280px wide screen (bookings-table.tsx: BookingsTable) -> Open bookings
# expects: a customer's card that approval would charge shows as Card authorised (bookings-table.tsx: BookingsTable) -> Open bookings
# expects: Approve asks for confirmation and names the amount charged to an authorised card (use-admin-bookings.ts: useAdminBookings, paymentOf) -> Cancel approve
# expects: Cancel in the confirmation leaves the booking pending (use-admin-bookings.ts: useAdminBookings) -> Cancel approve
# expects: confirming Approve approves the booking, charges the card, emails the customer and drops the booking from the pending list (use-admin-bookings.ts: useAdminBookings; use-admin-bookings.ts: onApprove) -> Approve
# expects: the confirmation says the customer gave no card yet, and approving then charges nothing (use-admin-bookings.ts: paymentOf) -> Approve without a card
# expects: the confirmation names the charge when the customer gave a card after the page loaded (use-admin-bookings.ts: useAdminBookings) -> Card given later
# expects: the confirmations say a customer already paid, and that rejecting gives the money back (use-admin-bookings.ts: paymentOf) -> Paid booking
# expects: confirming Reject rejects the booking, leaves the card uncharged and emails the customer (use-admin-bookings.ts: useAdminBookings; use-admin-bookings.ts: onReject) -> Reject
# expects: approving or rejecting a booking someone else handled meanwhile says so (use-admin-bookings.ts: useAdminBookings) -> Handled meanwhile
# expects: an approve or a reject the backend fails says to try again and leaves the booking pending (use-admin-bookings.ts: useAdminBookings) -> Backend failure
# expects: All adds the handled bookings with their status and payment, without buttons (bookings-table.tsx: BookingsTable) -> Show all
# expects: a customer cannot open the page (bookings.tsx: AdminBookingsPage) -> Refuse a customer
# expects: a supplier-booked booking shows its progress, the supplier's reference, the staff task, the deadline and when it was last checked, and no button books it with the supplier (bookings-table.tsx: SupplierProgress, BookingsTable) -> Supplier progress
# expects: the pending list also lists bookings whose supplier progress needs staff (bookings-table.tsx: BookingsTable) -> Supplier progress
# expects: Check with supplier asks for confirmation, cancelling sends nothing, and confirming checks the booking with the supplier and shows the new progress (bookings-table.tsx: allows; use-admin-bookings.ts: onCheckSupplier) -> Check with supplier
# expects: a booking the supplier shows as booked or released offers no check (bookings-table.tsx: allows) -> Check with supplier, Operator canceled
# expects: a canceled booking the operator must cancel at the supplier offers Operator canceled, which asks for confirmation and records the acknowledgement, after which the status is no longer marked for staff (bookings-table.tsx: allows, waitsForStaff; use-admin-bookings.ts: onAcknowledgeCancellation) -> Operator canceled
# expects: each row offers only the buttons of the actions the server lists for it, whatever its status (bookings-table.tsx: allows, BookingsTable) -> Server actions
# expects: an open booking whose payment failed at settlement is on the pending list, marked Payment failed, and once canceled only under All (bookings-table.tsx: hasFailedPayment, isOpen, BookingsTable) -> Payment failed
# shares: nausys: the Nausys stub's reservations and the days of Stub Gale; the platform high season dates, set when missing

prefix=verify-adm-book-$((EPOCHSECONDS % 100000))
admin=verify-adm-book-admin@example.com
customer=$prefix@example.com
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")

mine="select b.id from skp_booking b join skp_user u on u.id = b.user_fk where u.email = '$customer'"
cleanup() {
  nausys-stub.sh post reset > /dev/null || true
  db.sh "delete from skp_supplier_operation where booking_fk in ($mine); delete from skp_nausys_reservation where booking_id in ($mine)" > /dev/null || true
  db.sh "delete from skp_booking where id in ($mine)" > /dev/null || true
  db.sh "delete from skp_booking where product_fk = (select y.id from skp_yacht y join skp_vessel v on v.id = y.vessel_fk where v.name = '$prefix' and y.is_current)" > /dev/null || true
  yacht.sh delete "$prefix" || true
}
book() { api.sh --as "$customer" POST /api/bookings "$(jq -nc --argjson p "$yacht" --arg f "$1" --arg t "$2" --arg q "$(yacht.sh quote "$customer" "$yacht" "$1" "$2" 3)" '{product: $p, from: $f, to: $t, guests: 3, quote: $q}')" | jq -er .bookingId; }
pay() { api.sh --as "$customer" POST "/api/payments/braintree/checkout?bookingId=$1&nonce=verify-fake-nonce" > /dev/null; }
stored() { db.sh "select book_status, payment_status from skp_booking where id = $1" | tr '\t' ' '; }
total() { db.sh "select total from skp_booking where id = $1" | LC_ALL=C awk '{ printf "€%.2f", $1 / 100 }'; }
mail_above() { test "$(mail.sh count "$customer")" -gt "$1"; }
on_page() {
  pw.sh run-code "async page => {
    $lib
    const confirmation = async text => {
      const dialog = page.getByRole('dialog');
      await dialog.getByRole('heading', { name: text, exact: true }).waitFor();
      return dialog;
    };
    const press = (id, name) => rowById(page, id).getByRole('button', { name, exact: true }).click();
    const shown = async () => (await page.locator('tbody tr td:first-child').allInnerTexts()).join();
    $1
  }"
}

step "Open bookings" "From the admin menu open Bookings; it shows the pending bookings, and the row of a booking with a card shows every detail and the buttons Approve and Reject."
trips-settings.sh seasons
account.sh create "$admin" admin Verify Admin > /dev/null
account.sh create "$customer" user Verify Sailor > /dev/null
yacht=$(yacht.sh create "$prefix" | jq -er .yachtId)
charged=$(book 2027-06-05 2027-06-07)
no_card=$(book 2027-06-07 2027-06-09)
later=$(book 2027-06-09 2027-06-11)
paid=$(book 2027-06-11 2027-06-13)
rejected=$(book 2027-06-13 2027-06-15)
pay "$charged"
pay "$rejected"
db.sh "update skp_booking set payment_status = 'PAYMENT_CONFIRMED' where id = $paid" > /dev/null
signin.sh "$admin" /admin
on_page "
  await page.getByRole('navigation', { name: 'Admin', exact: true }).getByRole('link', { name: 'Bookings', exact: true }).click();
  await page.waitForURL('**/admin/bookings');
  await page.getByRole('heading', { level: 1, name: 'Bookings', exact: true }).waitFor();
  await page.getByRole('button', { name: 'Needs action', pressed: true }).waitFor();
  await search(page, '$prefix');
  await rowById(page, $rejected).waitFor();
  const table = await page.locator('table').evaluate(el => ({ needs: el.scrollWidth, has: el.parentElement.clientWidth }));
  if (table.needs > table.has) throw new Error('the table is cut off: it needs ' + table.needs + 'px and has ' + table.has);
  return { row: await texts(rowById(page, $charged)), noCard: (await texts(rowById(page, $no_card)))[5], ids: await shown() };
" > "$EVIDENCE/pending.json"
pw.sh screenshot --filename="$EVIDENCE/pending.png" > /dev/null
jq -e --arg id "$charged" --arg customer "$customer" --arg yacht "$prefix" --arg total "$(total "$charged")" --arg ids "$charged,$no_card,$later,$paid,$rejected" '
  def lines: split("\n") | map(select(. != ""));
  .row[0] == $id and (.row[1] | lines) == ["Verify Sailor", $customer] and .row[2] == ($yacht + ", Olympic Marina") and (.row[3] | lines) == ["5 Jun – 7 Jun 2027", "3 guests"]
  and .row[4] == $total and (.row[5] | lines) == ["Pending approval", "Card authorised"] and (.row[6] | test("Approve\\s+Reject"))
  and (.noCard | lines) == ["Pending approval", "Pending payment"] and .ids == $ids' "$EVIDENCE/pending.json" > /dev/null

step "Cancel approve" "Choose Approve on the booking with a card; the confirmation names the amount charged. Cancel leaves the booking pending."
on_page "
  await press($charged, 'Approve');
  const dialog = await confirmation('Approve booking #$charged and charge $(total "$charged") to the customer’s card?');
  await page.screenshot({ path: '$EVIDENCE/approve-confirm.png' });
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await rowById(page, $charged).getByRole('button', { name: 'Approve' }).waitFor();
" > /dev/null
test "$(stored "$charged")" = "APPROVAL_PENDING PAYMENT_PENDING"

step "Approve" "Choose Approve and Confirm; the booking leaves the pending list, is stored approved and paid, and the customer gets the email."
mails=$(mail.sh count "$customer")
on_page "
  await press($charged, 'Approve');
  await confirmDialog(page, 'Confirm');
  await rowById(page, $charged).waitFor({ state: 'detached' });
  await rowById(page, $no_card).waitFor();
" > /dev/null
test "$(stored "$charged")" = "APPROVED PAYMENT_CONFIRMED"
wait_for 20 mail_above "$mails"
mail.sh text "$customer" | tee "$EVIDENCE/approve-mail.txt" | grep -qi approved

step "Approve without a card" "Choose Approve on a booking without a card; the confirmation says so, and Confirm approves it and leaves it unpaid."
on_page "
  await press($no_card, 'Approve');
  await confirmation('Approve booking #$no_card? The customer has not given a card yet.');
  await confirmDialog(page, 'Confirm');
  await rowById(page, $no_card).waitFor({ state: 'detached' });
  await rowById(page, $later).waitFor();
" > /dev/null
test "$(stored "$no_card")" = "APPROVED PAYMENT_PENDING"

step "Card given later" "While the page still shows the booking without a card, the customer gives one; Approve then asks to charge it."
pay "$later"
on_page "
  if (!(await texts(rowById(page, $later)))[5].includes('Pending payment')) throw new Error('the page already knows about the card');
  await press($later, 'Approve');
  await confirmation('Approve booking #$later and charge $(total "$later") to the customer’s card?');
  await confirmDialog(page, 'Cancel');
" > /dev/null

step "Paid booking" "On a paid booking, Approve asks with the note that the customer already paid, and Reject with the amount they get back."
on_page "
  await press($paid, 'Approve');
  await confirmation('Approve booking #$paid? The customer has already paid.');
  await confirmDialog(page, 'Cancel');
  await press($paid, 'Reject');
  await confirmation('Reject booking #$paid? The customer has already paid and gets $(total "$paid") back.');
  await confirmDialog(page, 'Cancel');
" > /dev/null
test "$(stored "$paid")" = "APPROVAL_PENDING PAYMENT_CONFIRMED"

step "Reject" "Choose Reject on a booking with a card and Confirm; it leaves the pending list, is stored rejected and unpaid, and the customer gets the email."
mails=$(mail.sh count "$customer")
on_page "
  await press($rejected, 'Reject');
  await confirmation('Reject booking #$rejected? The customer’s card is not charged.');
  await confirmDialog(page, 'Confirm');
  await rowById(page, $rejected).waitFor({ state: 'detached' });
  await rowById(page, $paid).waitFor();
" > /dev/null
test "$(stored "$rejected")" = "REJECTED PAYMENT_PENDING"
wait_for 20 mail_above "$mails"
mail.sh text "$customer" | tee "$EVIDENCE/reject-mail.txt" | grep -qi rejected

step "Backend failure" "Confirm Approve, then Reject, while the backend fails; each says to try again and the booking stays pending."
on_page "
  const fail = route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' });
  await page.route(/[/]api[/]bookings[/][0-9]+[/](approve|reject)\$/, fail);
  try {
    for (const [button, message] of [['Approve', 'The booking could not be approved. Please try again.'], ['Reject', 'The booking could not be rejected. Please try again.']]) {
      await press($paid, button);
      await confirmDialog(page, 'Confirm');
      await page.getByRole('alert').filter({ hasText: message }).waitFor();
    }
  } finally {
    await page.unroute(/[/]api[/]bookings[/][0-9]+[/](approve|reject)\$/);
  }
  await rowById(page, $paid).getByRole('button', { name: 'Approve' }).waitFor();
" > /dev/null
test "$(stored "$paid")" = "APPROVAL_PENDING PAYMENT_CONFIRMED"

step "Payment failed" "The bank refuses the payment of an approved booking; the pending list shows it as Payment failed in the error color. Once it is canceled, only All shows it."
failed=$(book 2027-06-15 2027-06-17)
db.sh "update skp_booking set book_status = 'APPROVED', payment_status = 'PAYMENT_FAILED' where id = $failed" > /dev/null
on_page "
  await page.reload();
  await search(page, '$prefix');
  const label = rowById(page, $failed).getByText('Payment failed', { exact: true });
  await label.waitFor();
  if (!/text-danger/.test(await label.getAttribute('class'))) throw new Error('a failed payment is not marked');
" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/admin-bookings-payment-failed.png" > /dev/null
db.sh "update skp_booking set book_status = 'CANCELED' where id = $failed" > /dev/null
on_page "
  await page.reload();
  await search(page, '$prefix');
  await rowById(page, $paid).waitFor();
  if (await rowById(page, $failed).count()) throw new Error('a canceled booking still needs action');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await rowById(page, $failed).getByText('Payment failed', { exact: true }).waitFor();
" > /dev/null

step "Server actions" "The server lists Approve and Reject for the pending paid booking. With the list answered as if the server allowed only Reject on it, the All view shows its row with only Reject though it is still pending; with the real answer both are back."
api.sh --as "$admin" GET /api/admin/bookings | jq -e --argjson id "$paid" '.[] | select(.id == $id) | .bookStatus == "APPROVAL_PENDING" and .actions == ["APPROVE", "REJECT"]' > /dev/null
on_page "
  const narrowed = async route => {
    const response = await route.fetch();
    const rows = await response.json();
    await route.fulfill({ response, json: rows.map(row => row.id === $paid ? { ...row, actions: ['REJECT'] } : row) });
  };
  await page.route(/[/]api[/]admin[/]bookings(\\?.*)?\$/, narrowed);
  await page.reload();
  await search(page, '$prefix');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await rowById(page, $paid).getByRole('button', { name: 'Reject', exact: true }).waitFor();
  if (await rowById(page, $paid).getByRole('button', { name: 'Approve', exact: true }).count()) throw new Error('Approve shows though the server does not list it');
  await page.unroute(/[/]api[/]admin[/]bookings(\\?.*)?\$/);
  await page.reload();
  await search(page, '$prefix');
  await rowById(page, $paid).getByRole('button', { name: 'Approve', exact: true }).waitFor();
" > /dev/null

step "Handled meanwhile" "Open a confirmation, have another admin handle that booking, then Confirm; the page says the booking was already handled, for Approve and for Reject."
for action in Approve Reject; do
  db.sh "update skp_booking set book_status = 'APPROVAL_PENDING' where id = $later" > /dev/null
  on_page "
    await page.reload();
    await search(page, '$prefix');
    await press($later, '$action');
    await page.getByRole('dialog').waitFor();
  " > /dev/null
  api.sh --as "$admin" PUT "/api/bookings/$later/reject" > /dev/null
  message='The booking could not be approved: it was already handled, or another booking holds its dates.'
  [[ $action == Approve ]] || message='The booking could not be rejected: it was already handled.'
  on_page "
    await confirmDialog(page, 'Confirm');
    await page.getByRole('alert').filter({ hasText: '$message' }).waitFor();
    await rowById(page, $later).waitFor({ state: 'detached' });
    await rowById(page, $paid).waitFor();
  " > /dev/null
  pw.sh screenshot --filename="$EVIDENCE/handled-meanwhile-$action.png" > /dev/null
done

step "Show all" "Choose All; the handled bookings show with their status and payment and without buttons."
on_page "
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await page.getByRole('button', { name: 'All', exact: true, pressed: true }).waitFor();
  await rowById(page, $charged).waitFor();
  const rows = {};
  for (const id of [$charged, $no_card, $rejected]) rows[id] = (await texts(rowById(page, id))).slice(5).map(text => text.split(/\n+/).join(', '));
  return { rows, ids: await shown() };
" > "$EVIDENCE/all.json"
pw.sh screenshot --filename="$EVIDENCE/all.png" > /dev/null
jq -e --arg a "$charged" --arg b "$no_card" --arg c "$rejected" --arg ids "$charged,$no_card,$later,$paid,$rejected,$failed" '
  .ids == $ids and .rows == {($a): ["Approved, Payment confirmed", ""], ($b): ["Approved, Pending payment", ""], ($c): ["Rejected, Pending payment", ""]}' "$EVIDENCE/all.json" > /dev/null

step "Supplier progress" "A paid request for Stub Gale, whose charter company approves every option, is approved: the pending list shows its row with Waiting for the operator to approve the hold, the staff task naming Stub Fleet, its deadline and Check with supplier, and no button books it with the supplier."
nausys-stub.sh post reset > /dev/null
gale=$(yacht.sh id 'Stub Gale')
supplied=$(api.sh --as "$customer" POST /api/bookings "$(jq -nc --argjson p "$gale" --arg q "$(yacht.sh quote "$customer" "$gale" 2027-06-19 2027-06-26 3)" '{product: $p, from: "2027-06-19", to: "2027-06-26", guests: 3, quote: $q}')" | jq -er .bookingId)
api.sh --as "$customer" POST "/api/payments/braintree/checkout?bookingId=$supplied&nonce=stub-tx-$prefix" > /dev/null
api.sh --as "$admin" PUT "/api/bookings/$supplied/approve" > /dev/null
awaiting() { test "$(db.sh "select coalesce(supplier_status, '-') from skp_booking where id = $supplied")" = AWAITING_APPROVAL; }
wait_for 20 awaiting
row=$(api.sh --as "$admin" GET /api/admin/bookings | jq -ec --argjson id "$supplied" '.[] | select(.id == $id)')
echo "$row" > "$EVIDENCE/supplier-row.json"
jq -e '.supplierProgress == "AWAITING_APPROVAL" and (.supplierTask | contains("Stub Fleet")) and (.supplierDeadline | type) == "string"' <<< "$row" > /dev/null
task=$(jq -r .supplierTask <<< "$row")
on_page "
  await page.reload();
  await search(page, '$prefix');
  const row = rowById(page, $supplied);
  await row.waitFor();
  const text = await row.innerText();
  for (const expected of ['Waiting for the operator to approve the hold', \`$task\`, 'Due ']) if (!text.includes(expected)) throw new Error('the row lacks ' + expected + ': ' + text);
  await row.getByRole('button', { name: 'Check with supplier', exact: true }).waitFor();
  if (await page.getByRole('button', { name: 'Book with supplier' }).count()) throw new Error('Book with supplier is offered');
" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/admin-bookings-supplier.png" > /dev/null

step "Check with supplier" "Choose Check with supplier; a confirmation names the booking and Cancel sends nothing. Once the charter company approves, confirm it: the booking is checked, shows Booked with the supplier with the reference and no longer offers a check."
on_page "
  let posts = 0;
  page.on('request', request => { if (request.method() === 'POST' && request.url().endsWith('/supplier-check')) posts++; });
  await press($supplied, 'Check with supplier');
  await confirmation('Check booking #$supplied with its supplier now?');
  await confirmDialog(page, 'Cancel');
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  if (posts) throw new Error('cancelling sent a check');
  await press($supplied, 'Check with supplier');
  const checked = page.waitForResponse(response => response.url().endsWith('/supplier-check'));
  const reloaded = checked.then(() => page.waitForResponse(response => response.url().endsWith('/api/admin/bookings')));
  await confirmDialog(page, 'Confirm');
  await reloaded;
  await rowById(page, $supplied).getByText(/^Last checked /).waitFor();
  await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').waitFor({ state: 'detached' });
" > /dev/null
nausys-stub.sh post "approve/$(jq -r .supplier.reference "$EVIDENCE/supplier-row.json")" > /dev/null
on_page "
  await press($supplied, 'Check with supplier');
  await confirmDialog(page, 'Confirm');
  await rowById(page, $supplied).waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'All', exact: true }).click();
  const row = rowById(page, $supplied);
  await row.getByText(/^Booked with the supplier #/).waitFor();
  if (await row.getByRole('button', { name: 'Check with supplier' }).count()) throw new Error('a booked booking offers a check');
" > /dev/null
test "$(db.sh "select supplier_status from skp_booking where id = $supplied")" = CONFIRMED

step "Operator canceled" "The customer cancels the confirmed booking; the row shows Operator must cancel at the supplier with Operator canceled. The status shows as waiting for staff. Choose it and Confirm; the button goes and the status no longer shows as waiting. Once the supplier shows the reservation released, Check with supplier shows Released at the supplier."
api.sh --as "$customer" PUT "/api/bookings/$supplied/cancel" > /dev/null
requested() { test "$(db.sh "select supplier_status from skp_booking where id = $supplied")" = CANCELLATION_REQUESTED; }
wait_for 20 requested
on_page "
  await page.reload();
  await search(page, '$prefix');
  const row = rowById(page, $supplied);
  const label = row.getByText(/^Operator must cancel at the supplier/);
  await label.waitFor();
  if (!/text-danger/.test(await label.getAttribute('class'))) throw new Error('an unacknowledged cancellation is not marked for staff');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await press($supplied, 'Operator canceled');
  await confirmation('Has the operator canceled the supplier booking of #$supplied? Its dates stay blocked until the supplier shows it released.');
  await confirmDialog(page, 'Confirm');
  await row.getByRole('button', { name: 'Operator canceled', exact: true }).waitFor({ state: 'detached' });
  if (/text-danger/.test(await label.getAttribute('class'))) throw new Error('an acknowledged cancellation is still marked for staff');
" > /dev/null
api.sh --as "$admin" GET /api/admin/bookings | jq -e --argjson id "$supplied" '.[] | select(.id == $id) | (.supplierCancellationAcknowledgedAt | type) == "string"' > /dev/null
nausys-stub.sh post "lapse/$(jq -r .supplier.reference "$EVIDENCE/supplier-row.json")" > /dev/null
on_page "
  await press($supplied, 'Check with supplier');
  await confirmDialog(page, 'Confirm');
  await rowById(page, $supplied).getByText(/^Released at the supplier/).waitFor();
  if (await rowById(page, $supplied).getByRole('button', { name: 'Check with supplier' }).count()) throw new Error('a released booking offers a check');
" > /dev/null

step "Refuse a customer" "The customer opens /admin/bookings and lands on the home page."
VERIFY_SESSION=$VERIFY_FEATURE-customer signin.sh "$customer" /settings
VERIFY_SESSION=$VERIFY_FEATURE-customer pw.sh run-code "async page => {
  await page.goto('$WEB/admin/bookings');
  await page.waitForURL('$WEB/');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null
