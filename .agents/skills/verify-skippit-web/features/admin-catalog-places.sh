# Curate the market's countries and its places in the admin: open a country for business, build a region, destination and departure point, and see what a change would hide before it is made.
# touches: src/components/cms/table/translation-fields.tsx src/components/cms/table/crud-table.tsx src/pages/admin/countries.tsx src/pages/admin/places.tsx src/hooks/cms/use-impact-text.ts src/components/general/fields/lines-field.tsx
# covers: /admin/countries, /admin/places
# shares: nausys: reads the seeded link of Alimos Marina to the Nausys stub location
# expects: the countries table lists each country with its ID, status, ISO, English name, market, what uses it and its company addresses (countries.tsx: AdminCountriesPage) -> Open countries
# expects: the record dialog has a name field for each of the 13 languages, English first (translation-fields.tsx: TranslationFields) -> Add and cancel country
# expects: Cancel in the dialog closes it and stores nothing (countries.tsx: AdminCountriesPage) -> Add and cancel country
# expects: Save stores the country's status, ISO, code, closed market and all 13 name translations (countries.tsx: AdminCountriesPage; translation-fields.tsx: TranslationFields) -> Add country
# expects: Edit opens the country's stored values, and Save stores an opened market, a new status and a changed name translation without a warning (countries.tsx: AdminCountriesPage) -> Open the market
# expects: the places table lists each place with its ID, status, kind, name, the places above it, whether it is open and what uses it (places.tsx: AdminPlacesPage; use-impact-text.ts: useImpactText) -> Open places
# expects: a region goes under a country, a destination under a region and a departure point under a destination, chosen from the Parent select (places.tsx: AdminPlacesPage) -> Build places
# expects: the Nausys location field shows only for a departure point (places.tsx: NausysField) -> Build places
# expects: Save stores a departure point's other names one per line and its coordinates, and the public place search finds it by another name (places.tsx: AdminPlacesPage; lines-field.tsx: LinesField) -> Build places
# expects: a place saved with no parent is refused with the save error notification and the dialog stays open (places.tsx: AdminPlacesPage; crud-table.tsx: onSubmit) -> Place without parent
# expects: disabling a place in use first warns with what it would hide, and declining stores nothing (places.tsx: AdminPlacesPage; crud-table.tsx: onSubmit) -> Warn before disabling
# expects: closing a place nothing uses saves without a warning (places.tsx: AdminPlacesPage; use-impact-text.ts: isInUse) -> Close an unused place
# expects: moving a place in use is refused before saving, with an error that says what uses it (places.tsx: AdminPlacesPage; crud-table.tsx: onSubmit) -> Refuse a move
# expects: deleting a place in use is refused with the delete error notification (crud-table.tsx: onDelete) -> Refuse a delete
# expects: closing a country's market warns with what it would hide; once confirmed, its skippers no longer depart from there (countries.tsx: AdminCountriesPage) -> Close the market
# expects: the Nausys location column shows a departure point's saved link even when the Nausys locations answer arrives after the admin searched the places list, and the search stays (places.tsx: AdminPlacesPage) -> Late Nausys answer

admin=verify-admin-catalog-places-1@example.com
p=verify-admin-catalog-places-
crew=verify-acp-crew
admin_api() { api.sh --as "$admin" "$@"; }
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")
answer="const answer = async button => { const warning = page.getByRole('dialog').filter({ hasText: 'Continue?' }); await warning.getByRole('button', { name: button, exact: true }).click(); await warning.waitFor({ state: 'detached' }); };"
ours="select id from skp_place where name->>'textEN' like '$p%'"

cleanup() {
  skipper.sh delete "$crew" > /dev/null || true
  db.sh "delete from skp_crew_area where place_fk in ($ours); delete from skp_place_mapping where place_fk in ($ours); delete from skp_place where kind = 'DEPARTURE_POINT' and id in ($ours); delete from skp_place where kind = 'DESTINATION' and id in ($ours); delete from skp_place where id in ($ours); delete from skp_country where code like '$p%'" > /dev/null
}

step "Open countries" "Sign in as an admin and open /admin/countries; Greece is listed as ACTIVE with ISO GR and an open market."
account.sh create "$admin" admin Verify Admin > /dev/null
cleanup
signin.sh "$admin" /admin/countries
pw.sh run-code "async page => { $lib
  const greece = rowOf(page, 'Greece');
  await greece.waitFor();
  const shown = await texts(greece);
  if (shown[1] !== 'ACTIVE' || shown.slice(3, 6).join() !== 'GR,Greece,Open') throw new Error('Greece shows ' + shown.join('|'));
  if (!/^\d+ places? · \d+ crew members? · \d+ yachts? · \d+ upcoming bookings?$/.test(shown[6])) throw new Error('Greece is used by ' + shown[6]);
  for (const header of ['ID', 'Status', 'Code', 'ISO', 'Name', 'Market', 'In use', 'Company addresses']) await page.getByRole('columnheader', { name: header, exact: true }).waitFor();
}" > /dev/null

