# Review skipper listings as an admin: change a listing's status from the table, read its details, approve or reject it, and open its photos.
# touches: src/components/cms/listings/admin-skipper-listing.tsx src/components/cms/listings/photo-strip.tsx src/components/cms/listings/qualification-item.tsx src/components/cms/listings/reject-listing-modal.tsx src/components/cms/listings/skippers-table.tsx src/components/general/fact-list.tsx src/hooks/settings/use-countries.ts src/pages/admin/listings/skippers/[id].tsx src/pages/admin/listings/skippers/index.tsx
# covers: /admin/listings/skippers, /admin/listings/skippers/[id]
# expects: the table lists a listing with its id, name link, email, types and status (skippers/index.tsx: AdminListingsSkippersPage, skippers-table.tsx: SkippersTable) -> List skipper
# expects: each row offers the buttons Set Active, Set Draft and Set Pending except its current status (skippers-table.tsx: SkippersTable) -> List skipper
# expects: a status button sets that status on the listing and the table shows it (skippers/index.tsx: onStatus) -> Set status from table
# expects: a row whose status is none of the three offers all three buttons (skippers-table.tsx: SkippersTable) -> Approve
# expects: the name link opens the listing's review page showing its status and Reject and Approve while it is pending (skippers/[id].tsx: AdminListingsSkipperPage; admin-skipper-listing.tsx: AdminSkipperListing) -> Open detail
# expects: the review page shows the personal details (admin-skipper-listing.tsx: AdminSkipperListing, fact-list.tsx: FactList) -> Read details
# expects: the review page shows the profile bio (admin-skipper-listing.tsx: AdminSkipperListing) -> Read details
# expects: the review page shows the licence types and the qualifications (admin-skipper-listing.tsx: AdminSkipperListing, qualification-item.tsx: QualificationItem) -> Read details
# expects: the review page shows the company details (admin-skipper-listing.tsx: AdminSkipperListing) -> Read details
# expects: on the Greek site the review page names the company's country in Greek (admin-skipper-listing.tsx: countryName, use-countries.ts: countryName) -> Read details in Greek
# expects: a detail the listing lacks is left out of the list (fact-list.tsx: FactList) -> Read details
# expects: Approve asks for confirmation that says Approve this skipper? (admin-skipper-listing.tsx: approve) -> Cancel approve
# expects: cancelling the approval keeps the status (admin-skipper-listing.tsx: approve) -> Cancel approve
# expects: Reject (the AdminSkipperListing reject button of admin-skipper-listing.tsx) opens a dialog that asks for the reason, and its Reject button (the AdminSkipperListing reject reason button of reject-listing-modal.tsx) stays off until a reason is written (admin-skipper-listing.tsx: AdminSkipperListing; reject-listing-modal.tsx: RejectListingModal) -> Cancel reject
# expects: cancelling the rejection keeps the status and forgets the reason (reject-listing-modal.tsx: RejectListingModal) -> Cancel reject
# expects: a rejection the backend fails shows an error and keeps the dialog open with the reason (reject-listing-modal.tsx: save) -> Reject fails
# expects: rejecting a listing that is no longer pending says so, closes the dialog and shows the new status (reject-listing-modal.tsx: save; skippers/[id].tsx: reject) -> Reject too late
# expects: rejecting sends the reason, sets the status REJECTED and the page shows both without Reject and Approve (reject-listing-modal.tsx: save; skippers/[id].tsx: reject) -> Reject
# expects: an approval the backend fails shows an error and keeps the listing pending (admin-skipper-listing.tsx: saveApproval) -> Approve fails
# expects: approving a listing that another admin already rejected says so and shows the new status with its reason (admin-skipper-listing.tsx: saveApproval; skippers/[id].tsx: changeStatus) -> Approve too late
# expects: Set ACTIVE on a row that is not pending says the listing is not waiting for review and keeps its status (skippers/index.tsx: onStatus) -> Set active refused
# expects: a status change the backend fails shows an error and keeps the row's status (skippers/index.tsx: onStatus) -> Set active refused
# expects: confirming Approve sets the status ACTIVE and the page shows it without Reject and Approve (admin-skipper-listing.tsx: approve; skippers/[id].tsx: changeStatus) -> Approve
# expects: the profile photo opens in a lightbox that closes (photo-strip.tsx: PhotoStrip) -> Open photos
# expects: a gallery photo opens in a lightbox that closes (photo-strip.tsx: PhotoStrip) -> Open photos
# expects: the identification card photos open in a lightbox that moves to the next and previous photo (photo-strip.tsx: PhotoStrip) -> Open photos
# expects: a qualification photo opens in a lightbox that closes (qualification-item.tsx: QualificationItem) -> Open photos
# expects: an unknown listing id renders the layout with no review page (skippers/[id].tsx: AdminListingsSkipperPage) -> Open unknown listing

