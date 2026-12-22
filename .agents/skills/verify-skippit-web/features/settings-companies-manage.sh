# Add a company in settings, edit it, upload and delete its logo, and delete it from the list.
# touches: src/components/settings/companies/company-form-fields.tsx src/components/settings/companies/company-form-page.tsx src/components/settings/form-actions.tsx src/components/settings/settings-list.tsx src/hooks/file/use-upload-company-logo.ts src/hooks/settings/use-company-form.ts src/pages/settings/companies/[id].tsx src/pages/settings/companies/add.tsx src/pages/settings/companies/index.tsx
# covers: /settings/companies, /settings/companies/add, /settings/companies/[id]
# expects: a business without companies sees "No companies yet." and an Add company link (companies/index.tsx: SettingsCompaniesPage; settings-list.tsx: SettingsList) -> Open empty list
# expects: the Add company link opens the add form titled Add company, with the Add Company breadcrumb (companies/add.tsx: CompanyAddPage; company-form-page.tsx: CompanyFormPage) -> Open add form
# expects: the form offers the name, location, contact, VAT, director and logo sections with their fields (company-form-fields.tsx: CompanyFormFields) -> Open add form
# expects: the country select lists the countries the backend returns (use-company-form.ts: useCompanyForm) -> Open add form
# expects: an empty submit shows "Enter the registered name" and stores nothing (company-form-page.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter the brand name" (company-form-page.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter the city" (company-form-page.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter the postcode" (company-form-page.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Company address is required" (company-form-page.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter an email address" (company-form-page.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter the VAT country code" (company-form-page.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter the VAT number" (company-form-page.tsx: validate) -> Submit empty form
# expects: an empty submit shows "Enter the director’s name" (company-form-page.tsx: validate) -> Submit empty form
# expects: a save the backend refuses (no phone number typed) stores no company (use-company-form.ts: onSubmit) -> Save without phone
# expects: a save the backend refuses shows "The company could not be saved. Check the details and try again." and keeps the form open (use-company-form.ts: onSubmit) -> Save without phone
# expects: Save stores a new company with every field entered and lists it by registered name (use-company-form.ts: onSubmit; company-form-page.tsx: onSubmit) -> Save new company
# expects: the edit page titles itself with the company name, shows the Edit breadcrumb and fills every field with the stored values (companies/[id].tsx: CompanyEditPage; use-company-form.ts: useCompanyForm; company-form-page.tsx: CompanyFormPage) -> Open edit page
# expects: Back returns to the companies list without saving (form-actions.tsx: FormActions) -> Back from edit
# expects: Save on an existing company updates it with every changed field (use-company-form.ts: onSubmit) -> Save edit
# expects: a company reopened from the list right after a save shows the saved values before its details are fetched again (use-company-form.ts: useCompanyForm, use-company-form.ts: onSubmit) -> Reopen after save
# expects: a logo upload the backend fails shows "The upload failed. Please try again." and no Delete button (use-upload-company-logo.ts: onUpload) -> Upload logo
# expects: choosing a logo on an existing company uploads it at once and shows Delete (use-upload-company-logo.ts: useUploadCompanyLogo, onUpload) -> Upload logo
# expects: a logo delete the backend fails shows "The image could not be deleted. Please try again." and keeps the logo and the fields (use-upload-company-logo.ts: onDelete) -> Delete logo
# expects: Delete on the logo removes it from the company (use-upload-company-logo.ts: onDelete) -> Delete logo
# expects: Delete on the logo resets every field of the form to empty (use-upload-company-logo.ts: onDelete) -> Delete logo
# expects: choosing a logo on a new company creates a draft company that the list shows as Company #id (use-upload-company-logo.ts: onUpload; companies/index.tsx: SettingsCompaniesPage) -> Add company with logo first
# expects: a company without a name titles its edit page Companies (company-form-page.tsx: CompanyFormPage) -> Open draft
# expects: a company without a phone is not saved and shows "Phone is required" (company-form-page.tsx: validate) -> Phone required
# expects: Save on a draft company completes it and lists it by registered name (use-company-form.ts: onSubmit) -> Complete draft
# expects: a company without a country is not saved and shows "Choose a country" (company-form-page.tsx: validate) -> Save without country

n=verify-settings-companies-manage
stamp=$EPOCHSECONDS
owner=verify-settings-companies-$stamp@example.com
logo=$(png.sh settings-company-logo 2f9f6f)
name_a=$n-ltd-$stamp
name_b=$n-edited-$stamp
name_c=$n-logo-first-$stamp

