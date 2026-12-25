# See as an admin what each owner is owed and to which bank account, and mark a payout as paid after the bank transfer or undo that.
# touches: src/pages/admin/payouts.tsx src/components/cms/payouts-table.tsx src/components/cms/table/data-table.tsx src/hooks/cms/use-admin-payouts.ts src/components/layout/cms/aside-cms.tsx
# covers: /admin/payouts
# expects: the admin menu's Payouts link opens the payouts that are due, the longest overdue first, each with its owner, trip, amount, due day and bank account, and the button Mark as paid, all in view on a 1280px wide screen (payouts.tsx: AdminPayoutsPage; payouts-table.tsx: PayoutsTable; data-table.tsx: DataTable; aside-cms.tsx: AsideCms) -> Open payouts
# expects: a canceled trip that still owes its owner money says Cancelled (payouts-table.tsx: PayoutsTable) -> Open payouts
# expects: Upcoming lists the payouts of trips that have not ended, without buttons (payouts-table.tsx: PayoutsTable) -> Upcoming
# expects: an owner without a bank account shows as No bank account (payouts-table.tsx: PayoutsTable) -> No bank account
# expects: Mark as paid asks for confirmation and names the amount and the booking; Cancel leaves the payout due (use-admin-payouts.ts: useAdminPayouts, act) -> Cancel paying
# expects: confirming moves the payout to Paid with the day it was paid and its bank account (use-admin-payouts.ts: useAdminPayouts, onPay; payouts.tsx: onPay) -> Mark as paid
# expects: Undo asks for confirmation and makes the payout due again (use-admin-payouts.ts: useAdminPayouts, onUndo; payouts.tsx: onUndo) -> Undo
# expects: marking a payout someone else marked meanwhile says so (use-admin-payouts.ts: useAdminPayouts) -> Paid meanwhile
# expects: marking a payout whose owner changed their bank account meanwhile says so, shows the new account and leaves the payout due (use-admin-payouts.ts: act) -> Account changed
# expects: a change the backend fails says to try again (use-admin-payouts.ts: useAdminPayouts) -> Backend failure
# expects: a customer cannot open the page (payouts.tsx: AdminPayoutsPage) -> Refuse a customer
# shares: platform-settings: the days from check-out to payout

prefix=verify-adm-pay-$((EPOCHSECONDS % 100000))
admin=verify-adm-pay-admin@example.com
iban=GR1601101250000000012300695
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")

cleanup() {
  drop_accounts
  db.sh "delete from skp_booking where user_fk in (select id from skp_user where email = '$prefix-client@example.com')" > /dev/null || true
  skipper.sh delete "$prefix" > /dev/null || true
}
drop_accounts() {
  for id in $(api.sh --as "$prefix-owner@example.com" GET /api/settings/payouts 2> /dev/null | jq -r '.[].id'); do
    api.sh --as "$prefix-owner@example.com" DELETE "/api/settings/payouts/$id" > /dev/null || true
  done
}
day() { date -d "$today $1 days" +%F; }
shown_day() { date -d "$1" '+%-d %b %Y'; }
trip() {
  local id
  id=$(booking.sh create "$prefix" --offset "$1" | jq -er .bookingId)
  db.sh "update skp_booking set book_status = '$2', payment_status = 'PAYMENT_CONFIRMED', date_from = '$(day "$3")', date_to = '$(day "$4")' where id = $id" > /dev/null
  echo "$id"
}
paid_out() { db.sh "select count(payout_paid_at) from skp_booking where id = $1"; }
on_page() {
  pw.sh run-code "async page => {
    $lib
    const confirmation = async text => {
      const dialog = page.getByRole('dialog');
      await dialog.getByRole('heading', { name: text, exact: true }).waitFor();
      return dialog;
    };
    const press = (id, name) => rowById(page, id).getByRole('button', { name, exact: true }).click();
    const show = async name => {
      await page.getByRole('button', { name, exact: true }).click();
      await page.getByRole('button', { name, exact: true, pressed: true }).waitFor();
    };
    $1
  }"
}