step "Add and cancel country" "Add a record; the dialog has 13 name fields; type a value and choose Cancel; the dialog closes and nothing is listed or stored."
pw.sh run-code "async page => { $lib
  const dialog = await addRecord(page);
  const names = await dialog.locator('input[name^=\"nameTranslations.text\"]').evaluateAll(inputs => inputs.map(input => input.name.replace('nameTranslations.text', '')));
  if (names.join(' ') !== 'EN EL DE HR IT SI RU CZ FR PL SK NL ES') throw new Error('name fields: ' + names.join(' '));
  await fillField(dialog, 'code', '${p}cancelled');
  await fillField(dialog, 'nameTranslations.textEN', '${p}typed-and-cancelled');
  await cancelRecord(dialog);
  await rowOf(page, 'Greece').waitFor();
  if (await page.getByRole('cell', { name: '${p}typed-and-cancelled', exact: true }).count()) throw new Error('the cancelled country is listed');
}" > /dev/null
admin_api GET /api/admin/countries | jq -e --arg c "${p}cancelled" 'all(.code != $c)' > /dev/null

step "Add country" "Add a record with ISO VC, a code, status DISABLED, the market left closed and all 13 names, and Save; the row shows them with the code and the backend stores every value."
pw.sh run-code "async page => { $lib
  const dialog = await addRecord(page);
  await fillField(dialog, 'iso', 'VC');
  await fillField(dialog, 'code', '${p}country');
  await pick(dialog, 'status', 'DISABLED');
  if (await field(dialog, 'marketEnabled').isChecked()) throw new Error('a new country starts with an open market');
  await fillTranslations(dialog, '${p}country-');
  await saveRecord(dialog);
  await page.reload();
  await search(page, '${p}country-EN');
  const saved = rowOf(page, '${p}country-EN');
  await saved.waitFor();
  const shown = await texts(saved);
  if (shown.slice(1, 6).join() !== 'DISABLED,${p}country,VC,${p}country-EN,Closed') throw new Error('the country shows ' + shown.join('|'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/country-added.png" > /dev/null
country=$(admin_api GET /api/admin/countries | jq -er --arg c "${p}country" 'map(select(.code == $c)) | .[0].id')
admin_api GET /api/admin/countries | tee "$EVIDENCE/countries.json" | jq -e --arg c "${p}country" --arg p "${p}country-" 'map(select(.code == $c)) | length == 1 and .[0].iso == "VC" and .[0].status == "DISABLED" and .[0].marketEnabled == false and (.[0].nameTranslations | to_entries | length == 13 and all(.value == $p + (.key | ltrimstr("text"))))' > /dev/null

step "Open the market" "Edit the country; the dialog holds its stored values; set it ACTIVE, open its market and change the Spanish name, and Save; no warning shows and the row and the backend show the open market."
pw.sh run-code "async page => { $lib
  const dialog = await editRecord(page, rowOf(page, '${p}country-EN'));
  if (await field(dialog, 'iso').inputValue() !== 'VC' || await field(dialog, 'code').inputValue() !== '${p}country' || await field(dialog, 'status').inputValue() !== 'DISABLED') throw new Error('the dialog does not hold the stored values');
  await pick(dialog, 'status', 'ACTIVE');
  await field(dialog, 'marketEnabled').check();
  await fillField(dialog, 'nameTranslations.textES', '${p}country-ES-2');
  await saveRecord(dialog);
  await rowOf(page, '${p}country-EN').getByRole('cell', { name: 'Open', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/countries | jq -e --argjson id "$country" --arg es "${p}country-ES-2" 'map(select(.id == $id))[0] | .status == "ACTIVE" and .marketEnabled == true and .nameTranslations.textES == $es' > /dev/null

step "Open places" "Open /admin/places; Olympic Marina is listed as an ACTIVE, open departure point under Lavrio, Attica and Greece."
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/places');
  await search(page, 'Olympic Marina');
  const marina = rowOf(page, 'Olympic Marina');
  await marina.waitFor();
  const shown = await texts(marina);
  if (shown.slice(1, 6).join('|') !== 'ACTIVE|Departure point|Olympic Marina|Lavrio · Attica · Greece|Yes') throw new Error('Olympic Marina shows ' + shown.join('|'));
  for (const header of ['ID', 'Status', 'Kind', 'Name', 'Parent', 'Open', 'Nausys location', 'In use']) await page.getByRole('columnheader', { name: header, exact: true }).waitFor();
}" > /dev/null

step "Build places" "Add a region under the new country, a destination under the region and a departure point under the destination with two other names and coordinates; the Nausys field shows only for the point; each row shows the places above it, and the public place search finds the point by another name."
pw.sh run-code "async page => { $lib
  const add = async (kind, name, parent, more = async () => {}) => {
    const dialog = await addRecord(page);
    await pick(dialog, 'kind', kind);
    if ((await field(dialog, 'nausysLocationId').count() > 0) !== (kind === 'Departure point')) throw new Error('the Nausys field shows wrongly for a ' + kind);
    await pick(dialog, 'parent', parent);
    await fillField(dialog, 'nameTranslations.textEN', name);
    await more(dialog);
    await saveRecord(dialog);
  };
  await add('Region', '${p}region', '${p}country-EN');
  await add('Destination', '${p}island', '${p}region · ${p}country-EN');
  await add('Departure point', '${p}marina', '${p}island · ${p}region · ${p}country-EN', async dialog => {
    await fillField(dialog, 'aliases', '${p}old-name\n  ${p}nickname  ');
    await fillField(dialog, 'latitude', '37.71');
    await fillField(dialog, 'longitude', '24.05');
  });
  await search(page, '${p}');
  for (const [name, row] of [['${p}region', 'ACTIVE|Region|${p}region|${p}country-EN|Yes'], ['${p}island', 'ACTIVE|Destination|${p}island|${p}region · ${p}country-EN|Yes'], ['${p}marina', 'ACTIVE|Departure point|${p}marina|${p}island · ${p}region · ${p}country-EN|Yes']]) {
    const shown = (await texts(rowOf(page, name))).slice(1, 6).join('|');
    if (shown !== row) throw new Error(name + ' shows ' + shown);
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/places-built.png" > /dev/null
places=$(admin_api GET /api/admin/places)
region=$(jq -er --arg n "${p}region" 'map(select(.name == $n))[0].ref' <<< "$places")
island=$(jq -er --arg n "${p}island" 'map(select(.name == $n))[0].ref' <<< "$places")
jq -e --arg n "${p}marina" --arg i "$island" --arg p "$p" 'map(select(.name == $n))[0] | .parent == $i and .aliases == [$p + "old-name", $p + "nickname"] and .latitude == 37.71 and .longitude == 24.05' <<< "$places" | tee "$EVIDENCE/marina.json" > /dev/null
api.sh GET "/api/places?q=${p}nickname&setup=true" | jq -e --arg n "${p}marina" 'map(.name) == [$n]' > /dev/null

step "Place without parent" "Add a destination with a name but no parent and choose Save; 'The row could not be saved.' shows, the dialog stays open until Cancel, and nothing is stored."
pw.sh run-code "async page => { $lib
  const dialog = await addRecord(page);
  await pick(dialog, 'kind', 'Destination');
  await fillField(dialog, 'nameTranslations.textEN', '${p}orphan');
  await dialog.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('The row could not be saved.').waitFor();
  await dialog.getByRole('button', { name: 'Save', exact: true }).waitFor();
  await cancelRecord(dialog);
}" > /dev/null
admin_api GET /api/admin/places | jq -e --arg n "${p}orphan" 'all(.name != $n)' > /dev/null

step "Close an unused place" "Before anyone departs from it, edit the new marina, set it DISABLED and Save; no warning shows and it is stored DISABLED. Set it ACTIVE again."
pw.sh run-code "async page => { $lib
  await page.reload();
  await search(page, '${p}');
  for (const status of ['DISABLED', 'ACTIVE']) {
    const dialog = await editRecord(page, rowOf(page, '${p}marina'));
    await pick(dialog, 'status', status);
    await dialog.getByRole('button', { name: 'Save', exact: true }).click();
    await dialog.waitFor({ state: 'detached' });
    if (await page.getByText('Continue?').count()) throw new Error('a warning showed for an unused place');
    await rowOf(page, '${p}marina').getByRole('cell', { name: status, exact: true }).waitFor();
  }
}" > /dev/null
admin_api GET /api/admin/places | jq -e --arg n "${p}marina" 'map(select(.name == $n))[0].status == "ACTIVE"' > /dev/null

step "Warn before disabling" "A skipper departs from the new marina. Edit the marina, set it DISABLED and Save; a warning names the crew member it would hide; Cancel keeps the marina ACTIVE."
sid=$(skipper.sh create "$crew" --area "${p}marina" | jq -er .skipperId)
pw.sh run-code "async page => { $lib
  $answer
  await page.reload();
  await search(page, '${p}');
  const marina = rowOf(page, '${p}marina');
  await marina.getByRole('cell', { name: '0 places · 1 crew member · 0 yachts · 0 upcoming bookings', exact: true }).waitFor();
  const dialog = await editRecord(page, marina);
  await pick(dialog, 'status', 'DISABLED');
  await dialog.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('This hides 0 places · 1 crew member · 0 yachts · 0 upcoming bookings from new searches and bookings. Existing bookings stay readable. Continue?', { exact: true }).waitFor();
  await answer('Cancel');
  await cancelRecord(dialog);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/disable-warning.png" > /dev/null
admin_api GET /api/admin/places | jq -e --arg n "${p}marina" 'map(select(.name == $n))[0].status == "ACTIVE"' > /dev/null

step "Refuse a move" "Edit the region, move it under Greece and Save; an error says what uses it, no save is sent, the form stays open, and the region stays where it was."
pw.sh run-code "async page => { $lib
  const dialog = await editRecord(page, rowOf(page, '${p}region'));
  await pick(dialog, 'parent', 'Greece');
  let sent = false;
  page.on('request', request => { if (request.method() === 'PUT' && request.url().includes('/api/admin/places/')) sent = true; });
  await dialog.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('This place is used by 2 places · 1 crew member · 0 yachts · 0 upcoming bookings, so it cannot move or change its kind.', { exact: true }).waitFor();
  if (sent) throw new Error('the move was sent to the server');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/refuse-move.png" > /dev/null
pw.sh run-code "async page => { $lib
  await cancelRecord(page.getByRole('dialog'));
}" > /dev/null
admin_api GET /api/admin/places | jq -e --arg r "$region" --arg c "country:$country" 'map(select(.ref == $r))[0].parent == $c' > /dev/null

step "Refuse a delete" "Delete the marina the skipper departs from and confirm; 'The row could not be deleted.' shows and the marina stays."
pw.sh run-code "async page => { $lib
  await rowOf(page, '${p}marina').getByRole('button', { name: 'Delete', exact: true }).click();
  await confirmDialog(page, 'Confirm');
  await page.getByText('The row could not be deleted.').waitFor();
  await rowOf(page, '${p}marina').waitFor();
}" > /dev/null
admin_api GET /api/admin/places | jq -e --arg n "${p}marina" 'any(.name == $n)' > /dev/null

