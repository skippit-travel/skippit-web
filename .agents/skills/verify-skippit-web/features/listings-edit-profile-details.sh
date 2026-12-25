# Edit a skipper listing's description, languages, departure and cruising areas, phone and birth date in place on its profile page.
# touches: src/components/business/listing/listing-section.tsx src/components/business/profile/edit/business-profile-edit.tsx src/pages/business/listings/skippers/[id]/index.tsx src/components/general/inputs/date-picker-input.tsx src/components/general/places/places-input.tsx src/components/general/inputs/multi-select-input.tsx
# covers: /business/listings/skippers/[id]
# expects: the page shows the listing's name, breadcrumbs and a View profile link to its public profile (index.tsx: BusinessListingsSkippersPage) -> Open profile
# expects: each row shows its current value: description, languages, departure and cruising areas with their parent place, phone, birth date, licence types and qualifications (business-profile-edit.tsx: BusinessProfileEdit, labelsOf) -> Open profile
# expects: licence types and qualifications cannot be edited and point to support (business-profile-edit.tsx: BusinessProfileEdit, tip) -> Open profile
# expects: the description accepts at most 1500 characters (business-profile-edit.tsx: BusinessProfileEdit) -> Limit description length
# expects: Cancel closes an editor and restores the stored value (business-profile-edit.tsx: BusinessProfileEdit, cancel, EditForm) -> Cancel description edit, Save languages, Save areas, Save phone, Save birth date
# expects: Save stores the description and shows it with its line breaks (index.tsx: onBioSubmit, save; business-profile-edit.tsx: EditForm) -> Save description
# expects: Save stores the chosen languages and shows their names (index.tsx: onLanguagesSubmit, save; multi-select-input.tsx: MultiSelectInput, toggle) -> Save languages
# expects: Save stores the chosen departure and cruising areas and shows them with their parent place (index.tsx: onDepartureAreasSubmit, onCruisingAreasSubmit, save; places-input.tsx: PlacesInput, onAdd) -> Save areas
# expects: departure areas cannot be left empty: an error shows and Save stores nothing (business-profile-edit.tsx: BusinessProfileEdit) -> Save areas
# expects: a region added to the departure areas makes every marina in it a departure of the skipper (index.tsx: onDepartureAreasSubmit) -> Save areas
# expects: Save stores the phone number with its dial code and shows it as +<dial code> <number> (index.tsx: onPhoneSubmit, save) -> Save phone
# expects: Save stores the birth date as picked and shows it as d MMM yyyy, and no date later than 18 years ago can be chosen (index.tsx: onBirthSubmit, save; business-profile-edit.tsx: BusinessProfileEdit; date-picker-input.tsx: DatePickerInput; date.ts: formatDateOnly, parseDateOnly) -> Save birth date
# expects: every saved value is still there after a reload (index.tsx: BusinessListingsSkippersPage) -> Reload profile, Save birth date

prefix=verify-listings-edit-profile
cleanup() { skipper.sh delete "$prefix" || true; }
cleanup

info=$(skipper.sh create "$prefix")
id=$(jq -r .skipperId <<< "$info")
owner=$(jq -r .ownerEmail <<< "$info")
first=$(jq -r .firstName <<< "$info")
title="$first v."
bio=$(printf 'Verify bio %s first line\nsecond line' "$EPOCHSECONDS")
bio_js=$(jq -Rn --arg v "$bio" '$v')
listing=/api/business/listings/skippers/$id
marina=$(place.sh ref 'Olympic Marina')
dodecanese=$(place.sh ref Dodecanese)
ionian=$(place.sh ref 'Ionian Islands')

