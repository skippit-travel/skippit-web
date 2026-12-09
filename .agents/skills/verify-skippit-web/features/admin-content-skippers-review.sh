# Review skipper listings as an admin: change a listing's status from the table, read its details, approve or reject it, and open its photos.
# touches: src/components/cms/listings/admin-skipper-listing.tsx src/components/cms/listings/photo-strip.tsx src/components/cms/listings/qualification-item.tsx src/components/cms/listings/skippers-table.tsx src/components/general/fact-list.tsx src/pages/admin/listings/skippers/[id].tsx src/pages/admin/listings/skippers/index.tsx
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
# expects: a detail the listing lacks is left out of the list (fact-list.tsx: FactList) -> Read details
# expects: Approve asks for confirmation that says Approve this skipper? (admin-skipper-listing.tsx: AdminSkipperListing, confirmStatus) -> Cancel approve
# expects: cancelling the approval keeps the status (admin-skipper-listing.tsx: confirmStatus) -> Cancel approve
# expects: Reject asks for confirmation that says Reject this skipper? (admin-skipper-listing.tsx: AdminSkipperListing, confirmStatus) -> Cancel reject
# expects: cancelling the rejection keeps the status (admin-skipper-listing.tsx: confirmStatus) -> Cancel reject
# expects: confirming Reject sets the status REJECTED and the page shows it without Reject and Approve (admin-skipper-listing.tsx: confirmStatus; skippers/[id].tsx: changeStatus) -> Reject
# expects: confirming Approve sets the status ACTIVE and the page shows it without Reject and Approve (admin-skipper-listing.tsx: confirmStatus; skippers/[id].tsx: changeStatus) -> Approve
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

step "Cancel reject" "Choose Reject; a confirmation says Reject this skipper?. Choose Cancel; the page still shows the status PENDING and the backend status is PENDING."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Reject' }).click();
  await page.getByRole('dialog').getByRole('heading', { name: 'Reject this skipper?' }).waitFor();
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('main').getByText('PENDING', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Reject' }).waitFor();
}" > /dev/null
status_is PENDING

step "Reject" "Choose Reject and Confirm; the page shows the status REJECTED without Reject and Approve, and the backend status is REJECTED."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Reject' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
  await page.getByRole('main').getByText('REJECTED', { exact: true }).waitFor();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  if (await page.getByRole('button', { name: 'Reject' }).count() + await page.getByRole('button', { name: 'Approve' }).count()) throw new Error('Reject or Approve shows for a rejected listing');
}" > /dev/null
status_is REJECTED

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