step "Open payouts" "From the admin menu open Payouts; it lists the two payouts that are due, the longest overdue first although its booking is newer, with every detail in view and the button Mark as paid."
today=$(TZ=Europe/Athens date +%F)
account.sh create "$admin" admin Verify Admin > /dev/null
api.sh --as "$admin" PUT /api/admin/settings "$(api.sh --as "$admin" GET /api/admin/settings | jq -c '. + {payoutDelayDays: 1}')" > /dev/null
due=$(trip 0 APPROVED -3 -1)
half=$(trip 2 CANCELED -20 -18)
upcoming=$(trip 4 APPROVED -1 0)
db.sh "update skp_booking set refund_amount = total / 2 where id = $half" > /dev/null
api.sh --as "$prefix-owner@example.com" POST /api/settings/payouts "{\"type\":\"BANK_ACCOUNT\",\"holderName\":\"Verify Holder\",\"bankName\":\"Verify Bank\",\"swift\":\"VRFYGRAA\",\"iban\":\"$iban\"}" > /dev/null
signin.sh "$admin" /admin
on_page "
  await page.getByRole('navigation', { name: 'Admin', exact: true }).getByRole('link', { name: 'Payouts', exact: true }).click();
  await page.waitForURL('**/admin/payouts');
  await page.getByRole('heading', { level: 1, name: 'Payouts', exact: true }).waitFor();
  await page.getByRole('button', { name: 'Due', exact: true, pressed: true }).waitFor();
  await search(page, '$prefix');
  await rowById(page, $half).waitFor();
  const table = await page.locator('table').evaluate(el => ({ needs: el.scrollWidth, has: el.parentElement.clientWidth }));
  if (table.needs > table.has) throw new Error('the table is cut off: it needs ' + table.needs + 'px and has ' + table.has);
  return { due: await texts(rowById(page, $due)), half: await texts(rowById(page, $half)), ids: await page.locator('tbody tr td:first-child').allInnerTexts() };
" > "$EVIDENCE/due.json"
pw.sh screenshot --filename="$EVIDENCE/due.png" > /dev/null
jq -e --arg id "$due" --arg half "$half" --arg owner "$prefix-owner@example.com" --arg to "$(shown_day "$(day -1)")" --arg date "$(shown_day "$today")" --arg iban "$iban" '
  def lines: split("\n") | map(select(. != ""));
  .ids == [$half, $id] and .due[0] == $id and (.due[1] | lines)[1] == $owner and ((.due[2] | lines)[1] | endswith($to)) and (.due[2] | contains("Cancelled") | not)
  and .due[3] == "€150.00" and .due[4] == $date and (.due[5] | lines) == ["Verify Holder", $iban, "Verify Bank · VRFYGRAA"] and .due[6] == "Mark as paid"
  and .half[3] == "€75.00" and (.half[2] | lines)[2] == "Cancelled"' "$EVIDENCE/due.json" > /dev/null

step "Upcoming" "Choose Upcoming; the trip that ends today is listed as due tomorrow, without a button."
on_page "
  await show('Upcoming');
  await rowById(page, $upcoming).waitFor();
  if (await rowById(page, $due).count()) throw new Error('a due payout is listed as upcoming');
  return await texts(rowById(page, $upcoming));
" | tee "$EVIDENCE/upcoming.json" | jq -e --arg date "$(shown_day "$(day +1)")" '.[4] == $date and .[6] == ""' > /dev/null

step "Cancel paying" "Choose Mark as paid; the confirmation names the amount and the booking. Cancel leaves the payout due."
on_page "
  await show('Due');
  await press($due, 'Mark as paid');
  const dialog = await confirmation('Mark the €150.00 for booking #$due as paid? Do this after the bank transfer.');
  await page.screenshot({ path: '$EVIDENCE/pay-confirm.png' });
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await rowById(page, $due).getByRole('button', { name: 'Mark as paid' }).waitFor();
" > /dev/null
test "$(paid_out "$due")" = 0

step "Mark as paid" "Choose Mark as paid and Confirm; the payout leaves Due and shows under Paid with today, the account and the button Undo."
on_page "
  await press($due, 'Mark as paid');
  await confirmDialog(page, 'Confirm');
  await rowById(page, $due).waitFor({ state: 'detached' });
  await show('Paid');
  await rowById(page, $due).waitFor();
  return await texts(rowById(page, $due));
" | tee "$EVIDENCE/paid.json" | jq -e --arg iban "$iban" '.[3] == "€150.00" and (.[5] | contains($iban)) and .[6] == "Undo"' > /dev/null
pw.sh screenshot --filename="$EVIDENCE/paid.png" > /dev/null
test "$(paid_out "$due")" = 1
test "$(jq -r '.[4]' "$EVIDENCE/paid.json")" = "$(shown_day "$(db.sh "select payout_paid_at::date from skp_booking where id = $due")")"

