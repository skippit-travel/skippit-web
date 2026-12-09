# Review skipper listings as an admin: change a listing's status from the table, read its details, approve or reject it, and open its photos.
# touches: src/components/cms/listings/admin-listing-item.tsx src/components/cms/listings/admin-skipper-listing.tsx src/components/cms/listings/qualification-item.tsx src/components/cms/listings/skippers-table.tsx src/pages/admin/listings/skippers/[id].tsx src/pages/admin/listings/skippers/index.tsx
# covers: /admin/listings/skippers, /admin/listings/skippers/[id]
# expects: the table lists a listing with its id link, name, email, types and status (skippers/index.tsx: AdminListingsSkippersPage, skippers-table.tsx: SkippersTable) -> List skipper
# expects: each row offers the status buttons Active, Draft and Pending except its current one (skippers-table.tsx: SkippersTable) -> List skipper
# expects: a status button sets that status on the listing and the table shows it (skippers/index.tsx: onStatus) -> Set status from table
# expects: a row whose status is none of the three offers all three buttons (skippers-table.tsx: SkippersTable) -> Approve
# expects: the id link opens the listing's review page showing its status and Reject and Approve while it is pending (skippers/[id].tsx: AdminListingsSkipperPage; admin-skipper-listing.tsx: AdminSkipperListing) -> Open detail
# expects: the review page shows the personal details (admin-skipper-listing.tsx: AdminSkipperListing, admin-listing-item.tsx: AdminListingItem) -> Read details
# expects: the review page shows the profile bio (admin-skipper-listing.tsx: AdminSkipperListing) -> Read details
# expects: the review page shows the licence types and the qualifications (admin-skipper-listing.tsx: AdminSkipperListing, qualification-item.tsx: QualificationItem) -> Read details
# expects: the review page shows the company details (admin-skipper-listing.tsx: AdminSkipperListing) -> Read details
# expects: a detail the listing lacks shows its label with an empty value (admin-listing-item.tsx: AdminListingItem) -> Read details
# expects: Approve asks for confirmation that says it will accept the skipper (admin-skipper-listing.tsx: handleApprove) -> Cancel approve
# expects: cancelling the approval keeps the status (admin-skipper-listing.tsx: handleApprove) -> Cancel approve
# expects: Reject asks for confirmation that says it will reject the skipper (admin-skipper-listing.tsx: handleReject) -> Cancel reject
# expects: cancelling the rejection keeps the status (admin-skipper-listing.tsx: handleReject) -> Cancel reject
# expects: confirming Reject sets the status REJECTED and the page shows it without Reject and Approve (admin-skipper-listing.tsx: handleReject; skippers/[id].tsx: changeStatus) -> Reject
# expects: confirming Approve sets the status ACTIVE and the page shows it without Reject and Approve (admin-skipper-listing.tsx: handleApprove; skippers/[id].tsx: changeStatus) -> Approve
# expects: the profile photo opens in a lightbox that closes (admin-skipper-listing.tsx: AdminSkipperListing) -> Open photos
# expects: the AdminSkipperListing gallery button opens a gallery photo in a lightbox that closes (admin-skipper-listing.tsx: AdminSkipperListing) -> Open photos
# expects: the identification card photos open in a lightbox that moves to the next and previous photo (admin-skipper-listing.tsx: AdminSkipperListing) -> Open photos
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

step "List skipper" "Open the skippers table and search for the listing's owner; its row shows the id link, name, email, SKIPPER, ACTIVE and only the DRAFT and PENDING buttons."
signin.sh "$admin" /admin/listings/skippers
pw.sh run-code "async page => {
  await page.getByRole('searchbox').fill('$owner');
  const row = page.locator('[data-id=\"$id\"]');
  await row.waitFor();
  await row.getByRole('link', { name: '$id', exact: true }).waitFor();
  await row.getByRole('gridcell', { name: '$first ${last:0:1}.', exact: true }).waitFor();
  await row.getByRole('gridcell', { name: '$owner', exact: true }).waitFor();
  await row.getByRole('gridcell', { name: 'SKIPPER', exact: true }).waitFor();
  await row.getByRole('gridcell', { name: 'ACTIVE', exact: true }).waitFor();
  await row.getByRole('button', { name: 'DRAFT' }).waitFor();
  await row.getByRole('button', { name: 'PENDING' }).waitFor();
  if (await row.getByRole('button', { name: 'ACTIVE' }).count()) throw new Error('the row offers its own status');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/skippers-table.png" > /dev/null

