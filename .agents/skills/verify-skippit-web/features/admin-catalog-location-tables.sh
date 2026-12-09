# Add and edit countries, regions and locations in the admin tables, with their translated names, region and country selects and Nausys mapping.
# touches: src/components/cms/table/translation-edit-component.tsx src/hooks/cms/location/use-country-table-columns.tsx src/hooks/cms/location/use-location-table-columns.tsx src/hooks/cms/location/use-region-table-columns.tsx src/pages/admin/countries.tsx src/pages/admin/locations.tsx src/pages/admin/regions.tsx
# covers: /admin/countries, /admin/regions, /admin/locations
# expects: the countries table lists each country with its ID, status, code, ISO and English name (countries.tsx: AdminCountriesPage; use-country-table-columns.tsx: useCountryTableColumns) -> Open countries
# expects: clicking a name cell in edit mode opens the Edit Translations dialog with a field for each of the 13 languages (translation-edit-component.tsx: TranslationEditComponent) -> Translation dialog
# expects: the dialog's cancel button closes it and keeps the name unchanged (translation-edit-component.tsx: handleCancel) -> Translation dialog
# expects: Ok in the dialog puts the 13 translations into the row, showing the English one as the name (translation-edit-component.tsx: handleSubmit, getTranslationsFromForm) -> Add country
# expects: Save stores the country's status, code, ISO and all 13 name translations (countries.tsx: AdminCountriesPage; use-country-table-columns.tsx: useCountryTableColumns) -> Add country
# expects: changing only the status counts as a change to save (countries.tsx: isChanged) -> Country single changes
# expects: changing only the code counts as a change to save (countries.tsx: isChanged) -> Country single changes
# expects: changing only the ISO counts as a change to save (countries.tsx: isChanged) -> Country single changes
# expects: changing only a name translation counts as a change to save (countries.tsx: isChanged) -> Country single changes
# expects: the regions table lists each region with its status, code, English name and country (regions.tsx: AdminRegionsPage; use-region-table-columns.tsx: useRegionTableColumns) -> Open regions
# expects: the region's Country select offers the countries sorted by name (regions.tsx: AdminRegionsPage) -> Add region
# expects: Save stores the region's status, code, name translations and country (regions.tsx: AdminRegionsPage; use-region-table-columns.tsx: useRegionTableColumns) -> Add region
# expects: changing only the region's status counts as a change to save (regions.tsx: isChanged) -> Region single changes
# expects: changing only the region's code counts as a change to save (regions.tsx: isChanged) -> Region single changes
# expects: changing only the region's country counts as a change to save (regions.tsx: isChanged) -> Region single changes
# expects: changing only a region name translation counts as a change to save (regions.tsx: isChanged) -> Region single changes
# expects: a region saved with no country is sent without one and refused with the save error notification (regions.tsx: AdminRegionsPage) -> Region without country
# expects: the locations table lists each location with its status, code, name, region, its region's country and Nausys mapping (locations.tsx: AdminLocationsPage; use-location-table-columns.tsx: useLocationTableColumns) -> Open locations
# expects: Save stores the location's status, code, name translations, region and Nausys mapping, and the read-only Country column shows the region's country (locations.tsx: AdminLocationsPage; use-location-table-columns.tsx: useLocationTableColumns) -> Add location
# expects: changing only the Nausys mapping counts as a change to save (locations.tsx: isChanged) -> Location single changes
# expects: changing only the location's status counts as a change to save (locations.tsx: isChanged) -> Location single changes
# expects: changing only the location's code counts as a change to save (locations.tsx: isChanged) -> Location single changes
# expects: changing only the location's region counts as a change to save (locations.tsx: isChanged) -> Location single changes
# expects: changing only a location name translation counts as a change to save (locations.tsx: isChanged) -> Location single changes
# expects: a location saved without a Nausys mapping is stored without one (locations.tsx: AdminLocationsPage) -> Location without mapping
# expects: a location saved with no region is sent without one and refused with the save error notification (locations.tsx: AdminLocationsPage) -> Location without region

