# Choose or start a company on the company step of a skipper listing, for owners with no, one or several companies.
# touches: src/components/business/profile/crew-listing-company-details.tsx src/components/business/profile/crew-listing-company-preview.tsx src/hooks/settings/use-countries.ts
# expects: the company step shows nothing until the listing has loaded (crew-listing-company-details.tsx: CrewListingCompanyDetails) -> Loading holds back the step
# expects: the company select lists every company of the owner (crew-listing-company-details.tsx: CrewListingCompanyDetails) -> Draft company opens in the form
# expects: a draft company on the listing opens in the form with no divider and no Add new company button (crew-listing-company-details.tsx: CrewListingCompanyDetails) -> Draft company opens in the form
# expects: choosing an approved company hides the form and offers the divider and Add new company (crew-listing-company-details.tsx: CrewListingCompanyDetails, crew-listing-company-details.tsx: onCompanySelect) -> Pick the approved company
# expects: the approved company's details list its registered name, brand, country, city, zip, address, phone, email, VAT code and number and director (crew-listing-company-preview.tsx: CrewListingCompanyPreview) -> Pick the approved company
# expects: Add new company (the listing crew company new button button of crew-listing-company-details.tsx) opens an empty form under a New company title (crew-listing-company-details.tsx: CrewListingCompanyDetails) -> Start a new company
# expects: choosing a draft company loads its saved values into the form and leaves new-company mode (crew-listing-company-details.tsx: onCompanySelect) -> Pick the draft company
# expects: an owner with no company gets the form at once, with no select and no Add new company button (crew-listing-company-details.tsx: CrewListingCompanyDetails) -> No company yet
# expects: an owner with one draft company gets its form and no select (crew-listing-company-details.tsx: CrewListingCompanyDetails) -> Single draft company
# expects: an owner with one approved company and none on the listing gets the select on its prompt above an empty form, with no divider and no Add new company button (crew-listing-company-details.tsx: CrewListingCompanyDetails) -> Single approved company
# expects: on the Greek site the approved company's details name its country in Greek (crew-listing-company-preview.tsx: countryName, use-countries.ts: countryName) -> Company details in Greek

stamp=${EPOCHSECONDS: -5}
pa=verify-wizard-company-a-$stamp
pb=verify-wizard-company-b-$stamp
pc=verify-wizard-company-c-$stamp
pd=verify-wizard-company-d-$stamp
a=$pa-owner@example.com
b=$pb-owner@example.com
c=$pc-owner@example.com
d=$pd-owner@example.com
draftname="Verify Draft $stamp Ltd"

cleanup() {
  skipper.sh delete "$pa" || true
  wizard-draft.sh delete "$pb" || true
  wizard-draft.sh delete "$pc" || true
  skipper.sh delete "$pd" || true
}
create_approved_company() {
  local prefix=$1 owner=$1-owner@example.com company
  account.sh create "$owner" business "$prefix" "$prefix-Skipper" > /dev/null
  company=$(jq -nc --arg p "$prefix" '{
    registeredName: ($p + " Sailing Ltd"), brandName: ($p + " Sailing"), country: {id: 1}, city: "Athens",
    zip: "10431", address: "1 Harbour Street", phone: {dialCode: "30", rawValue: "6912345678", value: "306912345678"},
    email: ($p + "-company@example.com"), vatCode: "EL", vatNumber: "123456789", directorName: ($p + " " + $p + "-Skipper")
  }')
  api.sh --as "$owner" POST /api/companies "$company" | jq -e '.status == "ACTIVE"' > /dev/null
}

company_url() { echo "$WEB/listing/crew/$1/company"; }
settle="await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));"

step "Loading holds back the step" "Open the company step of an owner with an approved and a draft company while the listing request is held back; no select or form shows. Releasing it shows the select."
create_approved_company "$pa"
aid=$(api.sh --as "$a" POST /api/business/listings/skippers | jq -er .id)
body=$(jq -nc --arg n "$draftname" '{step: "STEP_4", company: {registeredName: $n, brandName: "Draft Brand", country: {id: 1}, city: "Piraeus", zip: "18510", address: "2 Quay Road", phone: {dialCode: "+30", rawValue: "6987654321", value: "306987654321"}, email: "draft@example.com", vatCode: "EL", vatNumber: "987654321", directorName: "Dora Draft"}}')
api.sh --as "$a" PUT "/api/business/listings/skippers/$aid" "$body" > /dev/null
companies=$(api.sh --as "$a" GET /api/companies)
activecompany=$(jq -c '[.[] | select(.status == "ACTIVE")][0]' <<< "$companies")
activeid=$(jq -r '.id' <<< "$activecompany")
draftid=$(jq -r --arg n "$draftname" '[.[] | select(.status == "DRAFT" and .registeredName == $n)][0].id' <<< "$companies")
signin.sh "$a" /settings
pw.sh run-code "async page => {
  let release;
  const gate = new Promise(r => { release = r; });
  let seen;
  const arrived = new Promise(r => { seen = r; });
  const listing = url => url.pathname.endsWith('/api/business/listings/skippers/$aid');
  await page.route(listing, async route => { seen(); await gate; await route.continue(); });
  await page.goto('$(company_url "$aid")', { waitUntil: 'commit' });
  await arrived;
  await page.getByRole('heading', { name: 'Company Details', level: 1 }).waitFor();
  $settle
  if (await page.getByRole('combobox', { name: 'Company', exact: true }).count() || await page.getByRole('textbox', { name: 'Registered name' }).count()) throw new Error('company fields show before the listing has loaded');
  release();
  await page.getByRole('combobox', { name: 'Company', exact: true }).waitFor();
  await page.unroute(listing);
}" > /dev/null