admin=verify-acs-review-admin@example.com
prefix=verify-acs-review-$EPOCHSECONDS

cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }
status_is() { api.sh --as "$admin" GET /api/admin/listings/skippers/$id | jq -e --arg s "$1" '.status == $s' > /dev/null; }

account.sh create "$admin" admin Verify Admin > /dev/null
cleanup
created=$(skipper.sh create "$prefix")
id=$(jq -r .skipperId <<< "$created")
owner=$(jq -r .ownerEmail <<< "$created")
first=$(jq -r .firstName <<< "$created")
last=$(jq -r .lastName <<< "$created")
api.sh --as "$admin" GET /api/admin/listings/skippers/$id > "$EVIDENCE/listing-before.json"
company=$(jq -c '.company' "$EVIDENCE/listing-before.json")
bio=$(jq -r '.bio' "$EVIDENCE/listing-before.json")
list_url="$WEB/admin/listings/skippers"

step "List skipper" "Open the skippers table and search for the listing's owner; its row shows the id, the name link, email, SKIPPER, ACTIVE and only the Set DRAFT and Set PENDING buttons."
signin.sh "$admin" /admin/listings/skippers
pw.sh run-code "async page => {
  await page.getByRole('searchbox').fill('$owner');
  const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: '$owner', exact: true }) });
  await row.waitFor();
  await row.getByRole('cell', { name: '$id', exact: true }).waitFor();
  await row.getByRole('cell', { name: '$first ${last:0:1}.', exact: true }).getByRole('link').waitFor();
  await row.getByRole('cell', { name: 'SKIPPER', exact: true }).waitFor();
  await row.getByRole('cell', { name: 'ACTIVE', exact: true }).waitFor();
  await row.getByRole('button', { name: 'Set DRAFT' }).waitFor();
  await row.getByRole('button', { name: 'Set PENDING' }).waitFor();
  if (await row.getByRole('button', { name: 'Set ACTIVE' }).count()) throw new Error('the row offers its own status');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/skippers-table.png" > /dev/null

step "Set status from table" "Choose Set DRAFT on the row, then Set PENDING; each time the row shows the new status and offers the other two buttons, and the backend stores it."
pw.sh run-code "async page => {
  const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: '$owner', exact: true }) });
  await row.getByRole('button', { name: 'Set DRAFT' }).click();
  await row.getByRole('cell', { name: 'DRAFT', exact: true }).waitFor();
  await row.getByRole('button', { name: 'Set ACTIVE' }).waitFor();
  await row.getByRole('button', { name: 'Set PENDING' }).waitFor();
  if (await row.getByRole('button', { name: 'Set DRAFT' }).count()) throw new Error('the row offers its own status');
}" > /dev/null
status_is DRAFT
pw.sh run-code "async page => {
  const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: '$owner', exact: true }) });
  await row.getByRole('button', { name: 'Set PENDING' }).click();
  await row.getByRole('cell', { name: 'PENDING', exact: true }).waitFor();
  await row.getByRole('button', { name: 'Set ACTIVE' }).waitFor();
  await row.getByRole('button', { name: 'Set DRAFT' }).waitFor();
}" > /dev/null
status_is PENDING

step "Open detail" "Choose the name link; the review page opens for the listing and shows the listing's name, the status PENDING, Reject and Approve."
pw.sh run-code "async page => {
  await page.getByRole('row').filter({ has: page.getByRole('cell', { name: '$owner', exact: true }) }).getByRole('link').click();
  await page.waitForURL('**/admin/listings/skippers/$id');
  await page.getByRole('heading', { level: 1, name: '$first ${last:0:1}.', exact: true }).waitFor();
  await page.getByRole('main').getByText('PENDING', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Reject' }).waitFor();
  await page.getByRole('button', { name: 'Approve' }).waitFor();
}" > /dev/null