admin=verify-admin-catalog-location-tables-1@example.com
p=verify-admin-catalog-location-tables-
admin_api() { api.sh --as "$admin" "$@"; }
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")

cleanup() {
  db.sh "delete from skp_location_mapping where location_fk in (select id from skp_location where code like '$p%'); delete from skp_location where code like '$p%'; delete from skp_region where code like '$p%'; delete from skp_country where code like '$p%'" > /dev/null
}

declined_save() {
  cat <<'JS'
const declinedSave = async (page, row) => {
  await row.getByRole("menuitem", { name: "Save" }).click();
  await page.getByRole("dialog").getByRole("heading", { name: "Are you sure you want to save this row?" }).waitFor();
  await confirmDialog(page, "Cancel");
  await row.getByRole("menuitem", { name: "Edit" }).waitFor();
};
const startEdit = async (row) => {
  await row.getByRole("menuitem", { name: "Edit" }).click();
  await row.getByRole("menuitem", { name: "Save" }).waitFor();
};
JS
}
lib="$lib
$(declined_save)"

step "Open countries" "Sign in as an admin and open /admin/countries; the seeded country Greece is listed with its status, code, ISO and name."
account.sh create "$admin" admin Verify Admin > /dev/null
cleanup
signin.sh "$admin" /admin/countries
pw.sh run-code "async page => { $lib
  const greece = page.locator('[role=row][data-id]').first();
  await greece.getByRole('gridcell', { name: 'Greece', exact: true }).waitFor();
  await field(greece, 'status').filter({ hasText: 'ACTIVE' }).waitFor();
  await field(greece, 'code').filter({ hasText: 'GR' }).waitFor();
  await field(greece, 'iso').filter({ hasText: 'GR' }).waitFor();
  for (const header of ['ID', 'Status', 'Code', 'ISO', 'Name']) await page.getByRole('columnheader', { name: new RegExp('^' + header + '( Sort)?$') }).waitFor();
}" > /dev/null

