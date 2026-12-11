# Add and edit countries, regions and locations in the admin tables, with their translated names, region and country selects and Nausys mapping.
# touches: src/components/cms/table/translation-fields.tsx src/pages/admin/countries.tsx src/pages/admin/locations.tsx src/pages/admin/regions.tsx
# covers: /admin/countries, /admin/regions, /admin/locations
# shares: nausys: maps a location to the Nausys stub location, so a yachts sync puts the stub yacht there
# expects: the countries table lists each country with its ID, status, code, ISO and English name (countries.tsx: AdminCountriesPage) -> Open countries
# expects: the record dialog has a name field for each of the 13 languages, English first (translation-fields.tsx: TranslationFields) -> Add and cancel country
# expects: Cancel in the dialog closes it and stores nothing (countries.tsx: AdminCountriesPage) -> Add and cancel country
# expects: Save stores the country's status, code, ISO and all 13 name translations, the table showing the English one as the name (countries.tsx: AdminCountriesPage; translation-fields.tsx: TranslationFields) -> Add country
# expects: Edit opens the country's stored values and Save stores a changed status, code, ISO and name translation (countries.tsx: AdminCountriesPage) -> Edit country
# expects: the regions table lists each region with its ID, status, code, English name and country (regions.tsx: AdminRegionsPage) -> Open regions
# expects: the region's Country select offers the countries sorted by name (regions.tsx: AdminRegionsPage) -> Add region
# expects: Save stores the region's status, code, name translations and country (regions.tsx: AdminRegionsPage) -> Add region
# expects: Edit opens the region's stored values and Save stores a changed status, code, country and name translation (regions.tsx: AdminRegionsPage) -> Edit region
# expects: a region saved with no country is sent without one and refused with the save error notification (regions.tsx: AdminRegionsPage) -> Region without country
# expects: the locations table lists each location with its ID, status, code, name, region, its region's country and Nausys location (locations.tsx: AdminLocationsPage) -> Open locations
# expects: Save stores the location's status, code, name translations, region and Nausys mapping, and the read-only Country column shows the region's country (locations.tsx: AdminLocationsPage) -> Add location
# expects: Edit opens the location's stored values and Save stores a changed status, code, region and name translation while keeping the Nausys mapping (locations.tsx: AdminLocationsPage) -> Edit location
# expects: a location saved without a Nausys mapping is stored without one (locations.tsx: AdminLocationsPage) -> Location without mapping
# expects: a location saved with no region is sent without one and refused with the save error notification (locations.tsx: AdminLocationsPage) -> Location without region
# expects: the Nausys location column shows each location's saved mapping even when the Nausys locations answer arrives after the locations list (locations.tsx: AdminLocationsPage) -> Late Nausys answer

admin=verify-admin-catalog-location-tables-1@example.com
p=verify-admin-catalog-location-tables-
admin_api() { api.sh --as "$admin" "$@"; }
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")
reload_holding="const reloadHolding = async (page, held, until) => {
  const heldDone = page.waitForResponse(response => response.url().endsWith(held));
  const untilDone = page.waitForResponse(response => response.url().endsWith(until));
  await page.route('**' + held, async route => { await untilDone; await route.continue(); });
  try { await page.reload(); await heldDone; } finally { await page.unroute('**' + held); }
};"


cleanup() {
  db.sh "update skp_yacht set location_fk = null where location_fk in (select id from skp_location where code like '$p%'); delete from skp_location_mapping where location_fk in (select id from skp_location where code like '$p%'); delete from skp_location where code like '$p%'; delete from skp_region where code like '$p%'; delete from skp_country where code like '$p%'" > /dev/null
}

step "Open countries" "Sign in as an admin and open /admin/countries; the seeded country Greece is listed with its status, code, ISO and name."
account.sh create "$admin" admin Verify Admin > /dev/null
cleanup
signin.sh "$admin" /admin/countries
pw.sh run-code "async page => { $lib
  const greece = rowOf(page, 'Greece');
  await greece.waitFor();
  const shown = await texts(greece);
  if (shown.slice(1, 5).join() !== 'ACTIVE,GR,GR,Greece') throw new Error('Greece shows ' + shown.join('|'));
  for (const header of ['ID', 'Status', 'Code', 'ISO', 'Name']) await page.getByRole('columnheader', { name: header, exact: true }).waitFor();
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