step "Close the market" "Edit the new country, close its market and Save; a warning names the 3 places and the crew member it would hide; Confirm stores it, and the skipper no longer departs from the marina."
api.sh GET "/api/product/crew/$sid/departures" | jq -e --arg n "${p}marina" 'map(.name) == [$n]' > /dev/null
pw.sh run-code "async page => { $lib
  $answer
  await page.goto('$WEB/admin/countries');
  await search(page, '${p}country-EN');
  const dialog = await editRecord(page, rowOf(page, '${p}country-EN'));
  await field(dialog, 'marketEnabled').uncheck();
  await dialog.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('This hides 3 places · 1 crew member · 0 yachts · 0 upcoming bookings from new searches and bookings. Existing bookings stay readable. Continue?', { exact: true }).waitFor();
  await answer('Confirm');
  await dialog.waitFor({ state: 'detached' });
  await rowOf(page, '${p}country-EN').getByRole('cell', { name: 'Closed', exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/market-closed.png" > /dev/null
api.sh GET "/api/product/crew/$sid/departures" | tee "$EVIDENCE/departures-after-close.json" | jq -e 'length == 0' > /dev/null

step "Late Nausys answer" "Reload /admin/places holding the Nausys locations answer, search for Alimos Marina, then let the answer through; the search stays, Alimos Marina's Nausys location cell shows Stub Marina, and its dialog holds the link."
admin_api POST /api/admin/nausys/sync/commons > /dev/null
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/places');
  let release;
  const held = new Promise(resolve => { release = resolve; });
  await page.route('**/api/admin/nausys/locations', async route => { await held; await route.continue(); });
  try {
    await page.reload();
    await search(page, 'Alimos Marina');
    await rowOf(page, 'Alimos Marina').waitFor();
    const answered = page.waitForResponse(response => response.url().endsWith('/api/admin/nausys/locations'));
    release();
    await answered;
  } finally { await page.unroute('**/api/admin/nausys/locations'); }
  const alimos = rowOf(page, 'Alimos Marina');
  await alimos.getByRole('cell', { name: 'Stub Marina', exact: true }).waitFor();
  if (await page.getByRole('searchbox', { name: 'Search' }).inputValue() !== 'Alimos Marina') throw new Error('the search was lost');
  const dialog = await editRecord(page, alimos);
  if (await field(dialog, 'nausysLocationId').inputValue() !== '2001') throw new Error('the dialog does not hold the Nausys link');
  await cancelRecord(dialog);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/late-nausys-answer.png" > /dev/null