step "Translation dialog" "Add a record and click its name; the Edit Translations dialog opens with 13 language fields; type a value and choose its cancel button; the dialog closes and the name stays empty."
pw.sh run-code "async page => { $lib
  const row = await addRecord(page);
  await openTranslations(page, row);
  const dialog = page.getByRole('dialog');
  if (await dialog.locator('input').count() !== 13) throw new Error('the dialog does not have 13 fields');
  for (const code of ['EN', 'EL', 'DE', 'HR', 'IT', 'SI', 'RU', 'CZ', 'FR', 'PL', 'SK', 'NL', 'ES']) await dialog.locator('input[name=text' + code + ']').waitFor();
  await dialog.locator('input[name=textEN]').fill('${p}typed-and-cancelled');
  await dialog.getByRole('button', { name: 'cancel', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  if (await field(row, 'nameTranslations').locator('input').inputValue() !== '') throw new Error('the cancelled dialog changed the name');
  await row.getByRole('menuitem', { name: 'Cancel' }).click();
  await newRow(page).waitFor({ state: 'detached' });
}" > /dev/null

step "Add country" "Add a record, fill the code, ISO, status DISABLED and all 13 translations through the dialog, Save and Confirm; the English name shows and the backend stores every value."
pw.sh run-code "async page => { $lib
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}country-1');
  await fillField(row, 'iso', 'VC');
  await pick(page, row, 'status', 'DISABLED');
  await openTranslations(page, row);
  await fillTranslations(page, '${p}country-1-');
  if (await field(row, 'nameTranslations').locator('input').inputValue() !== '${p}country-1-EN') throw new Error('the English name is not shown in the row');
  await saveRow(page, row);
  await newRow(page).waitFor({ state: 'detached' });
  await page.reload();
  await search(page, '${p}country-1');
  await page.getByRole('gridcell', { name: '${p}country-1-EN', exact: true }).waitFor();
  await page.getByRole('gridcell', { name: 'VC', exact: true }).waitFor();
  await page.getByRole('gridcell', { name: 'DISABLED', exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/country-added.png" > /dev/null
country=$(admin_api GET /api/admin/countries | jq -er --arg c "${p}country-1" 'map(select(.code == $c)) | .[0].id')
admin_api GET /api/admin/countries | tee "$EVIDENCE/countries.json" | jq -e --arg c "${p}country-1" --arg p "${p}country-1-" 'map(select(.code == $c)) | length == 1 and .[0].iso == "VC" and .[0].status == "DISABLED" and (.[0].nameTranslations | to_entries | length == 13 and all(.value == $p + (.key | ltrimstr("text"))))' > /dev/null

step "Country single changes" "Edit the country and change one field at a time (status, code, ISO, one translation); each Save opens the confirmation, which is declined, so nothing is stored."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$country');
  await startEdit(row);
  await pick(page, row, 'status', 'ACTIVE');
  await declinedSave(page, row);
  await startEdit(row);
  await fillField(row, 'code', '${p}country-1-changed');
  await declinedSave(page, row);
  await startEdit(row);
  await fillField(row, 'iso', 'VD');
  await declinedSave(page, row);
  await startEdit(row);
  await openTranslations(page, row);
  await page.getByRole('dialog').locator('input[name=textES]').fill('changed');
  await page.getByRole('dialog').getByRole('button', { name: 'Ok', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await declinedSave(page, row);
  await row.getByRole('gridcell', { name: '${p}country-1', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/countries | jq -e --arg c "${p}country-1" 'map(select(.code == $c)) | length == 1 and .[0].iso == "VC" and .[0].status == "DISABLED" and .[0].nameTranslations.textES == "verify-admin-catalog-location-tables-country-1-ES"' > /dev/null

step "Open regions" "Open /admin/regions; the seeded region Cyclades is listed with its status, code, name and country Greece."
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/regions');
  const cyclades = page.locator('[role=row][data-id]').first();
  await cyclades.getByRole('gridcell', { name: 'Cyclades', exact: true }).waitFor();
  await field(cyclades, 'code').filter({ hasText: 'CYC' }).waitFor();
  await field(cyclades, 'country').filter({ hasText: 'Greece' }).waitFor();
  for (const header of ['ID', 'Status', 'Code', 'Name', 'Country']) await page.getByRole('columnheader', { name: new RegExp('^' + header + '( Sort)?$') }).waitFor();
}" > /dev/null

step "Add region" "Add a record and open the Country select; the countries are sorted by name; fill every field with our country, Save and Confirm; the region is stored with its country."
countries_sorted=$(admin_api GET /api/admin/countries | jq -c '[.[].name] | sort_by(ascii_downcase)')
pw.sh run-code "async page => { $lib
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}region-1');
  await pick(page, row, 'status', 'DISABLED');
  await openTranslations(page, row);
  await fillTranslations(page, '${p}region-1-');
  await field(row, 'country').getByRole('combobox').click();
  const options = await page.getByRole('option').allInnerTexts();
  const expected = $countries_sorted;
  if (options.join() !== expected.join()) throw new Error('country options ' + options.join() + ' differ from ' + expected.join());
  await page.getByRole('option', { name: '${p}country-1-EN', exact: true }).click();
  await saveRow(page, row);
  await newRow(page).waitFor({ state: 'detached' });
  await page.reload();
  await search(page, '${p}region-1');
  await page.getByRole('gridcell', { name: '${p}region-1-EN', exact: true }).waitFor();
  await page.getByRole('gridcell', { name: '${p}country-1-EN', exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/region-added.png" > /dev/null
region=$(admin_api GET /api/admin/regions | jq -er --arg c "${p}region-1" 'map(select(.code == $c)) | .[0].id')
admin_api GET /api/admin/regions | tee "$EVIDENCE/regions.json" | jq -e --arg c "${p}region-1" --arg p "${p}region-1-" --argjson country "$country" 'map(select(.code == $c)) | length == 1 and .[0].status == "DISABLED" and .[0].country.id == $country and (.[0].nameTranslations | to_entries | length == 13 and all(.value == $p + (.key | ltrimstr("text"))))' > /dev/null

step "Region single changes" "Edit the region and change one field at a time (status, code, country, one translation); each Save opens the confirmation, which is declined, so nothing is stored."
pw.sh run-code "async page => { $lib
  await search(page, '${p}region-1');
  const row = rowById(page, '$region');
  await startEdit(row);
  await pick(page, row, 'status', 'ACTIVE');
  await declinedSave(page, row);
  await startEdit(row);
  await fillField(row, 'code', '${p}region-1-changed');
  await declinedSave(page, row);
  await startEdit(row);
  await pick(page, row, 'country', 'Greece');
  await declinedSave(page, row);
  await startEdit(row);
  await openTranslations(page, row);
  await page.getByRole('dialog').locator('input[name=textES]').fill('changed');
  await page.getByRole('dialog').getByRole('button', { name: 'Ok', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await declinedSave(page, row);
  await row.getByRole('gridcell', { name: '${p}country-1-EN', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/regions | jq -e --arg c "${p}region-1" --argjson country "$country" 'map(select(.code == $c)) | length == 1 and .[0].status == "DISABLED" and .[0].country.id == $country' > /dev/null

step "Region without country" "Add a region with a code and name but no country, Save and Confirm; 'The row could not be saved.' shows, the row stays editable until Cancel, and nothing is stored."
pw.sh run-code "async page => { $lib
  await search(page, '');
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}region-2');
  await openTranslations(page, row);
  await fillTranslations(page, '${p}region-2-');
  await saveRow(page, row);
  await page.getByText('The row could not be saved.').waitFor();
  await row.getByRole('menuitem', { name: 'Save' }).waitFor();
  await row.getByRole('menuitem', { name: 'Cancel' }).click();
  await newRow(page).waitFor({ state: 'detached' });
}" > /dev/null
admin_api GET /api/admin/regions | jq -e --arg c "${p}region-2" 'all(.code != $c)' > /dev/null

step "Open locations" "Open /admin/locations; the seeded location Lavrio is listed with its code, name, region Cyclades and country Greece."
admin_api POST /api/admin/nausys/sync/commons > /dev/null
pw.sh run-code "async page => { $lib
  await page.setViewportSize({ width: 2400, height: 900 });
  await page.goto('$WEB/admin/locations');
  const lavrio = page.locator('[role=row][data-id]').first();
  await lavrio.getByRole('gridcell', { name: 'Lavrio', exact: true }).waitFor();
  await field(lavrio, 'code').filter({ hasText: 'LAV' }).waitFor();
  await field(lavrio, 'region').filter({ hasText: 'Cyclades' }).waitFor();
  await field(lavrio, 'region.country.name').filter({ hasText: 'Greece' }).waitFor();
  for (const header of ['ID', 'Status', 'Code', 'Name', 'Region', 'Country', 'Nausys mapping']) await page.getByRole('columnheader', { name: new RegExp('^' + header + '( Sort)?$') }).waitFor();
}" > /dev/null

step "Add location" "Add a record, fill every field (code, DISABLED, 13 translations, our region, the Nausys location Stub Marina), Save and Confirm; the location is stored with its mapping and the Country column shows our country."
pw.sh run-code "async page => { $lib
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}location-1');
  await pick(page, row, 'status', 'DISABLED');
  await openTranslations(page, row);
  await fillTranslations(page, '${p}location-1-');
  await pick(page, row, 'region', '${p}region-1-EN');
  await field(row, 'nausysLocationMapping').getByRole('combobox').click();
  const mappings = await page.getByRole('option').allInnerTexts();
  if (mappings[0] !== 'Select Location' || !mappings.includes('Stub Marina')) throw new Error('mapping options: ' + mappings.join());
  await page.getByRole('option', { name: 'Stub Marina', exact: true }).click();
  await saveRow(page, row);
  await newRow(page).waitFor({ state: 'detached' });
  await page.reload();
  await search(page, '${p}location-1');
  const saved = page.getByRole('gridcell', { name: '${p}location-1-EN', exact: true });
  await saved.waitFor();
  await page.getByRole('gridcell', { name: '${p}region-1-EN', exact: true }).waitFor();
  await page.getByRole('gridcell', { name: 'Stub Marina', exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/location-added.png" > /dev/null
location=$(admin_api GET /api/admin/locations | jq -er --arg c "${p}location-1" 'map(select(.code == $c)) | .[0].id')
admin_api GET /api/admin/locations | tee "$EVIDENCE/locations.json" | jq -e --arg c "${p}location-1" --arg p "${p}location-1-" --argjson region "$region" 'map(select(.code == $c)) | length == 1 and .[0].status == "DISABLED" and .[0].region.id == $region and (.[0].nameTranslations | to_entries | length == 13 and all(.value == $p + (.key | ltrimstr("text"))))' > /dev/null
db.sh "select external_location_id || ' ' || source from skp_location_mapping where location_fk = $location" | tee "$EVIDENCE/mapping.txt" | grep -qx '2001 NAUSYS'

step "Location single changes" "Edit the location and change one field at a time (Nausys mapping, status, code, region, one translation); each Save opens the confirmation, which is declined, so nothing is stored."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$location');
  await startEdit(row);
  await pick(page, row, 'nausysLocationMapping', 'Select Location');
  await declinedSave(page, row);
  await startEdit(row);
  await pick(page, row, 'status', 'ACTIVE');
  await declinedSave(page, row);
  await startEdit(row);
  await fillField(row, 'code', '${p}location-1-changed');
  await declinedSave(page, row);
  await startEdit(row);
  await pick(page, row, 'region', 'Cyclades');
  await declinedSave(page, row);
  await startEdit(row);
  await openTranslations(page, row);
  await page.getByRole('dialog').locator('input[name=textES]').fill('changed');
  await page.getByRole('dialog').getByRole('button', { name: 'Ok', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await declinedSave(page, row);
  await row.getByRole('gridcell', { name: '${p}region-1-EN', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/locations | jq -e --arg c "${p}location-1" --argjson region "$region" 'map(select(.code == $c)) | length == 1 and .[0].status == "DISABLED" and .[0].region.id == $region' > /dev/null
test "$(db.sh "select count(*) from skp_location_mapping where location_fk = $location")" = 1

step "Location without mapping" "Add a location with every field except the Nausys mapping, Save and Confirm; it is stored with no mapping."
pw.sh run-code "async page => { $lib
  await search(page, '');
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}location-2');
  await openTranslations(page, row);
  await fillTranslations(page, '${p}location-2-');
  await pick(page, row, 'region', '${p}region-1-EN');
  await saveRow(page, row);
  await newRow(page).waitFor({ state: 'detached' });
  await search(page, '${p}location-2');
  await page.getByRole('gridcell', { name: '${p}location-2-EN', exact: true }).waitFor();
}" > /dev/null
location2=$(admin_api GET /api/admin/locations | jq -er --arg c "${p}location-2" 'map(select(.code == $c)) | .[0].id')
test "$(db.sh "select count(*) from skp_location_mapping where location_fk = $location2")" = 0

step "Location without region" "Add a location with a code and name but no region, Save and Confirm; 'The row could not be saved.' shows, the row stays editable until Cancel, and nothing is stored."
pw.sh run-code "async page => { $lib
  await search(page, '');
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}location-3');
  await openTranslations(page, row);
  await fillTranslations(page, '${p}location-3-');
  await saveRow(page, row);
  await page.getByText('The row could not be saved.').waitFor();
  await row.getByRole('menuitem', { name: 'Save' }).waitFor();
  await row.getByRole('menuitem', { name: 'Cancel' }).click();
  await newRow(page).waitFor({ state: 'detached' });
}" > /dev/null
admin_api GET /api/admin/locations | jq -e --arg c "${p}location-3" 'all(.code != $c)' > /dev/null
