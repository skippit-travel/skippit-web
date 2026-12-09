# Open the settings hub and change your first and last name on Personal & Security.
# touches: src/pages/settings/index.tsx src/components/settings/settings-item.tsx src/components/settings/settings-layout.tsx src/pages/settings/personal.tsx src/components/settings/personal/edit-name.tsx src/components/settings/personal/settings-row.tsx
# covers: /settings, /settings/personal
# expects: a traveller's settings hub links only to Personal & Security (settings/index.tsx: SettingsPage) -> Open hub as traveller
# expects: a business account's settings hub also links to Companies and Payout methods (settings/index.tsx: SettingsPage) -> Open hub as business
# expects: the Personal & Security link opens the personal page with the account's current name (settings-item.tsx: SettingsItem; settings-row.tsx: SettingsRow) -> Open personal page
# expects: Cancel closes the name form and keeps the old name (edit-name.tsx: EditName) -> Cancel edit
# expects: Save stores both names, closes the form and shows the new name (personal.tsx: putName, changeSuccess) -> Save name

user=verify-settings-personal-name-user@example.com
business=verify-settings-personal-name-business@example.com
first=Verify-Ann-$EPOCHSECONDS
last=Verify-Lee-$EPOCHSECONDS

cleanup() { api.sh --as "$user" PUT /api/settings/personal/name '{"firstName":"Verify","lastName":"Traveller"}' > /dev/null || true; }

step "Open hub as traveller" "A traveller opens /settings; it links to Personal & Security and not to Companies or Payout methods."
account.sh create "$user" user Verify Traveller > /dev/null
cleanup
signin.sh "$user" /settings
pw.sh run-code "async page => {
  await page.getByRole('link', { name: /Personal & Security/ }).waitFor();
  if (await page.getByRole('link', { name: /Companies|Payout/ }).count()) throw new Error('a traveller sees business settings links');
}" > /dev/null

step "Open hub as business" "A business account opens /settings; it links to Personal & Security, Companies and Payout methods."
account.sh create "$business" business Verify Business > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-business signin.sh "$business" /settings
VERIFY_SESSION=$VERIFY_FEATURE-business pw.sh run-code "async page => {
  await page.getByRole('link', { name: /Personal & Security/ }).waitFor();
  await page.getByRole('link', { name: /Companies/ }).waitFor();
  await page.getByRole('link', { name: /Payout/ }).waitFor();
}" > /dev/null

step "Open personal page" "The traveller chooses Personal & Security; /settings/personal shows the account's current name."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: /Personal & Security/ }).click();
  await page.waitForURL('**/settings/personal');
  await page.getByText('Verify Traveller', { exact: true }).waitFor();
}" > /dev/null

step "Cancel edit" "Edit the name, type a new first name and choose Cancel; the form closes and the old name stays."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Name', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'First name' }).fill('Verify-Cancelled');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('textbox', { name: 'First name' }).waitFor({ state: 'detached' });
  await page.getByText('Verify Traveller', { exact: true }).waitFor();
}" > /dev/null
api.sh --as "$user" GET /api/settings/personal | jq -e '.firstName == "Verify" and .lastName == "Traveller"' > /dev/null

step "Save name" "Edit the name, fill both names and choose Save; the form closes, the new name shows after a reload and the backend stores it."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Name', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'First name' }).fill('$first');
  await page.getByRole('textbox', { name: 'Last name' }).fill('$last');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('textbox', { name: 'First name' }).waitFor({ state: 'detached' });
  await page.getByText('$first $last', { exact: true }).waitFor();
  await page.reload();
  await page.getByText('$first $last', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/name-saved.png" > /dev/null
api.sh --as "$user" GET /api/settings/personal | tee "$EVIDENCE/personal.json" | jq -e --arg f "$first" --arg l "$last" '.firstName == $f and .lastName == $l' > /dev/null