step "Read details" "Read the four sections of the review page; each value matches the listing the backend holds, and the details the listing lacks are left out."
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  const term = label => main.locator('xpath=//dt[normalize-space(.)=\"' + label + '\"]');
  const value = label => term(label).locator('xpath=following-sibling::dd[1]');
  const expected = {
    'First name': '$first',
    'Last name': '$last',
    'Date of birth': '1985-05-20',
    'Mobile': '306912345678',
    'Languages': 'Greek, English',
    'Licence types': 'Sailboat, Motorboat',
    'Registered name': '$first Sailing Ltd',
    'Brand name': '$first Sailing',
    'Country': 'Greece',
    'City': 'Athens',
    'ZIP Code': '10431',
    'Main address': '1 Harbour Street',
    'Phone': '306912345678',
    'Email': '$first-company@example.com',
    'VAT Code': 'EL',
    'VAT Number': '123456789',
    'Director name': '$first $last',
  };
  for (const [label, text] of Object.entries(expected)) {
    const unordered = label === 'Languages' || label === 'Licence types';
    const normalize = shown => unordered ? shown.split(', ').sort().join(', ') : shown;
    const actual = (await value(label).innerText()).trim();
    if (normalize(actual) !== normalize(text)) throw new Error(label + ' shows ' + actual + ' instead of ' + text);
  }
  const bioText = await main.getByRole('heading', { name: 'Bio', exact: true }).locator('xpath=following-sibling::p[1]').innerText();
  if (bioText.trim() !== $(jq -Rn --arg v "$bio" '$v').trim()) throw new Error('bio shows ' + bioText);
  const qualification = await main.getByRole('heading', { name: 'Qualifications', exact: true }).locator('xpath=following-sibling::ul[1]').innerText();
  if (!qualification.includes('International Certificate of Competence')) throw new Error('qualification shows ' + qualification);
  for (const label of ['State', 'Secondary address', 'Website']) {
    if (await term(label).count()) throw new Error(label + ' shows for a detail the listing lacks');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/skipper-detail.png" > /dev/null
jq -e '.company.state == null and .company.website == null and .company.address2 == null' "$EVIDENCE/listing-before.json" > /dev/null

step "Read details in Greek" "Open the same review page on the Greek site; the company's country is Ελλάδα. Then go back to the English page."
pw.sh run-code "async page => {
  const url = page.url();
  await page.goto('$WEB/el/admin/listings/skippers/$id');
  await page.locator('dt', { hasText: /^Χώρα$/ }).locator('xpath=following-sibling::dd[1]').filter({ hasText: /^Ελλάδα$/ }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/skipper-detail-greek.png', fullPage: true });
  await page.goto(url);
  await page.getByRole('button', { name: 'Approve' }).waitFor();
}" > /dev/null

step "Cancel approve" "Choose Approve; a confirmation says Approve this skipper?. Choose Cancel; the page still shows the status PENDING and the backend status is PENDING."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Approve' }).click();
  await page.getByRole('dialog').getByRole('heading', { name: 'Approve this skipper?' }).waitFor();
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('main').getByText('PENDING', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Approve' }).waitFor();
}" > /dev/null
status_is PENDING

step "Cancel reject" "Choose Reject; a dialog says Reject this skipper? and its Reject button is off until a reason is written. Write one and choose Cancel; the page and the backend keep PENDING, and the reopened dialog is empty."
pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog');
  const send = dialog.getByRole('button', { name: 'Reject', exact: true });
  await page.getByRole('button', { name: 'Reject' }).click();
  await dialog.getByRole('heading', { name: 'Reject this skipper?' }).waitFor();
  if (await send.isEnabled()) throw new Error('Reject is on without a reason');
  await dialog.locator('[name=reason]').fill('   ');
  if (await send.isEnabled()) throw new Error('Reject is on with a blank reason');
  await dialog.locator('[name=reason]').fill('Forget this');
  if (!(await send.isEnabled())) throw new Error('Reject is off with a reason');
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByRole('main').getByText('PENDING', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Reject' }).click();
  if (await dialog.locator('[name=reason]').inputValue()) throw new Error('the reopened dialog kept the reason');
}" > /dev/null
status_is PENDING

step "Reject fails" "Write a reason and choose Reject while the backend answers 500; an error shows and the dialog stays open with the reason."
pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog');
  await dialog.locator('[name=reason]').fill('The ID photo is blurred.');
  await page.route('**/api/admin/listings/skippers/$id/reject', route => route.request().method() === 'PUT' ? route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }) : route.continue());
  try {
    await dialog.getByRole('button', { name: 'Reject', exact: true }).click();
    await page.getByRole('alert').filter({ hasText: 'The listing could not be rejected. Please try again.' }).waitFor();
  } finally {
    await page.unroute('**/api/admin/listings/skippers/$id/reject');
  }
  if (await dialog.locator('[name=reason]').inputValue() !== 'The ID photo is blurred.') throw new Error('the dialog lost the reason');
  await dialog.getByRole('button', { name: 'Reject', exact: true }).waitFor();
}" > /dev/null
status_is PENDING