cleanup() {
  for id in $(api.sh --as "$owner" GET /api/companies 2> /dev/null | jq -r '.[].id'); do
    api.sh --as "$owner" DELETE "/api/companies/$id" > /dev/null || true
  done
}

fill_company() {
  pw.sh run-code "async page => {
    const field = (name, value) => page.locator('input[name=\"company.' + name + '\"]').fill(value);
    await page.waitForFunction(() => (document.querySelector('select[name=\"company.country.id\"]')?.options.length ?? 0) > 1);
    await field('registeredName', '$1'); await field('brandName', '$2'); await field('state', '$3'); await field('city', '$4');
    await field('zip', '$5'); await field('address', '$6'); await field('address2', '$7');
    if ('$8') {
      const phone = page.locator('input[name=\"company.phone\"]');
      await phone.click(); await phone.press('End');
      if ('$8'.startsWith('=')) for (let i = 0; i < 10; i++) await phone.press('Backspace');
      await phone.pressSequentially('$8'.replace('=', ''));
    }
    await field('email', '$9'); await field('website', '${10}'); await field('vatCode', '${11}'); await field('vatNumber', '${12}');
    await field('directorName', '${13}');
    if ('${14}') await page.locator('select[name=\"company.country.id\"]').selectOption({ label: 'Greece' });
  }" > /dev/null
}

save_to_list() {
  pw.sh run-code "async page => {
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await page.waitForURL(url => url.pathname === '/settings/companies');
    await page.getByRole('link', { name: 'Add company' }).waitFor();
  }" > /dev/null
}

logo_is_set() { api.sh --as "$owner" GET "/api/companies/$id" | jq -e '.logo != null and .logo.uploadType == "COMPANY_LOGO"'; }
logo_is_gone() { api.sh --as "$owner" GET "/api/companies/$id" | jq -e '.logo == null'; }

step "Open empty list" "A new business account opens /settings/companies; it shows No companies yet. and an Add company link."
account.sh create "$owner" business Verify Owner > /dev/null
signin.sh "$owner" /settings/companies
pw.sh run-code "async page => {
  await page.getByText('No companies yet.', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Add company' }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/companies | jq -e 'length == 0' > /dev/null

step "Open add form" "Choose Add company; the add form opens with the Add Company breadcrumb, every section and field, and Greece in the country select."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: 'Add company' }).click();
  await page.waitForURL('**/settings/companies/add');
  await page.getByRole('heading', { name: 'Add company', level: 1 }).waitFor();
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByText('Add Company', { exact: true }).waitFor();
  for (const heading of ['Company Name', 'Location details', 'Contact details', 'VAT', 'Director name', 'Logo'])
    await page.getByRole('heading', { name: heading, exact: true, level: 2 }).waitFor();
  for (const name of ['registeredName', 'brandName', 'state', 'city', 'zip', 'address', 'address2', 'phone', 'email', 'website', 'vatCode', 'vatNumber', 'directorName'])
    await page.locator('input[name=\"company.' + name + '\"]').waitFor();
  await page.locator('select[name=\"company.country.id\"]').waitFor();
  await page.getByRole('button', { name: 'Upload photo' }).waitFor();
  await page.getByRole('option', { name: 'Greece' }).waitFor({ state: 'attached' });
}" > /dev/null

step "Submit empty form" "Choose Save on the empty form; each required text field shows its message and no company is stored."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  for (const message of ['Enter the registered name', 'Enter the brand name', 'Enter the city', 'Enter the postcode', 'Company address is required', 'Enter an email address', 'Enter the VAT country code', 'Enter the VAT number', 'Enter the director’s name'])
    await page.getByText(message, { exact: true }).waitFor();
  if (!page.url().endsWith('/settings/companies/add')) throw new Error('the empty submit left the add form: ' + page.url());
}" > /dev/null
api.sh --as "$owner" GET /api/companies | jq -e 'length == 0' > /dev/null

step "Save without phone" "Fill every field, country included, except the phone and choose Save; the backend refuses it, an error toast says the company could not be saved, the form stays open and no company is stored."
fill_company "$name_a" "$n-brand" Attica Lavrio 19500 "1 Harbour Road" "Pier 4" "" "company-$stamp@example.com" https://verify.example.com EL 123456789 "Ann Director" yes
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByRole('alert').filter({ hasText: 'The company could not be saved. Check the details and try again.' }).waitFor();
  if (!page.url().endsWith('/settings/companies/add')) throw new Error('the form closed after a refused save: ' + page.url());
  const name = await page.locator('input[name=\"company.registeredName\"]').inputValue();
  if (name !== '$name_a') throw new Error('the form lost its values: ' + name);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/company-save-refused.png" > /dev/null