step "Set status from table" "Choose DRAFT on the row, then PENDING; each time the row shows the new status and offers the other two buttons, and the backend stores it."
pw.sh run-code "async page => {
  const row = page.locator('[data-id=\"$id\"]');
  await row.getByRole('button', { name: 'DRAFT' }).click();
  await row.getByRole('gridcell', { name: 'DRAFT', exact: true }).waitFor();
  await row.getByRole('button', { name: 'ACTIVE' }).waitFor();
  await row.getByRole('button', { name: 'PENDING' }).waitFor();
  if (await row.getByRole('button', { name: 'DRAFT' }).count()) throw new Error('the row offers its own status');
}" > /dev/null
status_is DRAFT
pw.sh run-code "async page => {
  const row = page.locator('[data-id=\"$id\"]');
  await row.getByRole('button', { name: 'PENDING' }).click();
  await row.getByRole('gridcell', { name: 'PENDING', exact: true }).waitFor();
  await row.getByRole('button', { name: 'ACTIVE' }).waitFor();
  await row.getByRole('button', { name: 'DRAFT' }).waitFor();
}" > /dev/null
status_is PENDING

step "Open detail" "Choose the id link; the review page opens for the listing and shows Review Skipper (PENDING) with Reject and Approve."
pw.sh run-code "async page => {
  await page.locator('[data-id=\"$id\"]').getByRole('link', { name: '$id', exact: true }).click();
  await page.waitForURL('**/admin/listings/skippers/$id');
  await page.getByRole('heading', { name: 'Review Skipper (PENDING)' }).waitFor();
  await page.getByRole('button', { name: 'Reject' }).waitFor();
  await page.getByRole('button', { name: 'Approve' }).waitFor();
}" > /dev/null

step "Read details" "Read the four steps of the review page; each value matches the listing the backend holds, and the details the listing lacks show empty."
pw.sh run-code "async page => {
  const value = label => page.getByText(label, { exact: true }).locator('xpath=following-sibling::span[1]');
  const expected = {
    'First name:': '$first',
    'Last name:': '$last',
    'Date of birth:': '1985-05-20',
    'Mobile:': '306912345678',
    'Languages:': 'Greek, English',
    'Bio:': $(jq -Rn --arg v "$bio" '$v'),
    'Licence types:': 'Sailboat, Motorboat',
    'Registered name:': '$first Sailing Ltd',
    'Brand name:': '$first Sailing',
    'Country:': 'Greece',
    'City:': 'Athens',
    'ZIP Code:': '10431',
    'Main address:': '1 Harbour Street',
    'Phone:': '306912345678',
    'Email:': '$first-company@example.com',
    'VAT Code:': 'EL',
    'VAT Number:': '123456789',
    'Director name:': '$first $last',
  };
  for (const [label, text] of Object.entries(expected)) {
    const unordered = label === 'Languages:' || label === 'Licence types:';
    const normalize = shown => unordered ? shown.split(', ').sort().join(', ') : shown;
    const actual = (await value(label).innerText()).trim();
    if (normalize(actual) !== normalize(text)) throw new Error(label + ' shows ' + actual + ' instead of ' + text);
  }
  const qualification = await value('Qualifications:').innerText();
  if (!qualification.includes('International Certificate of Competence')) throw new Error('qualification shows ' + qualification);
  for (const label of ['State:', 'Secondary address:', 'Website:']) {
    const actual = (await value(label).innerText()).trim();
    if (actual !== '') throw new Error(label + ' shows ' + actual + ' for a detail the listing lacks');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/skipper-detail.png" > /dev/null
jq -e '.company.state == null and .company.website == null and .company.address2 == null' "$EVIDENCE/listing-before.json" > /dev/null

step "Cancel approve" "Choose Approve; a confirmation says You are about to ACCEPT this skipper. Choose Cancel; the page still shows (PENDING) and the backend status is PENDING."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Approve' }).click();
  await page.getByRole('heading', { name: 'You are about to ACCEPT this skipper. Are you sure?' }).waitFor();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('heading', { name: 'Review Skipper (PENDING)' }).waitFor();
  await page.getByRole('button', { name: 'Approve' }).waitFor();
}" > /dev/null
status_is PENDING