step "Draft company opens in the form" "The select lists the approved and the draft company with the draft one chosen; its values fill the form and there is no divider and no Add new company button."
pw.sh run-code "async page => {
  await page.goto('$(company_url "$aid")');
  const select = page.getByRole('combobox', { name: 'Company', exact: true });
  await select.waitFor();
  await page.getByRole('textbox', { name: 'Registered name' }).waitFor();
  const options = await select.locator('option').allTextContents();
  if (options.length !== 3 || !options.includes('$draftname') || !options.includes('$pa Sailing Ltd')) throw new Error('the select lists ' + JSON.stringify(options));
  if (await select.inputValue() !== '$draftid') throw new Error('the draft company is not chosen');
  if (await page.getByRole('textbox', { name: 'Registered name' }).inputValue() !== '$draftname') throw new Error('the form does not hold the draft company');
  if (await page.getByRole('textbox', { name: 'City' }).inputValue() !== 'Piraeus') throw new Error('the city is not filled');
  if (await page.getByRole('button', { name: 'Add new company' }).count() || await page.getByText('or', { exact: true }).count()) throw new Error('the divider or the new company button shows beside the draft form');
  if (await page.getByRole('heading', { name: 'Company details', level: 2, exact: true }).count()) throw new Error('the details preview shows for a draft company');
}" > /dev/null

step "Pick the approved company" "Choose the approved company; the form is replaced by its details, and the divider and Add new company button show."
expected=$(jq -c '{"Registered name": .registeredName, "Brand name": .brandName, "Country": .country.name, "City": .city, "Zip code": .zip, "Address": .address, "Phone": ("+" + .phone.value), "Email": .email, "Vat code": .vatCode, "Vat number": .vatNumber, "Director name": .directorName}' <<< "$activecompany")
pw.sh run-code "async page => {
  await page.getByRole('combobox', { name: 'Company', exact: true }).selectOption('$activeid');
  await page.getByRole('heading', { name: 'Company details', level: 2, exact: true }).waitFor();
  await page.getByRole('button', { name: 'Add new company' }).waitFor();
  await page.getByText('or', { exact: true }).waitFor();
  if (await page.getByRole('textbox', { name: 'Registered name' }).count()) throw new Error('the form still shows for an approved company');
  await page.locator('dt', { hasText: /^Country$/ }).waitFor();
  const facts = await page.locator('dt').evaluateAll(terms => Object.fromEntries(terms.map(term => [term.textContent, term.nextElementSibling.textContent])));
  const expected = $expected;
  if (JSON.stringify(Object.entries(facts)) !== JSON.stringify(Object.entries(expected))) throw new Error('the details are ' + JSON.stringify(facts));
  await page.screenshot({ path: '$EVIDENCE/company-preview.png' });
}" > /dev/null

step "Start a new company" "Choose Add new company; a New company heading and an empty form show, the select is back on its prompt, and the divider, button and details are gone."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Add new company' }).click();
  await page.getByRole('heading', { name: 'New company', level: 2 }).waitFor();
  await page.getByRole('textbox', { name: 'Registered name' }).waitFor();
  if (await page.getByRole('textbox', { name: 'Registered name' }).inputValue() !== '') throw new Error('the new company form is not empty');
  const chosen = await page.getByRole('combobox', { name: 'Company', exact: true }).evaluate(s => s.selectedOptions[0].textContent);
  if (chosen !== 'Select a company') throw new Error('the select shows ' + chosen);
  if (await page.getByRole('button', { name: 'Add new company' }).count() || await page.getByText('or', { exact: true }).count()) throw new Error('the divider or the button stays beside the new form');
  if (await page.getByRole('heading', { name: 'Company details', level: 2, exact: true }).count()) throw new Error('the details still show');
}" > /dev/null