api.sh --as "$owner" GET /api/companies | jq -e 'length == 0' > /dev/null

step "Save new company" "Add the phone to the open form and choose Save; the list shows its registered name and the backend stores every field."
fill_company "$name_a" "$n-brand" Attica Lavrio 19500 "1 Harbour Road" "Pier 4" 6941234567 "company-$stamp@example.com" https://verify.example.com EL 123456789 "Ann Director" yes
save_to_list
pw.sh run-code "async page => { await page.getByRole('link', { name: '$name_a', exact: true }).waitFor(); }" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/company-saved.png" > /dev/null
id=$(api.sh --as "$owner" GET /api/companies | jq -er --arg r "$name_a" 'map(select(.registeredName == $r)) | .[0].id')
api.sh --as "$owner" GET "/api/companies/$id" | tee "$EVIDENCE/company-new.json" | jq -e --arg n "$n" --arg r "$name_a" --arg e "company-$stamp@example.com" '.registeredName == $r and .brandName == ($n + "-brand") and .state == "Attica" and .city == "Lavrio" and .zip == "19500" and .address == "1 Harbour Road" and .address2 == "Pier 4" and .phone.value == "306941234567" and .phone.rawValue == "6941234567" and .email == $e and .website == "https://verify.example.com" and .vatCode == "EL" and .vatNumber == "123456789" and .directorName == "Ann Director" and .country.iso == "GR" and .status == "ACTIVE"' > /dev/null

step "Open edit page" "Choose the company in the list; its page titles itself with the name, shows the Edit breadcrumb and fills every field with the stored values."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: '$name_a', exact: true }).click();
  await page.waitForURL('**/settings/companies/$id');
  await page.getByRole('heading', { name: '$name_a', level: 1 }).waitFor();
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByText('Edit $name_a', { exact: true }).waitFor();
  await page.waitForFunction(() => document.querySelector('input[name=\"company.vatNumber\"]')?.value);
  const values = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('input[name^=\"company.\"]')].map(input => [input.name, input.value])));
  const expected = { 'company.registeredName': '$name_a', 'company.brandName': '$n-brand', 'company.state': 'Attica', 'company.city': 'Lavrio', 'company.zip': '19500', 'company.address': '1 Harbour Road', 'company.address2': 'Pier 4', 'company.email': 'company-$stamp@example.com', 'company.website': 'https://verify.example.com', 'company.vatCode': 'EL', 'company.vatNumber': '123456789', 'company.directorName': 'Ann Director' };
  for (const [name, value] of Object.entries(expected)) if (values[name] !== value) throw new Error(name + ' shows ' + values[name] + ', expected ' + value);
  if (values['company.phone'].replace(/\\D/g, '') !== '306941234567') throw new Error('phone shows ' + values['company.phone']);
  const country = await page.evaluate(() => document.querySelector('select[name=\"company.country.id\"]').selectedOptions[0].textContent);
  if (country !== 'Greece') throw new Error('country shows ' + country);
}" > /dev/null

step "Back from edit" "Edit a field and choose Back; the companies list opens and the stored name is unchanged."
pw.sh run-code "async page => {
  await page.locator('input[name=\"company.brandName\"]').fill('$n-discarded');
  await page.getByRole('link', { name: 'Back', exact: true }).click();
  await page.waitForURL(url => url.pathname === '/settings/companies');
  await page.getByRole('link', { name: '$name_a', exact: true }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET "/api/companies/$id" | jq -e --arg n "$n" '.brandName == ($n + "-brand")' > /dev/null

step "Save edit" "Open the company, change every field and choose Save; the list shows the new name and the backend stores every change."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: '$name_a', exact: true }).click();
  await page.waitForURL('**/settings/companies/$id');
  await page.waitForFunction(() => document.querySelector('input[name=\"company.vatNumber\"]')?.value);
}" > /dev/null
fill_company "$name_b" "$n-brand-2" Cyclades Syros 84100 "2 Quay Street" "Berth 9" =6987654321 "edited-$stamp@example.com" https://edited.example.com GR 987654321 "Bob Director" yes
save_to_list
pw.sh run-code "async page => {
  await page.getByRole('link', { name: '$name_b', exact: true }).waitFor();
  await page.getByRole('link', { name: '$name_a', exact: true }).waitFor({ state: 'detached' });
}" > /dev/null
api.sh --as "$owner" GET "/api/companies/$id" | tee "$EVIDENCE/company-edited.json" | jq -e --arg n "$n" --arg r "$name_b" --arg e "edited-$stamp@example.com" '.registeredName == $r and .brandName == ($n + "-brand-2") and .state == "Cyclades" and .city == "Syros" and .zip == "84100" and .address == "2 Quay Street" and .address2 == "Berth 9" and .phone.value == "306987654321" and .email == $e and .website == "https://edited.example.com" and .vatCode == "GR" and .vatNumber == "987654321" and .directorName == "Bob Director" and .country.iso == "GR"' > /dev/null