step "Add country" "Add a record, fill the code, ISO, status DISABLED and all 13 names and Save; the English name shows and the backend stores every value."
pw.sh run-code "async page => { $lib
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}country-1');
  await fillField(dialog, 'iso', 'VC');
  await pick(dialog, 'status', 'DISABLED');
  await fillTranslations(dialog, '${p}country-1-');
  await saveRecord(dialog);
  await page.reload();
  await search(page, '${p}country-1');
  const saved = rowOf(page, '${p}country-1-EN');
  await saved.waitFor();
  const shown = await texts(saved);
  if (shown.slice(1, 5).join() !== 'DISABLED,${p}country-1,VC,${p}country-1-EN') throw new Error('the country shows ' + shown.join('|'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/country-added.png" > /dev/null
country=$(admin_api GET /api/admin/countries | jq -er --arg c "${p}country-1" 'map(select(.code == $c)) | .[0].id')
admin_api GET /api/admin/countries | tee "$EVIDENCE/countries.json" | jq -e --arg c "${p}country-1" --arg p "${p}country-1-" 'map(select(.code == $c)) | length == 1 and .[0].iso == "VC" and .[0].status == "DISABLED" and (.[0].nameTranslations | to_entries | length == 13 and all(.value == $p + (.key | ltrimstr("text"))))' > /dev/null

step "Edit country" "Choose Edit on the country; the dialog holds its stored values; change the status, code, ISO and the Spanish name and Save; the row and the backend show the new values."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$country');
  const dialog = await editRecord(page, row);
  if (await field(dialog, 'code').inputValue() !== '${p}country-1' || await field(dialog, 'iso').inputValue() !== 'VC' || await field(dialog, 'status').inputValue() !== 'DISABLED') throw new Error('the dialog does not hold the stored values');
  if (await field(dialog, 'nameTranslations.textDE').inputValue() !== '${p}country-1-DE') throw new Error('the dialog does not hold the stored names');
  await pick(dialog, 'status', 'ACTIVE');
  await fillField(dialog, 'code', '${p}country-1-edited');
  await fillField(dialog, 'iso', 'VD');
  await fillField(dialog, 'nameTranslations.textES', 'changed');
  await saveRecord(dialog);
  await page.reload();
  await search(page, '${p}country-1');
  await rowById(page, '$country').waitFor();
  const shown = await texts(rowById(page, '$country'));
  if (shown.slice(1, 5).join() !== 'ACTIVE,${p}country-1-edited,VD,${p}country-1-EN') throw new Error('the country shows ' + shown.join('|'));
}" > /dev/null
admin_api GET /api/admin/countries | jq -e --arg c "${p}country-1-edited" 'map(select(.code == $c)) | length == 1 and .[0].iso == "VD" and .[0].status == "ACTIVE" and .[0].nameTranslations.textES == "changed" and .[0].nameTranslations.textEN == "verify-admin-catalog-location-tables-country-1-EN"' > /dev/null

step "Open regions" "Open /admin/regions; the seeded region Cyclades is listed with its status, code, name and country Greece."
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/regions');
  const cyclades = rowOf(page, 'Cyclades');
  await cyclades.waitFor();
  const shown = await texts(cyclades);
  if (shown.slice(1, 5).join() !== 'ACTIVE,CYC,Cyclades,Greece') throw new Error('Cyclades shows ' + shown.join('|'));
  for (const header of ['ID', 'Status', 'Code', 'Name', 'Country']) await page.getByRole('columnheader', { name: header, exact: true }).waitFor();
}" > /dev/null