step "Open profile" "The owner opens the listing's profile page; it shows the name, breadcrumbs, a View profile link, every row with its stored value, and the support notes on licence types and qualifications."
signin.sh "$owner" "/business/listings/skippers/$id"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: '$title', level: 1 }).waitFor();
  const row = title => page.getByRole('heading', { name: title, exact: true }).locator('xpath=../..');
  const expectText = async (title, text) => {
    const actual = await row(title).innerText();
    if (!actual.includes(text)) throw new Error(title + ' shows ' + JSON.stringify(actual) + ', not ' + text);
  };
  await expectText('Description', '$first skipper bio');
  await expectText('Speaks', 'English, Greek');
  await expectText('Departs from', 'Olympic Marina, Lavrio');
  await expectText('Cruises around', 'Cyclades, Greece');
  await expectText('Phone', '6912345678');
  await expectText('Date of Birth', '20 May 1985');
  const licences = await row('Licence Types').innerText();
  if (!/Sailboat, Motorboat|Motorboat, Sailboat/.test(licences)) throw new Error('Licence Types shows ' + JSON.stringify(licences) + ', not Sailboat and Motorboat');
  await expectText('Licence Types', 'please contact us at');
  await expectText('Qualifications', 'International Certificate of Competence');
  await expectText('Qualifications', 'please contact us at');
  if (await row('Licence Types').getByRole('button', { name: 'Edit' }).count()) throw new Error('licence types can be edited');
  if (await row('Qualifications').getByRole('button', { name: 'Edit' }).count()) throw new Error('qualifications can be edited');
  const view = page.getByRole('link', { name: 'View profile' });
  if ((await view.getAttribute('href')) !== '/profiles/$id' || (await view.getAttribute('target')) !== '_blank') throw new Error('View profile does not open /profiles/$id in a new tab');
  const crumbs = page.getByRole('navigation', { name: 'Breadcrumb' });
  if ((await crumbs.getByRole('link', { name: 'My Dashboard' }).getAttribute('href')) !== '/business/dashboard') throw new Error('bad dashboard crumb');
  if ((await crumbs.getByRole('link', { name: 'My Listings' }).getAttribute('href')) !== '/business/listings') throw new Error('bad listings crumb');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/profile-before.png" > /dev/null

step "Limit description length" "Edit the description and type 1600 characters; the textarea keeps only 1500."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Description', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  const area = page.getByRole('textbox', { name: 'Description' });
  await area.fill('');
  await page.keyboard.insertText('x'.repeat(1600));
  const length = await area.evaluate(element => element.value.length);
  if (length !== 1500 || (await area.getAttribute('maxlength')) !== '1500') throw new Error('the description holds ' + length + ' characters');
}" > /dev/null

step "Cancel description edit" "Type a new description and choose Cancel; the editor closes and the old description stays, in the page and in the backend."
pw.sh run-code "async page => {
  await page.getByRole('textbox', { name: 'Description' }).fill('verify-cancelled description');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('textbox', { name: 'Description' }).waitFor({ state: 'detached' });
  const row = page.getByRole('heading', { name: 'Description', exact: true }).locator('xpath=../..');
  await row.getByText('$first skipper bio').waitFor();
}" > /dev/null
api.sh --as "$owner" GET "$listing" | jq -e --arg f "$first" '.values.bio | startswith($f + " skipper bio")' > /dev/null

step "Save description" "Edit the description, enter two lines and choose Save; the editor closes, both lines show and the backend stores the text."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Description', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'Description' }).fill($bio_js);
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('textbox', { name: 'Description' }).waitFor({ state: 'detached' });
  await row.getByText('second line').waitFor();
  const lines = await row.locator('span.whitespace-pre-line').evaluate(element => element.innerText);
  if (lines !== $bio_js) throw new Error('the description shows ' + JSON.stringify(lines));
}" > /dev/null
api.sh --as "$owner" GET "$listing" | jq -e --arg b "$bio" --arg i "$ionian" '.values.bio == $b' > /dev/null