step "Reject too late" "While the dialog is open the listing is approved elsewhere; choose Reject; a message says it is no longer waiting for review, the dialog closes and the page shows ACTIVE."
api.sh --as "$admin" PUT "/api/admin/listings/skippers/$id/status?status=ACTIVE" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('dialog').getByRole('button', { name: 'Reject', exact: true }).click();
  await page.getByRole('alert').filter({ hasText: 'it is no longer waiting for review' }).waitFor();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('main').getByText('ACTIVE', { exact: true }).waitFor();
}" > /dev/null
status_is ACTIVE

step "Approve fails" "On the pending listing choose Approve and Confirm while the backend answers 500; an error shows and the page keeps PENDING and Approve."
api.sh --as "$admin" PUT "/api/admin/listings/skippers/$id/status?status=PENDING" > /dev/null
pw.sh run-code "async page => {
  await page.reload();
  await page.route('**/api/admin/listings/skippers/$id/status?*', route => route.request().method() === 'PUT' ? route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }) : route.continue());
  try {
    await page.getByRole('button', { name: 'Approve' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
    await page.getByRole('alert').filter({ hasText: 'The listing could not be approved. Please try again.' }).waitFor();
  } finally {
    await page.unroute('**/api/admin/listings/skippers/$id/status?*');
  }
  await page.getByRole('main').getByText('PENDING', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Approve' }).waitFor();
}" > /dev/null
status_is PENDING

step "Approve too late" "Another admin rejects the listing while the page still shows it pending; choose Approve and Confirm; a message says it is not waiting for review, and the page shows REJECTED and the other admin's reason."
api.sh --as "$admin" PUT "/api/admin/listings/skippers/$id/reject" '{"reason":"Rejected by a colleague."}' > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Approve' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
  await page.getByRole('alert').filter({ hasText: 'it is not waiting for review' }).waitFor();
  await page.getByRole('main').getByText('REJECTED', { exact: true }).waitFor();
  await page.getByText('Rejected by a colleague.', { exact: true }).waitFor();
  if (await page.getByRole('button', { name: 'Approve' }).count()) throw new Error('Approve shows for a rejected listing');
  await page.screenshot({ path: '$EVIDENCE/approve-too-late.png' });
}" > /dev/null
status_is REJECTED

step "Set active refused" "In the table choose Set ACTIVE on the rejected row; a message says it is not waiting for review. Choose Set DRAFT while the backend answers 500; an error shows. The row keeps REJECTED."
pw.sh run-code "async page => {
  await page.goto('$list_url');
  await page.getByRole('banner').getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('searchbox').fill('$owner');
  const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: '$owner', exact: true }) });
  await row.getByRole('button', { name: 'Set ACTIVE' }).click();
  await page.getByRole('alert').filter({ hasText: 'it is not waiting for review' }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/set-active-refused.png' });
  await page.route('**/api/admin/listings/skippers/$id/status?*', route => route.request().method() === 'PUT' ? route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }) : route.continue());
  try {
    await row.getByRole('button', { name: 'Set DRAFT' }).click();
    await page.getByRole('alert').filter({ hasText: 'The status could not be changed. Please try again.' }).waitFor();
  } finally {
    await page.unroute('**/api/admin/listings/skippers/$id/status?*');
  }
  await row.getByRole('cell', { name: 'REJECTED', exact: true }).waitFor();
  await page.goto('$list_url/$id');
  await page.getByRole('main').getByText('REJECTED', { exact: true }).waitFor();
}" > /dev/null
status_is REJECTED

step "Reject" "On the pending listing choose Reject, write a reason of two lines and send it; the page shows the status REJECTED and the reason without Reject and Approve, and the backend holds both."
api.sh --as "$admin" PUT "/api/admin/listings/skippers/$id/status?status=PENDING" > /dev/null
pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog');
  await page.reload();
  await page.getByRole('button', { name: 'Reject' }).click();
  await dialog.locator('[name=reason]').fill('The ID photo is blurred.\nPlease take a new one.');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/reject-dialog.png" > /dev/null
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  await page.getByRole('dialog').getByRole('button', { name: 'Reject', exact: true }).click();
  await main.getByText('REJECTED', { exact: true }).waitFor();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  const reason = await main.getByRole('heading', { name: 'Rejection reason', exact: true }).locator('xpath=following-sibling::p[1]').innerText();
  if (reason !== 'The ID photo is blurred.\nPlease take a new one.') throw new Error('the reason shows ' + reason);
  if (await page.getByRole('button', { name: 'Reject' }).count() + await page.getByRole('button', { name: 'Approve' }).count()) throw new Error('Reject or Approve shows for a rejected listing');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/rejected-detail.png" > /dev/null