step "Reopen after save" "Choose the saved company while its details request is held back; the form shows every saved value at once. Change the brand name and choose Save; the backend stores it and keeps the other saved values."
pw.sh run-code "async page => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const details = url => url.pathname.endsWith('/api/companies/$id');
  await page.route(details, async route => { await gate; await route.continue(); });
  try {
    await page.getByRole('link', { name: '$name_b', exact: true }).click();
    await page.waitForURL('**/settings/companies/$id');
    await page.waitForFunction(() => document.querySelector('input[name=\"company.vatNumber\"]')?.value);
    const values = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('input[name^=\"company.\"]')].map(input => [input.name, input.value])));
    const expected = { 'company.registeredName': '$name_b', 'company.brandName': '$n-brand-2', 'company.state': 'Cyclades', 'company.city': 'Syros', 'company.zip': '84100', 'company.address': '2 Quay Street', 'company.address2': 'Berth 9', 'company.email': 'edited-$stamp@example.com', 'company.website': 'https://edited.example.com', 'company.vatCode': 'GR', 'company.vatNumber': '987654321', 'company.directorName': 'Bob Director' };
    for (const [name, value] of Object.entries(expected)) if (values[name] !== value) throw new Error('the reopened form shows ' + name + ' ' + values[name] + ', expected ' + value);
    if (values['company.phone'].replace(/\\D/g, '') !== '306987654321') throw new Error('the reopened form shows phone ' + values['company.phone']);
    await page.getByRole('heading', { name: '$name_b', level: 1 }).waitFor();
    await page.screenshot({ path: '$EVIDENCE/company-reopened.png' });
  } finally {
    release();
    await page.unroute(details);
  }
  await page.locator('input[name=\"company.brandName\"]').fill('$n-brand-3');
}" > /dev/null
save_to_list
api.sh --as "$owner" GET "/api/companies/$id" | jq -e --arg n "$n" --arg r "$name_b" '.registeredName == $r and .brandName == ($n + "-brand-3") and .city == "Syros" and .vatNumber == "987654321" and .directorName == "Bob Director"' > /dev/null

step "Upload logo" "Open the company and choose a logo while the upload fails; an error toast shows and no Delete button. Choose it again; the Delete button shows and the backend holds the logo before any Save."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: '$name_b', exact: true }).click();
  await page.waitForURL('**/settings/companies/$id');
  await page.waitForFunction(() => document.querySelector('input[name=\"company.vatNumber\"]')?.value);
  await page.route('**/api/companies/$id/logo', route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }));
  try {
    await page.locator('input[type=\"file\"]').setInputFiles('$logo');
    await page.getByRole('alert').filter({ hasText: 'The upload failed. Please try again.' }).waitFor();
    if (await page.getByRole('button', { name: 'Delete', exact: true }).count()) throw new Error('Delete shows after a failed upload');
  } finally {
    await page.unroute('**/api/companies/$id/logo');
  }
  await page.locator('input[type=\"file\"]').setInputFiles('$logo');
  await page.getByRole('button', { name: 'Delete', exact: true }).waitFor();
}" > /dev/null
wait_for 15 logo_is_set > /dev/null
pw.sh screenshot --filename="$EVIDENCE/logo-uploaded.png" > /dev/null

step "Delete logo" "Choose Delete on the logo while the delete fails; an error toast shows and the logo and fields stay. Choose Delete again; it disappears from the page and the company, and every field of the form is emptied."
pw.sh run-code "async page => {
  await page.route('**/api/companies/$id/logo', route => route.request().method() === 'DELETE' ? route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }) : route.continue());
  try {
    await page.getByRole('button', { name: 'Delete', exact: true }).click();
    await page.getByRole('alert').filter({ hasText: 'The image could not be deleted. Please try again.' }).waitFor();
    await page.getByRole('button', { name: 'Delete', exact: true }).waitFor();
    const name = await page.locator('input[name=\"company.registeredName\"]').inputValue();
    if (name !== '$name_b') throw new Error('a failed delete emptied the form: ' + name);
  } finally {
    await page.unroute('**/api/companies/$id/logo');
  }
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await page.getByRole('button', { name: 'Delete', exact: true }).waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.querySelector('input[name=\"company.registeredName\"]')?.value === '');
  const filled = await page.evaluate(() => [...document.querySelectorAll('input[name^=\"company.\"]')].filter(input => input.name !== 'company.phone' && input.value !== '').map(input => input.name));
  if (filled.length) throw new Error('fields still filled after Delete: ' + filled.join(', '));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/logo-deleted.png" > /dev/null
