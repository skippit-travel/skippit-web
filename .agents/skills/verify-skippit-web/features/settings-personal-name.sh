# Open the settings hub and change your first and last name on Personal & Security.
# touches: src/pages/settings/index.tsx src/components/settings/settings-item.tsx src/components/settings/settings-layout.tsx src/pages/settings/personal.tsx src/components/settings/personal/edit-name.tsx src/components/settings/personal/settings-row.tsx
# covers: /settings, /settings/personal
# expects: a traveller's settings hub links only to Personal & Security, under a Settings title (settings/index.tsx: SettingsPage; settings-item.tsx: SettingsItem; settings-layout.tsx: SettingsLayout) -> Open hub as traveller
# expects: a business account's settings hub also links to Companies and Payout methods (settings/index.tsx: SettingsPage; settings-item.tsx: SettingsItem) -> Open hub as business
# expects: the Personal & Security link opens the personal page with a breadcrumb, its title and the account's current name (settings-item.tsx: SettingsItem; settings-layout.tsx: SettingsLayout; settings-row.tsx: SettingsRow; personal.tsx: PersonalSettingsPage) -> Open personal page
# expects: Edit opens the name form filled with the current names and hides the old value and the Edit button (edit-name.tsx: EditName; settings-row.tsx: SettingsRow) -> Open name form
# expects: Cancel closes the name form and keeps the old name (edit-name.tsx: EditName; settings-row.tsx: SettingsActions) -> Cancel edit
# expects: a blank name is refused by the backend with "Your change could not be saved. Please try again.", and the form stays open with the stored name unchanged (personal.tsx: putName, notifySaveFailed) -> Refuse blank name
# expects: Save stores both names, closes the form and shows the new name (personal.tsx: putName, changeSuccess; settings-row.tsx: SettingsActions) -> Save name
# expects: the Settings breadcrumb returns to the settings hub (settings-layout.tsx: SettingsLayout) -> Back to hub

user=verify-settings-personal-name-user@example.com
business=verify-settings-personal-name-business@example.com
first=Verify-Ann-$EPOCHSECONDS
last=Verify-Lee-$EPOCHSECONDS

cleanup() { api.sh --as "$user" PUT /api/settings/personal/name '{"firstName":"Verify","lastName":"Traveller"}' > /dev/null || true; }

step "Open hub as traveller" "A traveller opens /settings under a Settings title; it links to Personal & Security with its description and not to Companies or Payout methods."
account.sh create "$user" user Verify Traveller > /dev/null
cleanup
signin.sh "$user" /settings
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Settings', level: 1 }).waitFor();
  const link = page.getByRole('link', { name: /Personal & Security/ });
  await link.waitFor();
  if (!(await link.innerText()).includes('Update your name, email and password')) throw new Error('the description is missing');
  if ((await link.getAttribute('href')) !== '/settings/personal') throw new Error('wrong link target');
  if (await page.getByRole('link', { name: /Companies|Payout/ }).count()) throw new Error('a traveller sees business settings links');
}" > /dev/null

step "Open hub as business" "A business account opens /settings; it links to Personal & Security, Companies and Payout methods."
account.sh create "$business" business Verify Business > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-business signin.sh "$business" /settings
VERIFY_SESSION=$VERIFY_FEATURE-business pw.sh run-code "async page => {
  await page.getByRole('link', { name: /Personal & Security/ }).waitFor();
  const companies = page.getByRole('link', { name: /Companies/ });
  const payout = page.getByRole('link', { name: /Payout/ });
  await companies.waitFor();
  await payout.waitFor();
  if (!(await companies.innerText()).includes('Add or edit your company details')) throw new Error('the Companies description is missing');
  if (!(await payout.innerText()).includes('Choose where we send your earnings')) throw new Error('the Payout description is missing');
  if ((await companies.getAttribute('href')) !== '/settings/companies') throw new Error('wrong Companies target');
  if ((await payout.getAttribute('href')) !== '/settings/payout') throw new Error('wrong Payout target');
}" > /dev/null

step "Open personal page" "The traveller chooses Personal & Security; /settings/personal shows a Home > Settings breadcrumb, the page title and the account's current name."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: /Personal & Security/ }).click();
  await page.waitForURL('**/settings/personal');
  await page.getByText('Verify Traveller', { exact: true }).waitFor();
  const crumbs = page.getByRole('navigation', { name: 'Breadcrumb' });
  await crumbs.getByRole('link', { name: 'Home' }).waitFor();
  await crumbs.getByRole('link', { name: 'Settings' }).waitFor();
  await crumbs.getByText('Personal & Security', { exact: true }).waitFor();
  await page.getByRole('heading', { name: 'Personal & Security', level: 1 }).waitFor();
}" > /dev/null

step "Open name form" "Choose Edit on the name row; a form opens filled with the current first and last name, and the old value and Edit button are hidden."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Name', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  const firstName = page.getByRole('textbox', { name: 'First name' });
  await firstName.waitFor();
  if ((await firstName.inputValue()) !== 'Verify') throw new Error('first name not filled');
  if ((await page.getByRole('textbox', { name: 'Last name' }).inputValue()) !== 'Traveller') throw new Error('last name not filled');
  if (await row.getByText('Verify Traveller', { exact: true }).count()) throw new Error('the old value is still shown');
  if (await row.getByRole('button', { name: 'Edit' }).count()) throw new Error('the Edit button is still shown');
}" > /dev/null

step "Cancel edit" "Type a new first name and choose Cancel; the form closes and the old name stays."
pw.sh run-code "async page => {
  await page.getByRole('textbox', { name: 'First name' }).fill('Verify-Cancelled');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('textbox', { name: 'First name' }).waitFor({ state: 'detached' });
  await page.getByText('Verify Traveller', { exact: true }).waitFor();
}" > /dev/null
api.sh --as "$user" GET /api/settings/personal | jq -e '.firstName == "Verify" and .lastName == "Traveller"' > /dev/null

step "Refuse blank name" "Edit the name, clear both fields and choose Save; the backend refuses it, a toast says the change could not be saved, the form stays open and the stored name is unchanged."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Name', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'First name' }).fill('');
  await page.getByRole('textbox', { name: 'Last name' }).fill('');
  const saved = page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/settings/personal/name'));
  await page.getByRole('button', { name: 'Save' }).click();
  const status = (await saved).status();
  if (status !== 400) throw new Error('the backend answered ' + status);
  await page.getByRole('alert').filter({ hasText: 'Your change could not be saved. Please try again.' }).waitFor();
  await page.getByRole('textbox', { name: 'First name' }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/name-refused.png' });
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

step "Back to hub" "Choose the Settings breadcrumb; /settings opens with the Settings title."
pw.sh run-code "async page => {
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Settings' }).click();
  await page.waitForURL('**/settings');
  await page.getByRole('heading', { name: 'Settings', level: 1 }).waitFor();
}" > /dev/null
