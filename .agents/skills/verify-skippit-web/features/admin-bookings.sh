# Approve and reject customers' bookings as an admin, which for yachts nobody else can do.
# touches: src/pages/admin/bookings.tsx src/components/cms/bookings-table.tsx src/hooks/cms/use-admin-bookings.ts src/utils/shapes/cms/admin-booking-def.ts src/components/layout/cms/aside-cms.tsx
# covers: /admin/bookings
# expects: the admin menu's Bookings link opens the bookings page (bookings.tsx: AdminBookingsPage; aside-cms.tsx: AsideCms) -> Open bookings
# expects: the page opens on the bookings that await approval, each with its customer's name and email, yacht, dates, guests, total, status and payment, and the buttons Approve and Reject, all in view on a 1280px wide screen (bookings-table.tsx: BookingsTable) -> Open bookings
# expects: a customer's card that approval would charge shows as Card authorised (bookings-table.tsx: BookingsTable) -> Open bookings
# expects: Approve asks for confirmation and names the amount charged to an authorised card (use-admin-bookings.ts: useAdminBookings, paymentOf) -> Cancel approve
# expects: Cancel in the confirmation leaves the booking pending (use-admin-bookings.ts: useAdminBookings) -> Cancel approve
# expects: confirming Approve approves the booking, charges the card, emails the customer and drops the booking from the pending list (use-admin-bookings.ts: useAdminBookings; bookings.tsx: onApprove) -> Approve
# expects: the confirmation says the customer gave no card yet, and approving then charges nothing (use-admin-bookings.ts: paymentOf) -> Approve without a card
# expects: the confirmation names the charge when the customer gave a card after the page loaded (use-admin-bookings.ts: useAdminBookings) -> Card given later
# expects: the confirmations say a customer already paid, and that rejecting gives the money back (use-admin-bookings.ts: paymentOf) -> Paid booking
# expects: confirming Reject rejects the booking, leaves the card uncharged and emails the customer (use-admin-bookings.ts: useAdminBookings; bookings.tsx: onReject) -> Reject
# expects: approving or rejecting a booking someone else handled meanwhile says so (use-admin-bookings.ts: useAdminBookings) -> Handled meanwhile
# expects: an approve or a reject the backend fails says to try again and leaves the booking pending (use-admin-bookings.ts: useAdminBookings) -> Backend failure
# expects: All adds the handled bookings with their status and payment, without buttons (bookings-table.tsx: BookingsTable) -> Show all
# expects: a request for a yacht from Nausys shows the customer's message and the charter company's name, with its phone and email as links, all in view on a 1280px wide screen (bookings-table.tsx: BookingsTable) -> Request for a Nausys yacht
# expects: a customer cannot open the page (bookings.tsx: AdminBookingsPage) -> Refuse a customer
# shares: platform-settings: the platform high season dates, set when missing
# shares: nausys: the days of the Nausys yacht

prefix=verify-adm-book-$((EPOCHSECONDS % 100000))
admin=verify-adm-book-admin@example.com
customer=$prefix@example.com
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")

cleanup() {
  db.sh "delete from skp_booking where user_fk = (select id from skp_user where email = '$customer')" > /dev/null || true
  db.sh "delete from skp_booking where product_fk in (select id from skp_yacht where name = '$prefix')" > /dev/null || true
  yacht.sh delete "$prefix" || true
}
book() { api.sh --as "$customer" POST /api/bookings "$(jq -nc --argjson p "$yacht" --arg f "$1" --arg t "$2" '{product: $p, from: $f, to: $t, guests: 3}')" | jq -er .bookingId; }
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
  await page.getByRole('button', { name: 'Pending approval', pressed: true }).waitFor();
  await search(page, '$prefix');
  await rowById(page, $rejected).waitFor();
  const table = await page.locator('table').evaluate(el => ({ needs: el.scrollWidth, has: el.parentElement.clientWidth }));
  if (table.needs > table.has) throw new Error('the table is cut off: it needs ' + table.needs + 'px and has ' + table.has);
  return { row: await texts(rowById(page, $charged)), noCard: (await texts(rowById(page, $no_card)))[5], ids: await shown() };
" > "$EVIDENCE/pending.json"
pw.sh screenshot --filename="$EVIDENCE/pending.png" > /dev/null
jq -e --arg id "$charged" --arg customer "$customer" --arg yacht "$prefix" --arg total "$(total "$charged")" --arg ids "$charged,$no_card,$later,$paid,$rejected" '
  def lines: split("\n") | map(select(. != ""));
  .row[0] == $id and (.row[1] | lines) == ["Verify Sailor", $customer] and .row[2] == $yacht and (.row[3] | lines) == ["5 Jun – 7 Jun 2027", "3 guests"]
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
jq -e --arg a "$charged" --arg b "$no_card" --arg c "$rejected" --arg ids "$charged,$no_card,$later,$paid,$rejected" '
  .ids == $ids and .rows == {($a): ["Approved, Payment confirmed", ""], ($b): ["Approved, Pending payment", ""], ($c): ["Rejected, Pending payment", ""]}' "$EVIDENCE/all.json" > /dev/null

step "Request for a Nausys yacht" "A customer asks for a yacht from Nausys with a message; the admin's list shows the message and the charter company's name, with its phone and email as links."
breeze=$(db.sh "select min(id) from skp_yacht where name = 'Stub Breeze'")
nausys=$(api.sh --as "$customer" POST /api/bookings "$(jq -nc --argjson p "$breeze" '{product: $p, from: "2027-06-19", to: "2027-06-21", guests: 4, message: "Hello, we are four friends and would love to visit Paros and Naxos. We land late on Saturday."}')" | jq -er .bookingId)
on_page "
  await page.reload();
  await search(page, 'Stub Charter');
  const row = rowById(page, $nausys);
  await row.waitFor();
  const table = await page.locator('table').evaluate(el => ({ needs: el.scrollWidth, has: el.parentElement.clientWidth }));
  if (table.needs > table.has) throw new Error('the table is cut off: it needs ' + table.needs + 'px and has ' + table.has);
  return { row: await texts(row), links: await row.getByRole('link').evaluateAll(links => links.map(link => link.getAttribute('href'))) };
" > "$EVIDENCE/nausys.json"
pw.sh screenshot --filename="$EVIDENCE/nausys.png" > /dev/null
jq -e '(.row[1] | contains("“Hello, we are four friends and would love to visit Paros and Naxos. We land late on Saturday.”"))
  and (.row[2] | split("\n") | map(select(. != ""))) == ["Stub Breeze", "Stub Charter", "+30 210 000 1001", "bookings-1001@example.test"]
  and .links == ["tel:+30 210 000 1001", "mailto:bookings-1001@example.test"]' "$EVIDENCE/nausys.json" > /dev/null

step "Refuse a customer" "The customer opens /admin/bookings and lands on the home page."
VERIFY_SESSION=$VERIFY_FEATURE-customer signin.sh "$customer" /settings
VERIFY_SESSION=$VERIFY_FEATURE-customer pw.sh run-code "async page => {
  await page.goto('$WEB/admin/bookings');
  await page.waitForURL('$WEB/');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null
