# Add, edit, cancel, search, page through and delete rows of the admin tags, area groups, languages, qualifications and areas tables.
# touches: src/components/cms/table/crud-table.tsx src/components/cms/table/data-table.tsx src/pages/admin/area-groups.tsx src/pages/admin/areas.tsx src/pages/admin/languages.tsx src/pages/admin/qualifications.tsx src/pages/admin/tags.tsx
# covers: /admin/area-groups, /admin/areas, /admin/tags, /admin/languages, /admin/qualifications
# expects: the tags table lists the stored tags by ascending id, each row with an Actions cell of Edit and Delete buttons (tags.tsx: TagsPage; crud-table.tsx: CrudTable) -> Open tags
# expects: the CrudTable add button opens an Add record dialog with the empty row's defaults, status ACTIVE (crud-table.tsx: CrudTable) -> Add and cancel tag
# expects: the ConfirmModal cancel button closes the dialog and stores nothing (crud-table.tsx: CrudTable) -> Add and cancel tag
# expects: Save in the Add record dialog stores the new row and lists it with its new id (crud-table.tsx: onSubmit) -> Add tag
# expects: the CrudTable edit button opens an Edit record dialog filled with the row's values (crud-table.tsx: CrudTable) -> Cancel edit
# expects: the ConfirmModal cancel button in the Edit record dialog drops the typed values (crud-table.tsx: CrudTable) -> Cancel edit
# expects: Save in the Edit record dialog stores the new title and status (crud-table.tsx: onSubmit) -> Edit tag
# expects: the search box filters the rows (data-table.tsx: DataTable) -> Search tags
# expects: Delete asks for confirmation and declining deletes nothing (crud-table.tsx: onDelete) -> Decline delete
# expects: a confirmed Delete marks the row deleted and refreshes the table (crud-table.tsx: onDelete) -> Delete tag
# expects: a failed delete shows the delete error notification and keeps the row (crud-table.tsx: onDelete, notifyError) -> Delete fails
# expects: a failed save shows the save error notification and keeps the dialog open (crud-table.tsx: onSubmit, notifyError) -> Save fails
# expects: the DataTable next button shows the next 15 rows and the DataTable previous button goes back, each disabled on its last page (data-table.tsx: DataTable) -> Page areas
# expects: the area groups table lists the groups and adds one with its code and status (area-groups.tsx: AreaGroupsPage) -> Add area group
# expects: the languages table adds a language with its code, description, ISO and status (languages.tsx: LanguagesPage) -> Add language
# expects: the qualifications table adds a qualification with its title, country, type and status, the type offering GENERIC and LICENCE (qualifications.tsx: AdminQualificationsPage) -> Add qualification
# expects: the areas table adds an area with its code, keywords, order, port flag, area group and status, the area group select offering every group (areas.tsx: AreasPage) -> Add area
# expects: an area saved without an area group is refused with the save error notification (areas.tsx: AreasPage; crud-table.tsx: onSubmit, notifyError) -> Area without group

admin=verify-admin-catalog-simple-tables-1@example.com
p=verify-admin-catalog-simple-tables-
admin_api() { api.sh --as "$admin" "$@"; }
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")

cleanup() {
  db.sh "delete from skp_tag where title like '$p%'; delete from skp_area where code like '$p%'; delete from skp_area_group where code like '$p%'; delete from skp_language where code like '$p%'; delete from skp_qualification where title like '$p%'" > /dev/null
}

step "Open tags" "Sign in as an admin and open /admin/tags; the seeded tags are listed by ascending id, each with Edit and Delete buttons."
account.sh create "$admin" admin Verify Admin > /dev/null
cleanup
signin.sh "$admin" /admin/tags
pw.sh run-code "async page => { $lib
  await page.getByRole('button', { name: 'Add record', exact: true }).waitFor();
  const first = rowById(page, '1');
  await rowOf(page, 'Party').waitFor();
  const ids = (await page.locator('tbody tr td:first-child').allInnerTexts()).map(Number);
  if (ids.join() !== ids.toSorted((a, b) => a - b).join()) throw new Error('rows are not sorted by ascending id: ' + ids.join());
  await first.getByRole('button', { name: 'Edit', exact: true }).waitFor();
  await first.getByRole('button', { name: 'Delete', exact: true }).waitFor();
  for (const header of ['ID', 'Title', 'Status', 'Actions']) await page.getByRole('columnheader', { name: header, exact: true }).waitFor();
}" > /dev/null