step "Save languages" "Edit Speaks, choose Spanish and clear Greek, cancel once, then choose them again and Save; the row lists English, Spanish and the backend stores those two languages."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Speaks', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.locator('button[name=languages]').click();
  await page.getByRole('option', { name: 'Spanish' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'detached' });
  await row.getByText('English, Greek', { exact: true }).waitFor();
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.locator('button[name=languages]').click();
  await page.getByRole('option', { name: 'Spanish' }).click();
  await page.getByRole('option').filter({ hasText: 'Greek' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'detached' });
  await row.getByText('English, Spanish', { exact: true }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET "$listing" | jq -e '[.values.languages[].id] | sort == [1, 53]' > /dev/null

step "Save areas" "Edit Departs from, remove its only place: an error asks for one and Save keeps the editor open; cancel. Then add the Dodecanese and Save; the row shows both and the skipper now departs from the Kos and Rhodes marinas too. Edit Cruises around, swap Cyclades for the Ionian Islands and Save."
pw.sh run-code "async page => {
  const row = title => page.getByRole('heading', { name: title, exact: true }).locator('xpath=../..');
  const add = async (button, query, name) => {
    await page.getByRole('button', { name: button }).click();
    await page.getByPlaceholder('Search islands, regions and marinas').fill(query);
    await page.getByRole('listbox').getByRole('option', { name: new RegExp('^' + name) }).click();
  };
  await row('Departs from').getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Remove Olympic Marina' }).click();
  await page.getByRole('alert').filter({ hasText: 'Choose at least one place you depart from' }).waitFor();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'detached' });
  await row('Departs from').getByText('Olympic Marina, Lavrio', { exact: true }).waitFor();
  await row('Departs from').getByRole('button', { name: 'Edit' }).click();
  await add('Add a departure area', 'dodec', 'Dodecanese');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'detached' });
  await row('Departs from').getByText('Olympic Marina, Lavrio · Dodecanese, Greece', { exact: true }).waitFor();
  await row('Cruises around').getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Remove Cyclades' }).click();
  await add('Add a cruising area', 'ionian', 'Ionian Islands');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'detached' });
  await row('Cruises around').getByText('Ionian Islands, Greece', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/areas-saved.png" > /dev/null
api.sh --as "$owner" GET "$listing" | jq -e --arg m "$marina" --arg d "$dodecanese" --arg i "$ionian" '[.values.departureAreas[].ref] == [$m, $d] and [.values.cruisingAreas[].ref] == [$i]' > /dev/null
api.sh GET "/api/product/crew/$id/departures" | tee "$EVIDENCE/departures.json" | jq -e '[.[].name] == ["Kos Marina", "Olympic Marina", "Rhodes Marina"]' > /dev/null

step "Save phone" "Edit Phone, type a number and cancel once, then type +49 15123456789 and Save; the row shows +49 15123456789 and the backend stores the dial code and number."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Phone', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  const phone = page.locator('input[name=phone]');
  await phone.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Backspace');
  await phone.pressSequentially('+4915000000000', { delay: 40 });
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'detached' });
  await row.getByText('6912345678').waitFor();
  await row.getByRole('button', { name: 'Edit' }).click();
  await phone.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Backspace');
  await phone.pressSequentially('+4915123456789', { delay: 40 });
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'detached' });
  await row.getByText('+49 15123456789', { exact: true }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET "$listing" | jq -e '.values.phone.dialCode == "49" and .values.phone.rawValue == "15123456789" and .values.phone.value == "4915123456789"' > /dev/null

step "Reload profile" "Reload the page; the description, languages, departure and cruising areas and phone show the saved values."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('heading', { name: '$title', level: 1 }).waitFor();
  const row = title => page.getByRole('heading', { name: title, exact: true }).locator('xpath=../..');
  const expectText = async (title, text) => {
    await row(title).getByText(text, { exact: true }).waitFor();
  };
  await row('Description').getByText('second line').waitFor();
  await expectText('Speaks', 'English, Spanish');
  await expectText('Departs from', 'Olympic Marina, Lavrio · Dodecanese, Greece');
  await expectText('Cruises around', 'Ionian Islands, Greece');
  await expectText('Phone', '+49 15123456789');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/profile-after.png" > /dev/null
api.sh --as "$owner" GET "$listing" | tee "$EVIDENCE/listing.json" | jq -e --arg b "$bio" --arg i "$ionian" '.values.bio == $b and ([.values.languages[].id] | sort == [1, 53]) and ([.values.cruisingAreas[].ref] == [$i]) and .values.phone.value == "4915123456789"' > /dev/null

step "Save birth date" "Edit Date of Birth, pick another date and cancel once, then pick 15 March 1990 and Save; the row shows 15 Mar 1990, the year list stops 18 years ago, and the backend stores 1990-03-15."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Date of Birth', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.locator('button[name=birthday]').click();
  const years = await page.getByRole('combobox', { name: 'Choose the Year' }).locator('option').allTextContents();
  const latest = await page.evaluate(() => new Date().getFullYear() - 18);
  if (Number(years[years.length - 1]) !== latest) throw new Error('the latest year offered is ' + years[years.length - 1] + ', not ' + latest);
  await page.getByRole('combobox', { name: 'Choose the Year' }).selectOption('1990');
  await page.getByRole('combobox', { name: 'Choose the Month' }).selectOption({ label: 'March' });
  await page.getByRole('button', { name: /March 1st, 1990/ }).click();
  await page.getByRole('grid').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'detached' });
  await row.getByText('20 May 1985', { exact: true }).waitFor();
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.locator('button[name=birthday]').click();
  await page.getByRole('combobox', { name: 'Choose the Year' }).selectOption('1990');
  await page.getByRole('combobox', { name: 'Choose the Month' }).selectOption({ label: 'March' });
  await page.getByRole('button', { name: /March 15th, 1990/ }).click();
  await page.getByRole('grid').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'detached' });
  await row.getByText('15 Mar 1990', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/birth-saved.png" > /dev/null
pw.sh run-code "async page => {
  page.setDefaultTimeout(8000);
  await page.reload();
  const row = page.getByRole('heading', { name: 'Date of Birth', exact: true }).locator('xpath=../..');
  await row.getByText('15 Mar 1990', { exact: true }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET "$listing" | tee "$EVIDENCE/listing-birth.json" | jq -e '.values.birthday == "1990-03-15"' > /dev/null
