# Add, edit, cancel, search and delete rows of the admin tags, area groups, languages, qualifications and areas tables.
# touches: src/components/cms/table/crud-table.tsx src/components/cms/table/data-table-toolbar.tsx src/hooks/cms/use-actions-column.tsx src/pages/admin/area-groups.tsx src/pages/admin/areas.tsx src/pages/admin/languages.tsx src/pages/admin/qualifications.tsx src/pages/admin/tags.tsx
# covers: /admin/area-groups, /admin/areas, /admin/tags, /admin/languages, /admin/qualifications
# expects: the tags table lists the stored tags by ascending id with an Actions column of Edit and Delete (tags.tsx: TagsPage; use-actions-column.tsx: useActionsColumn) -> Open tags
# expects: Add record opens an editable row at the top with the empty row's defaults, status ACTIVE (data-table-toolbar.tsx: DataTableToolbar, handleClick) -> Add and cancel tag
# expects: Cancel on a new row removes it and stores nothing (use-actions-column.tsx: handleCancelClick) -> Add and cancel tag
# expects: Save on a new row asks for confirmation, then stores it and shows it with its new id (use-actions-column.tsx: handleSaveClick; crud-table.tsx: processRowUpdate, confirm) -> Add tag
# expects: Edit turns a row into inputs with Save and Cancel (use-actions-column.tsx: handleEditClick) -> Decline save
# expects: declining the save confirmation keeps the old row and sends nothing (crud-table.tsx: confirm, processRowUpdate) -> Decline save
# expects: Cancel on an existing row drops the typed values (use-actions-column.tsx: handleCancelClick) -> Cancel edit
# expects: Save on a row nothing changed in sends nothing and asks nothing (crud-table.tsx: processRowUpdate) -> Save without change
# expects: Save on an edited row stores the new title and status (crud-table.tsx: processRowUpdate) -> Edit tag
# expects: the quick search box filters the rows (data-table-toolbar.tsx: DataTableToolbar) -> Search tags
# expects: Delete asks for confirmation and declining deletes nothing (use-actions-column.tsx: handleDeleteClick; crud-table.tsx: onDeleteRow, confirm) -> Decline delete
# expects: a confirmed Delete marks the row deleted and refreshes the table (crud-table.tsx: onDeleteRow) -> Delete tag
# expects: a failed delete shows the delete error notification and keeps the row (crud-table.tsx: onDeleteRow, notifyError) -> Delete fails
# expects: a failed save shows the save error notification and keeps the row in edit mode (crud-table.tsx: processRowUpdate, notifyError) -> Save fails
# expects: the area groups table lists the groups and adds one with its code and status (area-groups.tsx: AreaGroupsPage) -> Add area group
# expects: the languages table adds a language with its code, description, ISO and status (languages.tsx: LanguagesPage) -> Add language
# expects: the qualifications table adds a qualification with its title, country, type and status, the type offering GENERIC and LICENCE (qualifications.tsx: AdminQualificationsPage) -> Add qualification
# expects: the areas table adds an area with its code, keywords, order, port flag, area group and status, the area group select offering the active groups (areas.tsx: AreasPage) -> Add area
# expects: an area saved without an area group is refused with the save error notification (areas.tsx: AreasPage; crud-table.tsx: processRowUpdate, notifyError) -> Area without group

admin=verify-admin-catalog-simple-tables-1@example.com
p=verify-admin-catalog-simple-tables-
admin_api() { api.sh --as "$admin" "$@"; }
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")

cleanup() {
  db.sh "delete from skp_tag where title like '$p%'; delete from skp_area where code like '$p%'; delete from skp_area_group where code like '$p%'; delete from skp_language where code like '$p%'; delete from skp_qualification where title like '$p%'" > /dev/null
}

step "Open tags" "Sign in as an admin and open /admin/tags; the seeded tags are listed by ascending id, each with Edit and Delete."
account.sh create "$admin" admin Verify Admin > /dev/null
cleanup
signin.sh "$admin" /admin/tags
pw.sh run-code "async page => { $lib
  await page.getByRole('button', { name: 'Add record' }).waitFor();
  const first = page.locator('[role=row][data-id]').first();
  await first.getByRole('gridcell', { name: 'Party', exact: true }).waitFor();
  if (await first.getAttribute('data-id') !== '1') throw new Error('rows are not sorted by ascending id');
  await first.getByRole('menuitem', { name: 'Edit' }).waitFor();
  await first.getByRole('menuitem', { name: 'Delete' }).waitFor();
  await page.getByRole('columnheader', { name: 'Actions' }).waitFor();
}" > /dev/null