step "Cancel reject" "Choose Reject; a confirmation says You are about to REJECT this skipper. Choose Cancel; the page still shows (PENDING) and the backend status is PENDING."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Reject' }).click();
  await page.getByRole('heading', { name: 'You are about to REJECT this skipper. Are you sure?' }).waitFor();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('heading', { name: 'Review Skipper (PENDING)' }).waitFor();
  await page.getByRole('button', { name: 'Reject' }).waitFor();
}" > /dev/null
status_is PENDING

step "Reject" "Choose Reject and Confirm; the page shows (REJECTED) without Reject and Approve, and the backend status is REJECTED."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Reject' }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('heading', { name: 'Review Skipper (REJECTED)' }).waitFor();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  if (await page.getByRole('button', { name: 'Reject' }).count() + await page.getByRole('button', { name: 'Approve' }).count()) throw new Error('Reject or Approve shows for a rejected listing');
}" > /dev/null
status_is REJECTED

step "Approve" "From the table set the rejected row to PENDING (it offers all three buttons), open it and choose Approve and Confirm; the page shows (ACTIVE) without Reject and Approve, and the backend status is ACTIVE."
pw.sh run-code "async page => {
  await page.goto('$list_url');
  await page.getByRole('searchbox').fill('$owner');
  const row = page.locator('[data-id=\"$id\"]');
  await row.getByRole('gridcell', { name: 'REJECTED', exact: true }).waitFor();
  for (const status of ['ACTIVE', 'DRAFT', 'PENDING']) await row.getByRole('button', { name: status }).waitFor();
  await row.getByRole('button', { name: 'PENDING' }).click();
  await row.getByRole('gridcell', { name: 'PENDING', exact: true }).waitFor();
  await row.getByRole('link', { name: '$id', exact: true }).click();
  await page.waitForURL('**/admin/listings/skippers/$id');
  await page.getByRole('heading', { name: 'Review Skipper (PENDING)' }).waitFor();
  await page.getByRole('button', { name: 'Approve' }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('heading', { name: 'Review Skipper (ACTIVE)' }).waitFor();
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
  const section = title => page.getByRole('heading', { name: title, exact: true });

  await section('Profile Photo').locator('xpath=following-sibling::button[1]').click();
  await lightbox.waitFor();
  await close();

  await section('Gallery').locator('xpath=following-sibling::div[1]').getByRole('button').first().click();
  await lightbox.waitFor();
  await close();

  const idButtons = section('Identification Card').locator('xpath=following-sibling::div[1]').getByRole('button');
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

  await page.getByText('Qualifications:', { exact: true }).locator('xpath=following-sibling::span[1]').getByRole('button').first().click();
  await lightbox.waitFor();
  await close();
}" > /dev/null

step "Open unknown listing" "Open the review page of a listing id that does not exist; the backend answers 404 and the page shows no review."
pw.sh run-code "async page => {
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url().includes('/api/admin/listings/skippers/999999999')),
    page.goto('$list_url/999999999'),
  ]);
  if (response.status() !== 404) throw new Error('the backend answered ' + response.status());
  await page.getByRole('link', { name: 'Skippers' }).waitFor();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await page.getByRole('heading', { name: /Review Skipper/ }).count()) throw new Error('a review shows for an unknown listing');
}" > /dev/null
