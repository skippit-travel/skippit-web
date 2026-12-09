# Add a bank account for payouts in settings, and delete it from the list.
# touches: src/components/settings/form-actions.tsx src/components/settings/payout/add-bank-account.tsx src/components/settings/settings-list.tsx src/pages/settings/payout/add.tsx src/pages/settings/payout/index.tsx
# covers: /settings/payout, /settings/payout/add
# expects: a business without bank accounts sees "No bank accounts yet." and an Add bank account link (payout/index.tsx: SettingsPayoutPage) -> Open empty list
# expects: the Add bank account link opens the form titled Add a bank account with its five fields (payout/add.tsx: PayoutSettingsPage; add-bank-account.tsx: AddBankAccount) -> Open add form
# expects: Back on the form returns to the payout list (add-bank-account.tsx: AddBankAccount) -> Back from form
# expects: an empty submit shows "Enter the account holder’s name" and stores nothing (add-bank-account.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter the bank name" (add-bank-account.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter the SWIFT / BIC code" (add-bank-account.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter the IBAN" (add-bank-account.tsx: validate) -> Submit empty form
# expects: an empty IBAN with an empty confirmation shows no mismatch message (add-bank-account.tsx: validate) -> Submit empty form
# expects: a SWIFT / BIC code that is not valid shows "This SWIFT / BIC code isn’t valid" (add-bank-account.tsx: validate) -> Submit invalid values
# expects: an IBAN that is not valid shows "This IBAN isn’t valid" (add-bank-account.tsx: validate) -> Submit invalid values
# expects: a confirmation that differs from the IBAN shows "The IBANs don’t match" (add-bank-account.tsx: validate) -> Submit invalid values
# expects: correcting the SWIFT and IBAN clears their messages and keeps the mismatch message (add-bank-account.tsx: validate) -> Submit invalid values
# expects: Add bank account stores the account and opens the list showing its bank name (payout/add.tsx: PayoutSettingsPage, onSubmit; payout/index.tsx: SettingsPayoutPage) -> Save bank account
# expects: the delete button removes the account and keeps the other accounts in the list (payout/index.tsx: onDelete) -> Delete bank account

n=verify-settings-payout-bank
owner=$n-owner@example.com
bank_a=$n-bank-a
bank_b=$n-bank-b
iban=GR1601101250000000012300695
other_iban=GB82WEST12345698765432

cleanup() {
  for id in $(api.sh --as "$owner" GET /api/settings/payouts 2> /dev/null | jq -r '.[].id'); do
    api.sh --as "$owner" DELETE "/api/settings/payouts/$id" > /dev/null || true
  done
}

step "Open empty list" "A business account opens /settings/payout; it shows No bank accounts yet. and an Add bank account link."
account.sh create "$owner" business Verify Payee > /dev/null
cleanup
signin.sh "$owner" /settings/payout
pw.sh run-code "async page => {
  await page.getByText('No bank accounts yet.', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Add bank account' }).waitFor();
}" > /dev/null

step "Open add form" "Choose Add bank account; /settings/payout/add opens with the title Add a bank account and the five fields."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: 'Add bank account' }).click();
  await page.waitForURL('**/settings/payout/add');
  await page.getByRole('heading', { name: 'Add a bank account', level: 1 }).waitFor();
  for (const name of ['holderName', 'bankName', 'iban', 'ibanConfirm', 'swift']) await page.locator('input[name=\"' + name + '\"]').waitFor();
  for (const label of ['Account holder name', 'Bank name', 'IBAN', 'Confirm IBAN', 'SWIFT / BIC ID']) await page.getByText(label, { exact: true }).waitFor();
}" > /dev/null

step "Back from form" "Choose Back on the form; the payout list opens, then Add bank account opens the form again."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: 'Back', exact: true }).click();
  await page.waitForURL(url => url.pathname === '/settings/payout');
  await page.getByRole('link', { name: 'Add bank account' }).click();
  await page.waitForURL('**/settings/payout/add');
  await page.locator('input[name=\"iban\"]').waitFor();
}" > /dev/null