wait_for 15 logo_is_gone > /dev/null
api.sh --as "$owner" GET "/api/companies/$id" | jq -e --arg r "$name_b" '.registeredName == $r' > /dev/null

step "Add company with logo first" "Open the add form and choose a logo before saving; a draft company with that logo is created and the list shows it as Company #id."
pw.sh run-code "async page => {
  await page.goto('$WEB/settings/companies/add');
  await page.locator('input[name=\"company.registeredName\"]').waitFor();
  await page.waitForFunction(() => (document.querySelector('select[name=\"company.country.id\"]')?.options.length ?? 0) > 1);
  await page.locator('input[type=\"file\"]').setInputFiles('$logo');
  await page.getByRole('button', { name: 'Delete', exact: true }).waitFor();
}" > /dev/null
draft_is_listed() { api.sh --as "$owner" GET /api/companies | jq -e 'map(select(.status == "DRAFT" and .logo != null)) | length == 1'; }
wait_for 15 draft_is_listed > /dev/null
draft=$(api.sh --as "$owner" GET /api/companies | jq -er 'map(select(.status == "DRAFT"))[0].id')
pw.sh run-code "async page => {
  await page.getByRole('link', { name: 'Back', exact: true }).click();
  await page.waitForURL(url => url.pathname === '/settings/companies');
  await page.getByRole('link', { name: 'Company #$draft', exact: true }).waitFor();
}" > /dev/null

step "Open draft" "Choose Company #id; its page is titled Companies because the company has no name."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: 'Company #$draft', exact: true }).click();
  await page.waitForURL('**/settings/companies/$draft');
  await page.getByRole('button', { name: 'Delete', exact: true }).waitFor();
  await page.getByRole('heading', { name: 'Companies', exact: true, level: 1 }).waitFor();
}" > /dev/null

step "Phone required" "Fill every field except the phone and choose Save; Phone is required shows and the draft is not saved."
fill_company "$name_c" "$n-brand-3" Attica Lavrio 19500 "3 Harbour Road" "" "" "logo-first-$stamp@example.com" "" EL 111222333 "Cy Director" yes
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('Phone is required', { exact: true }).waitFor();
  if (!page.url().endsWith('/settings/companies/$draft')) throw new Error('left the draft page: ' + page.url());
}" > /dev/null
api.sh --as "$owner" GET "/api/companies/$draft" | jq -e '.status == "DRAFT" and .registeredName == null' > /dev/null

step "Complete draft" "Fill the phone and choose Save; the list shows the registered name and the company is active."
pw.sh run-code "async page => { const phone = page.locator('input[name=\"company.phone\"]'); await phone.click(); await phone.press('End'); await phone.pressSequentially('6955555555'); }" > /dev/null
save_to_list
pw.sh run-code "async page => { await page.getByRole('link', { name: '$name_c', exact: true }).waitFor(); }" > /dev/null
api.sh --as "$owner" GET "/api/companies/$draft" | jq -e --arg r "$name_c" '.status == "ACTIVE" and .registeredName == $r and .phone.value == "306955555555" and .logo != null' > /dev/null

step "Save without country" "Fill every field except the country and choose Save; Choose a country shows and the form stays open."
pw.sh run-code "async page => {
  await page.goto('$WEB/settings/companies/add');
  await page.locator('input[name=\"company.registeredName\"]').waitFor();
}" > /dev/null
fill_company "$n-no-country-$stamp" "$n-brand-4" Attica Lavrio 19500 "4 Harbour Road" "" 6944444444 "no-country-$stamp@example.com" "" EL 444555666 "Di Director" ""
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('Choose a country', { exact: true }).waitFor({ timeout: 6000 });
  if (!page.url().endsWith('/settings/companies/add')) throw new Error('the form closed: ' + page.url());
  await page.screenshot({ path: '$EVIDENCE/company-no-country.png' });
}" > /dev/null
api.sh --as "$owner" GET /api/companies | jq -e --arg r "$n-no-country-$stamp" 'map(select(.registeredName == $r)) | length == 0' > /dev/null