step "Add and cancel tag" "Choose Add record; a dialog opens with status ACTIVE; type a title and choose Cancel; the dialog closes, the title is not listed and nothing is stored."
pw.sh run-code "async page => { $lib
  const dialog = await addRecord(page);
  if (await field(dialog, 'status').inputValue() !== 'ACTIVE') throw new Error('the new row does not default to ACTIVE');
  await dialog.getByRole('button', { name: 'Save', exact: true }).waitFor();
  await fillField(dialog, 'title', '${p}cancelled');
  await cancelRecord(dialog);
  await rowOf(page, 'Party').waitFor();
  if (await page.getByRole('cell', { name: '${p}cancelled', exact: true }).count()) throw new Error('the cancelled tag is listed');
}" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}cancelled" 'all(.title != $t)' > /dev/null

step "Add tag" "Add a record, type a title and choose Save; the dialog closes and the tag is listed with a numeric id, also after a reload."
pw.sh run-code "async page => { $lib
  const dialog = await addRecord(page);
  await fillField(dialog, 'title', '${p}tag-1');
  await saveRecord(dialog);
  const row = rowOf(page, '${p}tag-1');
  await row.waitFor();
  if (!/^[0-9]+\$/.test((await texts(row))[0])) throw new Error('the new tag has no numeric id');
  await page.reload();
  await rowOf(page, '${p}tag-1').waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/tag-added.png" > /dev/null
tag=$(admin_api GET /api/admin/tags | jq -er --arg t "${p}tag-1" 'map(select(.title == $t)) | .[0].id')
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-1" 'map(select(.title == $t)) | length == 1 and .[0].status == "ACTIVE"' > /dev/null

step "Cancel edit" "Choose Edit on the tag; the dialog holds its title and status; change both and choose Cancel; the old values show and nothing is stored."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$tag');
  const dialog = await editRecord(page, row);
  if (await field(dialog, 'title').inputValue() !== '${p}tag-1') throw new Error('the dialog does not hold the title');
  if (await field(dialog, 'status').inputValue() !== 'ACTIVE') throw new Error('the dialog does not hold the status');
  await fillField(dialog, 'title', '${p}tag-1-cancelled');
  await pick(dialog, 'status', 'DISABLED');
  await cancelRecord(dialog);
  const shown = await texts(row);
  if (shown[1] !== '${p}tag-1' || shown[2] !== 'ACTIVE') throw new Error('the row shows ' + shown.join('|'));
}" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-1" 'map(select(.title == $t)) | length == 1 and .[0].status == "ACTIVE"' > /dev/null