step "Add and cancel tag" "Choose Add record; a new row opens with status ACTIVE; type a title and choose Cancel; the row is gone and nothing is stored."
pw.sh run-code "async page => { $lib
  const row = await addRecord(page);
  await field(row, 'status').getByRole('combobox').filter({ hasText: 'ACTIVE' }).waitFor();
  await row.getByRole('menuitem', { name: 'Save' }).waitFor();
  await fillField(row, 'title', '${p}cancelled');
  await row.getByRole('menuitem', { name: 'Cancel' }).click();
  await newRow(page).waitFor({ state: 'detached' });
  await rowById(page, '1').getByRole('gridcell', { name: 'Party', exact: true }).waitFor();
  if (await page.getByRole('dialog').count()) throw new Error('a dialog opened on Cancel');
}" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}cancelled" 'all(.title != $t)' > /dev/null

step "Add tag" "Add a record, type a title and choose Save; a confirmation opens; Confirm stores the tag, which shows with a numeric id after a reload."
pw.sh run-code "async page => { $lib
  const row = await addRecord(page);
  await fillField(row, 'title', '${p}tag-1');
  await saveRow(page, row);
  await newRow(page).waitFor({ state: 'detached' });
  await page.getByRole('gridcell', { name: '${p}tag-1', exact: true }).waitFor();
  await page.reload();
  await page.getByRole('gridcell', { name: '${p}tag-1', exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/tag-added.png" > /dev/null
tag=$(admin_api GET /api/admin/tags | jq -er --arg t "${p}tag-1" 'map(select(.title == $t)) | .[0].id')
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-1" 'map(select(.title == $t)) | length == 1 and .[0].status == "ACTIVE"' > /dev/null

step "Decline save" "Edit the tag, change its title and status, choose Save and then Cancel in the confirmation; the row keeps its old title and nothing is stored."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$tag');
  await row.getByRole('menuitem', { name: 'Edit' }).click();
  await row.getByRole('menuitem', { name: 'Save' }).waitFor();
  await row.getByRole('menuitem', { name: 'Cancel' }).waitFor();
  await fillField(row, 'title', '${p}tag-1-declined');
  await pick(page, row, 'status', 'DISABLED');
  await row.getByRole('menuitem', { name: 'Save' }).click();
  await page.getByRole('dialog').getByRole('heading', { name: 'Are you sure you want to save this row?' }).waitFor();
  await confirmDialog(page, 'Cancel');
  await row.getByRole('menuitem', { name: 'Edit' }).waitFor();
  await row.getByRole('gridcell', { name: '${p}tag-1', exact: true }).waitFor();
  await row.getByRole('gridcell', { name: 'ACTIVE', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-1" 'map(select(.title == $t)) | length == 1 and .[0].status == "ACTIVE"' > /dev/null

step "Cancel edit" "Edit the tag, type another title and choose Cancel; the old title shows, no confirmation opens and nothing is stored."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$tag');
  await row.getByRole('menuitem', { name: 'Edit' }).click();
  await fillField(row, 'title', '${p}tag-1-cancelled');
  await row.getByRole('menuitem', { name: 'Cancel' }).click();
  await row.getByRole('menuitem', { name: 'Edit' }).waitFor();
  await row.getByRole('gridcell', { name: '${p}tag-1', exact: true }).waitFor();
  if (await page.getByRole('dialog').count()) throw new Error('a dialog opened on Cancel');
}" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-1" 'map(select(.title == $t)) | length == 1' > /dev/null

step "Save without change" "Edit the tag and choose Save without typing; the row leaves edit mode, no confirmation opens and no request is sent."
pw.sh run-code "async page => { $lib
  const requests = [];
  page.on('request', request => { if (request.method() !== 'GET') requests.push(request.method() + ' ' + request.url()); });
  const row = rowById(page, '$tag');
  await row.getByRole('menuitem', { name: 'Edit' }).click();
  await row.getByRole('menuitem', { name: 'Save' }).click();
  await row.getByRole('menuitem', { name: 'Edit' }).waitFor();
  await settle(page);
  if (await page.getByRole('dialog').count()) throw new Error('a confirmation opened for an unchanged row');
  if (requests.length) throw new Error('requests were sent: ' + requests.join(', '));
}" > /dev/null

step "Edit tag" "Edit the tag, change its title and status to DISABLED, Save and Confirm; the new values show after a reload and are stored."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$tag');
  await row.getByRole('menuitem', { name: 'Edit' }).click();
  await fillField(row, 'title', '${p}tag-1-edited');
  await pick(page, row, 'status', 'DISABLED');
  await saveRow(page, row);
  await row.getByRole('gridcell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await page.reload();
  await row.getByRole('gridcell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await row.getByRole('gridcell', { name: 'DISABLED', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-1-edited" 'map(select(.title == $t)) | length == 1 and .[0].status == "DISABLED"' > /dev/null

step "Search tags" "Type the tag's title into Search; only that tag stays listed; clearing the search lists the seeded tags again."
pw.sh run-code "async page => { $lib
  await search(page, '${p}tag-1-edited');
  await page.getByRole('gridcell', { name: 'Party', exact: true }).waitFor({ state: 'detached' });
  await rowById(page, '$tag').getByRole('gridcell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await search(page, '');
  await page.getByRole('gridcell', { name: 'Party', exact: true }).waitFor();
}" > /dev/null

step "Decline delete" "Choose Delete on the tag; a confirmation opens; choose Cancel; the tag stays and is not deleted."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$tag');
  await row.getByRole('menuitem', { name: 'Delete' }).click();
  await page.getByRole('dialog').getByRole('heading', { name: 'You are about to delete this row. Are you sure?' }).waitFor();
  await confirmDialog(page, 'Cancel');
  await row.getByRole('gridcell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await row.getByRole('gridcell', { name: 'DISABLED', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-1-edited" 'map(select(.title == $t)) | length == 1 and .[0].status == "DISABLED"' > /dev/null

step "Delete tag" "Choose Delete and Confirm; the backend marks the tag DELETED and the table lists it with an empty status."
pw.sh run-code "async page => { $lib
  const row = rowById(page, '$tag');
  await row.getByRole('menuitem', { name: 'Delete' }).click();
  await confirmDialog(page, 'Confirm');
  await row.getByRole('gridcell', { name: 'DISABLED', exact: true }).waitFor({ state: 'detached' });
  await row.getByRole('gridcell', { name: '${p}tag-1-edited', exact: true }).waitFor();
  await page.getByRole('gridcell', { name: 'Party', exact: true }).waitFor();
  if ((await field(row, 'status').innerText()).trim() !== '') throw new Error('the deleted row still shows a status');
}" > /dev/null
tag_deleted() { admin_api GET /api/admin/tags | tee "$EVIDENCE/tags-after-delete.json" | jq -e --arg t "${p}tag-1-edited" 'map(select(.title == $t)) | length == 1 and .[0].status == "DELETED"'; }
wait_for 10 tag_deleted > /dev/null

step "Delete fails" "With the delete request blocked, choose Delete and Confirm on another tag; the notification 'The row could not be deleted.' shows and the tag stays ACTIVE."
tag2=$(admin_api POST /api/admin/tags "$(jq -nc --arg t "${p}tag-2" '{title: $t, status: "ACTIVE"}')" | jq -er .id)
pw.sh run-code "async page => { $lib
  await page.reload();
  const row = rowById(page, '$tag2');
  await row.getByRole('gridcell', { name: '${p}tag-2', exact: true }).waitFor();
  await page.route('**/api/admin/tags/*', route => route.request().method() === 'DELETE' ? route.abort() : route.continue());
  try {
    await row.getByRole('menuitem', { name: 'Delete' }).click();
    await confirmDialog(page, 'Confirm');
    await page.getByText('The row could not be deleted.').waitFor();
  } finally {
    await page.unroute('**/api/admin/tags/*');
  }
  await row.getByRole('gridcell', { name: '${p}tag-2', exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/delete-error.png" > /dev/null
admin_api GET /api/admin/tags | jq -e --arg t "${p}tag-2" 'map(select(.title == $t)) | length == 1 and .[0].status == "ACTIVE"' > /dev/null

step "Save fails" "Add a record titled like an existing tag and Save and Confirm; the backend refuses; 'The row could not be saved.' shows and the row stays in edit mode until Cancel."
pw.sh run-code "async page => { $lib
  const row = await addRecord(page);
  await fillField(row, 'title', 'Party');
  await saveRow(page, row);
  await page.getByText('The row could not be saved.').waitFor();
  await row.getByRole('menuitem', { name: 'Save' }).waitFor();
  await row.getByRole('menuitem', { name: 'Cancel' }).click();
  await newRow(page).waitFor({ state: 'detached' });
}" > /dev/null
admin_api GET /api/admin/tags | jq -e '[.[] | select(.title == "Party")] | length == 1' > /dev/null

step "Add area group" "Open /admin/area-groups, add a record with a code and status DISABLED, Save and Confirm; the group is stored and listed after a reload."
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/area-groups');
  await page.getByRole('gridcell', { name: 'area.group.cyclades', exact: true }).waitFor();
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}group-1');
  await pick(page, row, 'status', 'DISABLED');
  await saveRow(page, row);
  await newRow(page).waitFor({ state: 'detached' });
  await page.reload();
  await search(page, '${p}group-1');
  await rowOf(page, '${p}group-1').getByRole('gridcell', { name: 'DISABLED', exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/area-groups | jq -e --arg c "${p}group-1" 'map(select(.code == $c)) | length == 1 and .[0].status == "DISABLED"' > /dev/null

step "Add language" "Open /admin/languages, add a record with every field filled, Save and Confirm; the language is stored with its code, description, ISO and status."
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/languages');
  await page.getByRole('gridcell', { name: 'lang.english', exact: true }).waitFor();
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}lang-1');
  await fillField(row, 'description', 'Verify description');
  await fillField(row, 'iso', 'VZ');
  await pick(page, row, 'status', 'DISABLED');
  await saveRow(page, row);
  await newRow(page).waitFor({ state: 'detached' });
  await page.reload();
  await search(page, '${p}lang-1');
  const saved = rowOf(page, '${p}lang-1');
  for (const text of ['Verify description', 'VZ', 'DISABLED']) await saved.getByRole('gridcell', { name: text, exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/languages | jq -e --arg c "${p}lang-1" 'map(select(.code == $c)) | length == 1 and .[0].description == "Verify description" and .[0].iso == "VZ" and .[0].status == "DISABLED"' > /dev/null

step "Add qualification" "Open /admin/qualifications, add a record with every field filled; the Type select offers GENERIC and LICENCE; Save and Confirm store the qualification."
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/qualifications');
  await rowById(page, '1').getByRole('gridcell', { name: 'International Certificate of Competence (ΙCC)', exact: true }).waitFor();
  const row = await addRecord(page);
  await fillField(row, 'title', '${p}qualification-1');
  await fillField(row, 'country', 'VZ');
  await field(row, 'type').getByRole('combobox').click();
  const types = await page.getByRole('option').allInnerTexts();
  if (types.join() !== 'GENERIC,LICENCE') throw new Error('type options: ' + types.join());
  await page.getByRole('option', { name: 'LICENCE', exact: true }).click();
  await pick(page, row, 'status', 'DISABLED');
  await saveRow(page, row);
  await newRow(page).waitFor({ state: 'detached' });
  await page.reload();
  await search(page, '${p}qualification-1');
  const saved = rowOf(page, '${p}qualification-1');
  for (const text of ['VZ', 'LICENCE', 'DISABLED']) await saved.getByRole('gridcell', { name: text, exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/qualifications | jq -e --arg t "${p}qualification-1" 'map(select(.title == $t)) | length == 1 and .[0].country == "VZ" and .[0].type == "LICENCE" and .[0].status == "DISABLED"' > /dev/null

step "Add area" "Open /admin/areas, add a record with every field filled, choosing the Cyclades area group; Save and Confirm store the area with that group."
active_groups=$(api.sh GET /api/commons/area-groups | jq length)
cyclades=$(api.sh GET /api/commons/area-groups | jq -er 'map(select(.code == "area.group.cyclades")) | .[0].id')
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/areas');
  await page.getByRole('gridcell', { name: 'area.athens', exact: true }).waitFor();
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}area-1');
  await fillField(row, 'keywords', 'verify keywords');
  await fillField(row, 'order', 7);
  await field(row, 'isPort').getByRole('checkbox').check();
  await field(row, 'areaGroup').getByRole('combobox').click();
  const groups = await page.getByRole('option').allInnerTexts();
  if (groups.length !== $active_groups || !groups.includes('Cyclades')) throw new Error('area group options: ' + groups.join());
  await page.getByRole('option', { name: 'Cyclades', exact: true }).click();
  await pick(page, row, 'status', 'DISABLED');
  await saveRow(page, row);
  await newRow(page).waitFor({ state: 'detached' });
  await page.reload();
  await search(page, '${p}area-1');
  const saved = rowOf(page, '${p}area-1');
  for (const text of ['verify keywords', '7', 'Cyclades', 'DISABLED']) await saved.getByRole('gridcell', { name: text, exact: true }).waitFor();
}" > /dev/null
admin_api GET /api/admin/areas | tee "$EVIDENCE/areas.json" | jq -e --arg c "${p}area-1" --argjson g "$cyclades" 'map(select(.code == $c)) | length == 1 and .[0].keywords == "verify keywords" and .[0].order == 7 and .[0].isPort == true and .[0].areaGroup.id == $g and .[0].status == "DISABLED"' > /dev/null
pw.sh screenshot --filename="$EVIDENCE/area-added.png" > /dev/null

step "Area without group" "Add an area with only a code and Save and Confirm; the backend refuses; 'The row could not be saved.' shows, the row stays editable until Cancel, and nothing is stored."
pw.sh run-code "async page => { $lib
  await search(page, '');
  const row = await addRecord(page);
  await fillField(row, 'code', '${p}area-2');
  await saveRow(page, row);
  await page.getByText('The row could not be saved.').waitFor();
  await row.getByRole('menuitem', { name: 'Save' }).waitFor();
  await row.getByRole('menuitem', { name: 'Cancel' }).click();
  await newRow(page).waitFor({ state: 'detached' });
}" > /dev/null
admin_api GET /api/admin/areas | jq -e --arg c "${p}area-2" 'all(.code != $c)' > /dev/null