step "Undo" "Choose Undo and Confirm; the payout leaves Paid and is due again."
on_page "
  await press($due, 'Undo');
  await confirmation('Mark the €150.00 for booking #$due as not paid?');
  await confirmDialog(page, 'Confirm');
  await rowById(page, $due).waitFor({ state: 'detached' });
  await show('Due');
  await rowById(page, $due).getByRole('button', { name: 'Mark as paid' }).waitFor();
" > /dev/null
test "$(paid_out "$due")" = 0

step "Backend failure" "Confirm Mark as paid while the backend fails; the page says to try again and the payout stays due. The same for Undo on a paid payout."
failing="
  const fail = route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' });
  const pattern = /[/]api[/]admin[/]payouts[/][0-9]+\$/;
  await page.route(pattern, fail);
"
on_page "$failing
  await press($due, 'Mark as paid');
  await confirmDialog(page, 'Confirm');
  await page.getByRole('alert').filter({ hasText: 'The payout could not be marked as paid. Please try again.' }).waitFor();
  await page.unroute(pattern);
  await rowById(page, $due).getByRole('button', { name: 'Mark as paid' }).waitFor();
" > /dev/null
api.sh --as "$admin" PUT "/api/admin/payouts/$half" "{\"amount\":7500,\"iban\":\"$iban\"}" > /dev/null
on_page "
  await page.reload();
  await search(page, '$prefix');
  await show('Paid');
  $failing
  await press($half, 'Undo');
  await confirmDialog(page, 'Confirm');
  await page.getByRole('alert').filter({ hasText: 'The payout could not be undone. Please try again.' }).waitFor();
  await page.unroute(pattern);
  await rowById(page, $half).getByRole('button', { name: 'Undo' }).waitFor();
" > /dev/null
test "$(paid_out "$due") $(paid_out "$half")" = "0 1"

step "Account changed" "The owner adds another bank account while the page shows the old one; Mark as paid then says the payout changed, and the row shows the new account and stays due."
on_page "
  await show('Due');
  await rowById(page, $due).getByText('$iban', { exact: true }).waitFor();
" > /dev/null
new_iban=DE89370400440532013000
api.sh --as "$prefix-owner@example.com" POST /api/settings/payouts "{\"type\":\"BANK_ACCOUNT\",\"holderName\":\"New Holder\",\"bankName\":\"Verify Bank\",\"swift\":\"VRFYGRAA\",\"iban\":\"$new_iban\"}" > /dev/null
on_page "
  await press($due, 'Mark as paid');
  await confirmDialog(page, 'Confirm');
  await page.getByRole('alert').filter({ hasText: 'The payout was not marked as paid: it changed since you opened this page.' }).waitFor();
  await rowById(page, $due).getByText('$new_iban', { exact: true }).waitFor();
" > /dev/null
test "$(paid_out "$due")" = 0
on_page "await page.reload(); await search(page, '$prefix');" > /dev/null

step "Paid meanwhile" "Open the confirmation, have another admin mark that payout as paid, then Confirm; the page says it could not be marked and the payout leaves Due."
on_page "
  await show('Due');
  await press($due, 'Mark as paid');
  await page.getByRole('dialog').waitFor();
" > /dev/null
api.sh --as "$admin" PUT "/api/admin/payouts/$due" "{\"amount\":15000,\"iban\":\"$new_iban\"}" > /dev/null
on_page "
  await confirmDialog(page, 'Confirm');
  await page.getByRole('alert').filter({ hasText: 'The payout was not marked as paid: it changed since you opened this page.' }).waitFor();
  await rowById(page, $due).waitFor({ state: 'detached' });
" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/paid-meanwhile.png" > /dev/null

step "No bank account" "The owner deletes their bank account; a payout that is not paid yet shows No bank account."
drop_accounts
on_page "
  await page.reload();
  await search(page, '$prefix');
  await show('Upcoming');
  await rowById(page, $upcoming).getByText('No bank account', { exact: true }).waitFor();
" > /dev/null

step "Refuse a customer" "The customer opens /admin/payouts and lands on the home page."
VERIFY_SESSION=$VERIFY_FEATURE-customer signin.sh "$prefix-client@example.com" /settings
VERIFY_SESSION=$VERIFY_FEATURE-customer pw.sh run-code "async page => {
  await page.goto('$WEB/admin/payouts');
  await page.waitForURL('$WEB/');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null