step "Pick the draft company" "Choose the draft company; the New company heading goes and the form holds the draft company's saved values."
pw.sh run-code "async page => {
  await page.getByRole('combobox', { name: 'Company', exact: true }).selectOption('$draftid');
  await page.getByRole('heading', { name: 'New company', level: 2 }).waitFor({ state: 'detached' });
  if (await page.getByRole('textbox', { name: 'Registered name' }).inputValue() !== '$draftname') throw new Error('the form does not hold the draft company');
  if (await page.getByRole('textbox', { name: 'City' }).inputValue() !== 'Piraeus') throw new Error('the city is not filled');
  if (await page.getByRole('textbox', { name: 'Director name' }).inputValue() !== 'Dora Draft') throw new Error('the director is not filled');
}" > /dev/null

step "No company yet" "An owner with no company opens the company step; the form shows at once with no select, no divider, no Add new company button and no New company title."
account.sh create "$b" business Verify NoCompany > /dev/null
bid=$(api.sh --as "$b" POST /api/business/listings/skippers | jq -er .id)
signin.sh "$b" /settings
pw.sh run-code "async page => {
  await page.goto('$(company_url "$bid")');
  await page.getByRole('textbox', { name: 'Registered name' }).waitFor();
  if (await page.getByRole('textbox', { name: 'Registered name' }).inputValue() !== '') throw new Error('the form is not empty');
  if (await page.getByRole('combobox', { name: 'Company', exact: true }).count()) throw new Error('the company select shows without companies');
  if (await page.getByRole('button', { name: 'Add new company' }).count() || await page.getByText('or', { exact: true }).count()) throw new Error('the divider or the button shows without companies');
  if (await page.getByRole('heading', { name: 'New company', level: 2 }).count()) throw new Error('the New company title shows without companies');
}" > /dev/null

step "Single draft company" "An owner whose only company is a draft opens the company step; its form shows filled in with no select and no Add new company button."
cid=$(wizard-draft.sh create "$pc" | jq -er .listingId)
signin.sh "$c" /settings
pw.sh run-code "async page => {
  await page.goto('$(company_url "$cid")');
  await page.getByRole('textbox', { name: 'Registered name' }).waitFor();
  await page.waitForFunction(() => Array.from(document.querySelectorAll('input')).some(i => i.value === '$pc Sailing Ltd'));
  if (await page.getByRole('combobox', { name: 'Company', exact: true }).count()) throw new Error('the select shows for a single draft company');
  if (await page.getByRole('button', { name: 'Add new company' }).count()) throw new Error('the new company button shows beside the draft form');
}" > /dev/null

step "Single approved company" "An owner whose only company is approved opens the company step; the select shows on its prompt above an empty form with no divider and no Add new company button, and choosing the company shows its details."
create_approved_company "$pd"
did=$(api.sh --as "$d" POST /api/business/listings/skippers | jq -er .id)
signin.sh "$d" /settings
pw.sh run-code "async page => {
  await page.goto('$(company_url "$did")');
  const select = page.getByRole('combobox', { name: 'Company', exact: true });
  await select.waitFor();
  await page.getByRole('textbox', { name: 'Registered name' }).waitFor();
  const chosen = await select.evaluate(s => s.selectedOptions[0].textContent);
  if (chosen !== 'Select a company') throw new Error('the select shows ' + chosen);
  if (await page.getByRole('textbox', { name: 'Registered name' }).inputValue() !== '') throw new Error('the form is not empty');
  if (await page.getByRole('button', { name: 'Add new company' }).count() || await page.getByText('or', { exact: true }).count()) throw new Error('the divider or the button shows beside the empty form');
  if (await page.getByRole('heading', { name: 'Company details', level: 2, exact: true }).count()) throw new Error('the details show before a company is chosen');
  await select.selectOption({ label: '$pd Sailing Ltd' });
  await page.getByRole('heading', { name: 'Company details', level: 2, exact: true }).waitFor();
  await page.getByRole('textbox', { name: 'Registered name' }).waitFor({ state: 'detached' });
}" > /dev/null

step "Company details in Greek" "Open the same step on the Greek site and choose the approved company; its details show the country as Ελλάδα."
pw.sh run-code "async page => {
  await page.goto('$WEB/el/listing/crew/$did/company');
  const select = page.getByRole('combobox').filter({ has: page.locator('option', { hasText: '$pd Sailing Ltd' }) });
  await select.selectOption({ label: '$pd Sailing Ltd' });
  await page.locator('dt', { hasText: /^Χώρα$/ }).locator('xpath=following-sibling::dd[1]').filter({ hasText: /^Ελλάδα$/ }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/company-preview-greek.png' });
}" > /dev/null