step "Submit empty form" "Choose Add bank account on the empty form; the holder, bank, SWIFT and IBAN messages show, the confirmation shows none, and nothing is stored."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Add bank account' }).click();
  for (const message of ['Enter the account holder’s name', 'Enter the bank name', 'Enter the SWIFT / BIC code', 'Enter the IBAN'])
    await page.getByText(message, { exact: true }).waitFor();
  if (await page.getByText('The IBANs don’t match').count()) throw new Error('an empty confirmation shows the mismatch message');
  if (!page.url().endsWith('/settings/payout/add')) throw new Error('the empty submit left the form: ' + page.url());
}" > /dev/null
api.sh --as "$owner" GET /api/settings/payouts | jq -e 'length == 0' > /dev/null

step "Submit invalid values" "Enter an invalid SWIFT, an invalid IBAN and a different confirmation, then valid ones; the messages show, then only the mismatch stays."
pw.sh run-code "async page => {
  const field = (name, value) => page.locator('input[name=\"' + name + '\"]').fill(value);
  await field('holderName', 'Verify Payee'); await field('bankName', '$bank_a'); await field('swift', 'XX'); await field('iban', 'GR12'); await field('ibanConfirm', 'GR13');
  await page.getByRole('button', { name: 'Add bank account' }).click();
  await page.getByText('This SWIFT / BIC code isn’t valid', { exact: true }).waitFor();
  await page.getByText('This IBAN isn’t valid', { exact: true }).waitFor();
  await page.getByText('The IBANs don’t match', { exact: true }).waitFor();
  await field('swift', 'BNPAFRPP'); await field('iban', '$iban'); await field('ibanConfirm', '$other_iban');
  await page.getByRole('button', { name: 'Add bank account' }).click();
  await page.getByText('The IBANs don’t match', { exact: true }).waitFor();
  await page.getByText('This SWIFT / BIC code isn’t valid').waitFor({ state: 'detached' });
  await page.getByText('This IBAN isn’t valid').waitFor({ state: 'detached' });
  if (!page.url().endsWith('/settings/payout/add')) throw new Error('an invalid submit left the form: ' + page.url());
}" > /dev/null
api.sh --as "$owner" GET /api/settings/payouts | jq -e 'length == 0' > /dev/null

step "Save bank account" "Enter a matching confirmation and choose Add bank account; the list shows the bank name and the backend stores the account."
pw.sh run-code "async page => {
  await page.locator('input[name=\"ibanConfirm\"]').fill('$iban');
  await page.getByRole('button', { name: 'Add bank account' }).click();
  await page.waitForURL(url => url.pathname === '/settings/payout');
  await page.getByText('$bank_a', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/payout-saved.png" > /dev/null
api.sh --as "$owner" GET /api/settings/payouts | tee "$EVIDENCE/payouts.json" | jq -e --arg b "$bank_a" --arg i "$iban" 'length == 1 and .[0].type == "BANK_ACCOUNT" and .[0].holderName == "Verify Payee" and .[0].bankName == $b and .[0].swift == "BNPAFRPP" and .[0].iban == $i' > /dev/null

step "Delete bank account" "With a second account stored, choose the delete button of the first; it leaves the list, the second stays, and the backend keeps only the second."
api.sh --as "$owner" POST /api/settings/payouts "$(jq -nc --arg b "$bank_b" --arg i "$other_iban" '{type: "BANK_ACCOUNT", holderName: "Verify Payee", bankName: $b, swift: "BNPAFRPP", iban: $i, ibanConfirm: $i}')" > /dev/null
pw.sh run-code "async page => {
  await page.reload();
  await page.getByText('$bank_b', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Delete $bank_a', exact: true }).click();
  await page.getByText('$bank_a', { exact: true }).waitFor({ state: 'detached' });
  await page.getByText('$bank_b', { exact: true }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/settings/payouts | jq -e --arg b "$bank_b" 'length == 1 and .[0].bankName == $b' > /dev/null