step "Edit tag" "Choose Edit, change the title and status to DISABLED and choose Save; the row shows the new values, also after a reload, and they are stored."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$tag');
  const dialog = await editRecord(page, row);
  await fillField(dialog, 'title', '${p}tag-1-edited');
  await pick(dialog, 'status', 'DISABLED');
  await saveRecord(dialog);
  await row.getByRole('cell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await page.reload();
  await row.getByRole('cell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await row.getByRole('cell', { name: 'DISABLED', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-1-edited" 'map(select(.title == $t)) | length == 1 and .[0].status == "DISABLED"' > /dev/null

step "Search tags" "Type the tag's title into Search; only that tag stays listed; clearing the search lists the seeded tags again."
pw.sh run-code "async page => { $lib
  await search(page, '${p}tag-1-edited');
  await rowOf(page, 'Party').waitFor({ state: 'detached' });
  await rowById(page, '$tag').getByRole('cell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await search(page, '');
  await rowOf(page, 'Party').waitFor();
}" > /dev/null

step "Decline delete" "Choose Delete on the tag; a confirmation opens; choose Cancel; the tag stays and is not deleted."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$tag');
  await row.getByRole('button', { name: 'Delete', exact: true }).click();
  await page.getByRole('dialog').getByRole('heading', { name: 'You are about to delete this row. Are you sure?' }).waitFor();
  await confirmDialog(page, 'Cancel');
  await settle(page);
  await row.getByRole('cell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await row.getByRole('cell', { name: 'DISABLED', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-1-edited" 'map(select(.title == $t)) | length == 1 and .[0].status == "DISABLED"' > /dev/null

step "Delete tag" "Choose Delete and Confirm; the backend marks the tag DELETED and the table lists it with that status."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$tag');
  await row.getByRole('button', { name: 'Delete', exact: true }).click();
  await confirmDialog(page, 'Confirm');
  await row.getByRole('cell', { name: 'DELETED', exact: true }).waitFor();
  await row.getByRole('cell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await rowOf(page, 'Party').waitFor();
}" > /dev/null
tag_deleted() { admin_api GET /api/admin/tags | tee "$EVIDENCE/tags-after-delete.json" | jq -e --arg t "${p}tag-1-edited" 'map(select(.title == $t)) | length == 1 and .[0].status == "DELETED"'; }
wait_for 10 tag_deleted > /dev/null

step "Delete fails" "With the delete request blocked, choose Delete and Confirm on another tag; the notification 'The row could not be deleted.' shows and the tag stays ACTIVE."
tag2=$(admin_api POST /api/admin/tags "$(jq -nc --arg t "${p}tag-2" '{title: $t, status: "ACTIVE"}')" | jq -er .id)
pw.sh run-code "async page => { $lib
  await page.reload();
  const row = rowById(page, '$tag2');
  await row.getByRole('cell', { name: '${p}tag-2', exact: true }).waitFor();
  await page.route('**/api/admin/tags/*', route => route.request().method() === 'DELETE' ? route.abort() : route.continue());
  try {
    await row.getByRole('button', { name: 'Delete', exact: true }).click();
    await confirmDialog(page, 'Confirm');
    await page.getByText('The row could not be deleted.').waitFor();
  } finally {
    await page.unroute('**/api/admin/tags/*');
  }
  await row.getByRole('cell', { name: 'ACTIVE', exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/delete-error.png" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-2" 'map(select(.title == $t)) | length == 1 and .[0].status == "ACTIVE"' > /dev/null

step "Save fails" "Add a record titled like an existing tag and choose Save; the backend refuses; 'The row could not be saved.' shows and the dialog stays open until Cancel."
pw.sh run-code "async page => { $lib
  const dialog = await addRecord(page);
  await fillField(dialog, 'title', 'Party');
  await dialog.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('The row could not be saved.').waitFor();
  await dialog.getByRole('button', { name: 'Save', exact: true }).waitFor();
  if (await field(dialog, 'title').inputValue() !== 'Party') throw new Error('the dialog lost what was typed');
  await cancelRecord(dialog);
}" > /dev/null
admin_api GET /api/admin/tags | jq -e '[.[] | select(.title == "Party")] | length == 1' > /dev/null

step "Add area group" "Open /admin/area-groups, add a record with a code and status DISABLED and Save; the group is listed and stored."
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/area-groups');
  await rowOf(page, 'area.group.cyclades').waitFor();
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}group-1');
  await pick(dialog, 'status', 'DISABLED');
  await saveRecord(dialog);
  await rowOf(page, '${p}group-1').getByRole('cell', { name: 'DISABLED', exact: true }).waitFor();
  await page.reload();
  await search(page, '${p}group-1');
  await rowOf(page, '${p}group-1').getByRole('cell', { name: 'DISABLED', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/area-groups | jq -e --arg c "${p}group-1" 'map(select(.code == $c)) | length == 1 and .[0].status == "DISABLED"' > /dev/null

step "Add language" "Open /admin/languages, add a record with every field filled and Save; the language is listed and stored with its code, description, ISO and status."
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/languages');
  await rowOf(page, 'lang.english').waitFor();
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}lang-1');
  await fillField(dialog, 'description', 'Verify description');
  await fillField(dialog, 'iso', 'VZ');
  await pick(dialog, 'status', 'DISABLED');
  await saveRecord(dialog);
  await page.reload();
  await search(page, '${p}lang-1');
  const saved = rowOf(page, '${p}lang-1');
  for (const text of ['Verify description', 'VZ', 'DISABLED']) await saved.getByRole('cell', { name: text, exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/languages | jq -e --arg c "${p}lang-1" 'map(select(.code == $c)) | length == 1 and .[0].description == "Verify description" and .[0].iso == "VZ" and .[0].status == "DISABLED"' > /dev/null

step "Add qualification" "Open /admin/qualifications, add a record with every field filled; the Type select offers GENERIC and LICENCE; Save stores the qualification."
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/qualifications');
  await rowById(page, '1').getByRole('cell', { name: 'International Certificate of Competence (ΙCC)', exact: true }).waitFor();
  const dialog = await addRecord(page);
  await fillField(dialog, 'title', '${p}qualification-1');
  await fillField(dialog, 'country', 'VZ');
  const types = await options(dialog, 'type');
  if (types.join() !== 'GENERIC,LICENCE') throw new Error('type options: ' + types.join());
  await pick(dialog, 'type', 'LICENCE');
  await pick(dialog, 'status', 'DISABLED');
  await saveRecord(dialog);
  await page.reload();
  await search(page, '${p}qualification-1');
  const saved = rowOf(page, '${p}qualification-1');
  for (const text of ['VZ', 'LICENCE', 'DISABLED']) await saved.getByRole('cell', { name: text, exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/qualifications | jq -e --arg t "${p}qualification-1" 'map(select(.title == $t)) | length == 1 and .[0].country == "VZ" and .[0].type == "LICENCE" and .[0].status == "DISABLED"' > /dev/null

step "Page areas" "Open /admin/areas; the table shows the first 15 rows; Next page shows the next 15 and Previous page goes back; each button is disabled on its last page."
areas=$(admin_api GET /api/admin/areas)
areas_total=$(jq length <<< "$areas")
second_page_first=$(jq -r 'sort_by(.id) | .[15].id' <<< "$areas")
test "$areas_total" -gt 30
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/areas');
  await rowOf(page, 'area.athens').waitFor();
  const next = page.getByRole('button', { name: 'Next page', exact: true });
  const previous = page.getByRole('button', { name: 'Previous page', exact: true });
  await page.getByText('1–15 of $areas_total', { exact: true }).waitFor();
  if (await page.locator('tbody tr').count() !== 15) throw new Error('the first page does not hold 15 rows');
  if (!(await previous.isDisabled())) throw new Error('Previous page is enabled on the first page');
  await next.click();
  await page.getByText('16–30 of $areas_total', { exact: true }).waitFor();
  await rowById(page, '$second_page_first').waitFor();
  if (await previous.isDisabled()) throw new Error('Previous page is disabled on the second page');
  await previous.click();
  await page.getByText('1–15 of $areas_total', { exact: true }).waitFor();
  await rowOf(page, 'area.athens').waitFor();
  const last = Math.ceil($areas_total / 15);
  for (let i = 1; i < last; i++) await next.click();
  await page.getByText(((last - 1) * 15 + 1) + '–$areas_total of $areas_total', { exact: true }).waitFor();
  if (!(await next.isDisabled())) throw new Error('Next page is enabled on the last page');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/areas-last-page.png" > /dev/null

step "Add area" "Open /admin/areas, add a record with every field filled, choosing the Cyclades area group; the Area group select offers every group; Save stores the area with that group."
groups=$(admin_api GET /api/admin/area-groups | jq length)
cyclades=$(admin_api GET /api/admin/area-groups | jq -er 'map(select(.code == "area.group.cyclades")) | .[0].id')
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/areas');
  await rowOf(page, 'area.athens').waitFor();
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}area-1');
  await fillField(dialog, 'keywords', 'verify keywords');
  await fillField(dialog, 'order', 7);
  await field(dialog, 'isPort').check();
  const groups = await options(dialog, 'areaGroup.id');
  if (groups.length !== $groups || !groups.includes('Cyclades')) throw new Error('area group options: ' + groups.join());
  await pick(dialog, 'areaGroup.id', 'Cyclades');
  await pick(dialog, 'status', 'DISABLED');
  await saveRecord(dialog);
  await page.reload();
  await search(page, '${p}area-1');
  const saved = rowOf(page, '${p}area-1');
  for (const text of ['verify keywords', '7', 'Cyclades', 'DISABLED']) await saved.getByRole('cell', { name: text, exact: true }).waitFor();
  await saved.getByLabel('Yes').waitFor();
}" > /dev/null
admin_api GET /api/admin/areas | tee "$EVIDENCE/areas.json" | jq -e --arg c "${p}area-1" --argjson g "$cyclades" 'map(select(.code == $c)) | length == 1 and .[0].keywords == "verify keywords" and .[0].order == 7 and .[0].isPort == true and .[0].areaGroup.id == $g and .[0].status == "DISABLED"' > /dev/null
pw.sh screenshot --filename="$EVIDENCE/area-added.png" > /dev/null

step "Area without group" "Add an area with only a code and choose Save; the backend refuses; 'The row could not be saved.' shows, the dialog stays open until Cancel, and nothing is stored."
pw.sh run-code "async page => { $lib
  await search(page, '');
  const dialog = await addRecord(page);
  await fillField(dialog, 'code', '${p}area-2');
  await dialog.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByText('The row could not be saved.').waitFor();
  await dialog.getByRole('button', { name: 'Save', exact: true }).waitFor();
  await cancelRecord(dialog);
}" > /dev/null
admin_api GET /api/admin/areas | jq -e --arg c "${p}area-2" 'all(.code != $c)' > /dev/null