status_is REJECTED
api.sh --as "$admin" GET /api/admin/listings/skippers/$id | jq -e '.rejectionReason == "The ID photo is blurred.\nPlease take a new one."' > /dev/null

step "Approve" "From the table set the rejected row to PENDING (it offers all three buttons), open it and choose Approve and Confirm; the page shows the status ACTIVE without Reject and Approve, and the backend status is ACTIVE."
pw.sh run-code "async page => {
  await page.goto('$list_url');
  await page.getByRole('banner').getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('searchbox').fill('$owner');
  const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: '$owner', exact: true }) });
  await row.getByRole('cell', { name: 'REJECTED', exact: true }).waitFor();
  for (const status of ['ACTIVE', 'DRAFT', 'PENDING']) await row.getByRole('button', { name: 'Set ' + status }).waitFor();
  await row.getByRole('button', { name: 'Set PENDING' }).click();
  await row.getByRole('cell', { name: 'PENDING', exact: true }).waitFor();
  await row.getByRole('link').click();
  await page.waitForURL('**/admin/listings/skippers/$id');
  await page.getByRole('main').getByText('PENDING', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Approve' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
  await page.getByRole('main').getByText('ACTIVE', { exact: true }).waitFor();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  if (await page.getByRole('button', { name: 'Reject' }).count() + await page.getByRole('button', { name: 'Approve' }).count()) throw new Error('Reject or Approve shows for an active listing');
}" > /dev/null
status_is ACTIVE

step "Open photos" "Open the profile photo, a gallery photo, the identification card photos (moving to the next and previous) and the qualification photo; each lightbox opens and closes."
pw.sh run-code "async page => {
  const lightbox = page.locator('.ril__outer');
  const close = async () => {
    for (let attempt = 0; attempt < 5 && await lightbox.count(); attempt++) {
      await page.locator('.ril-close').click({ timeout: 3000 }).catch(() => {});
      await lightbox.waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
    }
    await lightbox.waitFor({ state: 'detached' });
  };
  const current = () => page.locator('.ril-image-current').getAttribute('src');

  await page.getByRole('button', { name: 'Open Profile Photo photo 1', exact: true }).click();
  await lightbox.waitFor();
  await close();

  await page.getByRole('button', { name: 'Open Gallery photo 1', exact: true }).click();
  await lightbox.waitFor();
  await close();

  const idButtons = page.getByRole('button', { name: /^Open Identification Card photo \d+$/ });
  if (await idButtons.count() !== 2) throw new Error('expected two identification photos, found ' + await idButtons.count());
  await idButtons.first().click();
  await lightbox.waitFor();
  await page.locator('.ril-image-current[src]').waitFor();
  const firstPhoto = await current();
  await page.locator('.ril-next-button').click();
  await page.locator('.ril-image-current:not([src=\"' + firstPhoto + '\"])').waitFor();
  for (let attempt = 0; attempt < 5 && (await current()) !== firstPhoto; attempt++) {
    await page.locator('.ril-prev-button').click();
    await page.locator('.ril-image-current[src=\"' + firstPhoto + '\"]').waitFor({ timeout: 3000 }).catch(() => {});
  }
  await page.locator('.ril-image-current[src=\"' + firstPhoto + '\"]').waitFor();
  await close();

  await page.getByRole('button', { name: /^View photo of / }).first().click();
  await lightbox.waitFor();
  await close();
}" > /dev/null

step "Open unknown listing" "Open the review page of a listing id that does not exist; the backend answers 404 and the page shows the layout with no review."
pw.sh run-code "async page => {
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url().includes('/api/admin/listings/skippers/999999999')),
    page.goto('$list_url/999999999'),
  ]);
  if (response.status() !== 404) throw new Error('the backend answered ' + response.status());
  await page.getByRole('navigation', { name: 'Admin', exact: true }).getByRole('link', { name: 'Skippers', exact: true }).waitFor();
  await page.getByRole('heading', { level: 1, name: 'Review Skipper', exact: true }).waitFor();
  await page.getByRole('banner').getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await page.getByRole('heading', { name: 'Personal details', exact: true }).count() + await page.getByRole('button', { name: 'Approve' }).count()) throw new Error('a review shows for an unknown listing');
}" > /dev/null