step "Add region" "Add a record and open the Country select; the countries are sorted by name; fill every field with our country and Save; the region is listed and stored with its country."
countries_sorted=$(admin_api GET /api/admin/countries | jq -c '[.[].name] | sort_by(ascii_downcase)')
pw.sh run-code "async page => { $lib
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}region-1');
  await pick(dialog, 'status', 'DISABLED');
  await fillTranslations(dialog, '${p}region-1-');
  const shown = await options(dialog, 'country.id');
  const expected = $countries_sorted;
  if (shown.join() !== expected.join()) throw new Error('country options ' + shown.join() + ' differ from ' + expected.join());
  await pick(dialog, 'country.id', '${p}country-1-EN');
  await saveRecord(dialog);
  await page.reload();
  await search(page, '${p}region-1');
  const saved = rowOf(page, '${p}region-1-EN');
  await saved.waitFor();
  const cells = await texts(saved);
  if (cells.slice(1, 5).join() !== 'DISABLED,${p}region-1,${p}region-1-EN,${p}country-1-EN') throw new Error('the region shows ' + cells.join('|'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/region-added.png" > /dev/null
region=$(admin_api GET /api/admin/regions | jq -er --arg c "${p}region-1" 'map(select(.code == $c)) | .[0].id')
admin_api GET /api/admin/regions | tee "$EVIDENCE/regions.json" | jq -e --arg c "${p}region-1" --arg p "${p}region-1-" --argjson country "$country" 'map(select(.code == $c)) | length == 1 and .[0].status == "DISABLED" and .[0].country.id == $country and (.[0].nameTranslations | to_entries | length == 13 and all(.value == $p + (.key | ltrimstr("text"))))' > /dev/null

step "Edit region" "Choose Edit on the region; the dialog holds its stored values; change the status, code, country (to Greece) and the Spanish name and Save; the row and the backend show the new values."
greece=$(admin_api GET /api/admin/countries | jq -er 'map(select(.iso == "GR")) | .[0].id')
pw.sh run-code "async page => { $lib
  await search(page, '${p}region-1');
  const row = rowById(page, '$region');
  const dialog = await editRecord(page, row);
  if (await field(dialog, 'code').inputValue() !== '${p}region-1' || await field(dialog, 'country.id').inputValue() !== '$country') throw new Error('the dialog does not hold the stored values');
  await pick(dialog, 'status', 'ACTIVE');
  await fillField(dialog, 'code', '${p}region-1-edited');
  await pick(dialog, 'country.id', 'Greece');
  await fillField(dialog, 'nameTranslations.textES', 'changed');
  await saveRecord(dialog);
  await page.reload();
  await search(page, '${p}region-1');
  await rowById(page, '$region').waitFor();
  const cells = await texts(rowById(page, '$region'));
  if (cells.slice(1, 5).join() !== 'ACTIVE,${p}region-1-edited,${p}region-1-EN,Greece') throw new Error('the region shows ' + cells.join('|'));
}" > /dev/null
admin_api GET /api/admin/regions | jq -e --arg c "${p}region-1-edited" --argjson greece "$greece" 'map(select(.code == $c)) | length == 1 and .[0].status == "ACTIVE" and .[0].country.id == $greece and .[0].nameTranslations.textES == "changed"' > /dev/null

step "Region without country" "Add a region with a code and name but no country and choose Save; 'The row could not be saved.' shows, the dialog stays open until Cancel, and nothing is stored."
pw.sh run-code "async page => { $lib
  await search(page, '');
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}region-2');
  await fillTranslations(dialog, '${p}region-2-');
  await dialog.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('The row could not be saved.').waitFor();
  await dialog.getByRole('button', { name: 'Save', exact: true }).waitFor();
  await cancelRecord(dialog);
}" > /dev/null
admin_api GET /api/admin/regions | jq -e --arg c "${p}region-2" 'all(.code != $c)' > /dev/null

step "Open locations" "Open /admin/locations; the seeded location Lavrio is listed with its code, name, region Cyclades and country Greece."
admin_api POST /api/admin/nausys/sync/commons > /dev/null
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/locations');
  const lavrio = rowOf(page, 'Lavrio');
  await lavrio.waitFor();
  const shown = await texts(lavrio);
  if (shown.slice(1, 6).join() !== 'ACTIVE,LAV,Lavrio,Cyclades,Greece') throw new Error('Lavrio shows ' + shown.join('|'));
  for (const header of ['ID', 'Status', 'Code', 'Name', 'Region', 'Country', 'Nausys location']) await page.getByRole('columnheader', { name: header, exact: true }).waitFor();
}" > /dev/null

step "Add location" "Add a record, fill every field (code, DISABLED, 13 names, our region, the Nausys location Stub Marina) and Save; the location is listed and stored with its mapping and the Country column shows our region's country."
pw.sh run-code "async page => { $lib
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}location-1');
  await pick(dialog, 'status', 'DISABLED');
  await fillTranslations(dialog, '${p}location-1-');
  await pick(dialog, 'region.id', '${p}region-1-EN');
  const mappings = await options(dialog, 'nausysLocationMapping.externalLocationId');
  if (!mappings.includes('Stub Marina')) throw new Error('mapping options: ' + mappings.join());
  await pick(dialog, 'nausysLocationMapping.externalLocationId', 'Stub Marina');
  await saveRecord(dialog);
  $reload_holding
  await reloadHolding(page, '/api/admin/locations', '/api/admin/nausys/locations');
  await search(page, '${p}location-1');
  const saved = rowOf(page, '${p}location-1-EN');
  await saved.getByRole('cell', { name: 'Stub Marina', exact: true }).waitFor();
  const cells = await texts(saved);
  if (cells.slice(1, 7).join() !== 'DISABLED,${p}location-1,${p}location-1-EN,${p}region-1-EN,Greece,Stub Marina') throw new Error('the location shows ' + cells.join('|'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/location-added.png" > /dev/null
location=$(admin_api GET /api/admin/locations | jq -er --arg c "${p}location-1" 'map(select(.code == $c)) | .[0].id')
admin_api GET /api/admin/locations | tee "$EVIDENCE/locations.json" | jq -e --arg c "${p}location-1" --arg p "${p}location-1-" --argjson region "$region" 'map(select(.code == $c)) | length == 1 and .[0].status == "DISABLED" and .[0].region.id == $region and (.[0].nameTranslations | to_entries | length == 13 and all(.value == $p + (.key | ltrimstr("text"))))' > /dev/null
db.sh "select external_location_id || ' ' || source from skp_location_mapping where location_fk = $location" | tee "$EVIDENCE/mapping.txt" | grep -qx '2001 NAUSYS'

step "Edit location" "Choose Edit on the location; the dialog holds its stored values; change the status, code, region (to Cyclades) and the Spanish name and Save; the row and the backend show the new values and the mapping stays."
cyclades=$(admin_api GET /api/admin/regions | jq -er 'map(select(.code == "CYC")) | .[0].id')
pw.sh run-code "async page => { $lib
  await search(page, '${p}location-1');
  const row = rowById(page, '$location');
  const dialog = await editRecord(page, row);
  if (await field(dialog, 'code').inputValue() !== '${p}location-1' || await field(dialog, 'region.id').inputValue() !== '$region' || await field(dialog, 'nausysLocationMapping.externalLocationId').inputValue() !== '2001') throw new Error('the dialog does not hold the stored values');
  await pick(dialog, 'status', 'ACTIVE');
  await fillField(dialog, 'code', '${p}location-1-edited');
  await pick(dialog, 'region.id', 'Cyclades');
  await fillField(dialog, 'nameTranslations.textES', 'changed');
  await saveRecord(dialog);
  $reload_holding
  await reloadHolding(page, '/api/admin/locations', '/api/admin/nausys/locations');
  await search(page, '${p}location-1');
  await rowById(page, '$location').getByRole('cell', { name: 'Stub Marina', exact: true }).waitFor();
  const cells = await texts(rowById(page, '$location'));
  if (cells.slice(1, 7).join() !== 'ACTIVE,${p}location-1-edited,${p}location-1-EN,Cyclades,Greece,Stub Marina') throw new Error('the location shows ' + cells.join('|'));
}" > /dev/null
admin_api GET /api/admin/locations | jq -e --arg c "${p}location-1-edited" --argjson region "$cyclades" 'map(select(.code == $c)) | length == 1 and .[0].status == "ACTIVE" and .[0].region.id == $region and .[0].nameTranslations.textES == "changed"' > /dev/null
test "$(db.sh "select count(*) from skp_location_mapping where location_fk = $location")" = 1

step "Location without mapping" "Add a location with every field except the Nausys mapping and Save; it is listed and stored with no mapping."
pw.sh run-code "async page => { $lib
  await search(page, '');
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}location-2');
  await fillTranslations(dialog, '${p}location-2-');
  await pick(dialog, 'region.id', 'Cyclades');
  await saveRecord(dialog);
  await search(page, '${p}location-2');
  await rowOf(page, '${p}location-2-EN').waitFor();
}" > /dev/null
location2=$(admin_api GET /api/admin/locations | jq -er --arg c "${p}location-2" 'map(select(.code == $c)) | .[0].id')
test "$(db.sh "select count(*) from skp_location_mapping where location_fk = $location2")" = 0

step "Location without region" "Add a location with a code and name but no region and choose Save; 'The row could not be saved.' shows, the dialog stays open until Cancel, and nothing is stored."
pw.sh run-code "async page => { $lib
  await search(page, '');
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}location-3');
  await fillTranslations(dialog, '${p}location-3-');
  await dialog.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('The row could not be saved.').waitFor();
  await dialog.getByRole('button', { name: 'Save', exact: true }).waitFor();
  await cancelRecord(dialog);
}" > /dev/null
admin_api GET /api/admin/locations | jq -e --arg c "${p}location-3" 'all(.code != $c)' > /dev/null

step "Late Nausys answer" "Reload /admin/locations while the Nausys locations answer arrives after the locations list; the mapped location's Nausys location cell shows Stub Marina."
db.sh "select external_location_id || ' ' || source from skp_location_mapping where location_fk = $location" | grep -qx '2001 NAUSYS'
pw.sh run-code "async page => { $lib
  $reload_holding
  await reloadHolding(page, '/api/admin/nausys/locations', '/api/admin/locations');
  await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').first().waitFor({ state: 'detached' });
  await settle(page);
  await search(page, '${p}location-1');
  await rowById(page, '$location').getByRole('cell', { name: 'Stub Marina', exact: true }).waitFor({ timeout: 10000 });
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/late-nausys-answer.png" > /dev/null
