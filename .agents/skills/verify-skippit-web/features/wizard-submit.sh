# Submit a finished skipper listing for review from the last wizard step, uploading both sides of the identity card.
# touches: src/components/business/profile/crew-listing-company-details.tsx src/components/business/profile/crew-listing-identity-card-modal.tsx src/hooks/listings/use-crew-listing.ts src/hooks/listings/use-listing.ts src/pages/listing/crew/[id]/[step].tsx src/utils/helpers/listing/crew-helpers.ts
# covers: /listing/crew/[id]/[step]
# expects: Submit for Review saves the listing at the last step and opens the identity card dialog (use-listing.ts: onSubmit, [step].tsx: onSubmit, submit, use-crew-listing.ts: submit) -> Submit opens dialog
# expects: Submit with no image shows both required messages and uploads nothing (use-crew-listing.ts: onUploadIdentityCard, crew-listing-identity-card-modal.tsx: CrewListingIdentityCardModal) -> Identity card required
# expects: choosing an image clears the message of its side only (use-crew-listing.ts: updateIdentityCardErrors, crew-listing-identity-card-modal.tsx: CrewListingIdentityCardModal) -> Choosing a side clears its message
# expects: Submit with only one side shows the other side's message and uploads nothing (use-crew-listing.ts: onUploadIdentityCard) -> Choosing a side clears its message
# expects: Cancel closes the dialog and forgets the chosen images (use-crew-listing.ts: closeIdentityCardModal, crew-listing-identity-card-modal.tsx: close) -> Cancel forgets images
# expects: an identity card upload the backend fails with another status than 406 shows "The upload failed. Please try again." and keeps the dialog open (use-crew-listing.ts: onUploadIdentityCard) -> Upload both sides
# expects: both sides are stored as the listing's identity card images (use-crew-listing.ts: onUploadIdentityCard) -> Upload both sides
# expects: the uploaded listing is submitted for review (use-crew-listing.ts: onUploadIdentityCard) -> Upload both sides
# expects: after the upload the owner moves on to the availability page (use-crew-listing.ts: onUploadIdentityCard) -> Upload both sides
# expects: a listing the backend no longer accepts for editing opens no dialog on Submit and shows "Your listing could not be saved. Please try again." (use-crew-listing.ts: submit; use-listing.ts: onSubmit) -> Resubmit is refused
# expects: a refused upload (406) keeps the dialog open, uploads nothing and marks the failing steps (use-crew-listing.ts: onUploadIdentityCard) -> Upload refused
# expects: when saving returns validation errors Submit opens no dialog and marks the failing steps (use-crew-listing.ts: submit) -> Save refused
# expects: a listing switched to another approved company is submitted for review with that company (crew-helpers.ts: getValidate, crew-listing-company-details.tsx: onCompanySelect) -> Submit with another approved company

owner=verify-wizard-submit-owner@example.com
refused=verify-wizard-submit-refused-owner@example.com
switched=verify-wizard-submit-company-owner@example.com
front=$(png.sh wizard-id-front d9d9d9)
back=$(png.sh wizard-id-back a0a0a0)

cleanup() {
  wizard-draft.sh delete verify-wizard-submit || true
  wizard-draft.sh delete verify-wizard-submit-refused || true
  wizard-draft.sh delete verify-wizard-submit-company || true
}

step "Submit opens dialog" "A business owner with a complete draft opens the last step and chooses Submit for Review; the Upload Identity Card image dialog opens and the listing is saved at STEP_4."
cleanup
id=$(wizard-draft.sh create verify-wizard-submit | jq -er .listingId)
signin.sh "$owner" /settings
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$id/company');
  await page.getByRole('button', { name: 'Submit for Review' }).waitFor();
  if (await page.getByRole('button', { name: 'Next', exact: true }).count()) throw new Error('the last step offers Next');
  await page.getByRole('button', { name: 'Submit for Review' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Upload Identity Card image' }).waitFor();
  await dialog.getByText('We need both sides of your identity card to confirm who you are.').waitFor();
  await dialog.getByText('Front of your identity card').waitFor();
  await dialog.getByText('Back of your identity card').waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '.values.step == "STEP_4" and .values.status == "DRAFT"' > /dev/null
test "$(db.sh "select count(*) from skp_file where product_fk = $id and upload_type = 'IDENTITY_CARD'")" = 0

step "Identity card required" "Choose Submit in the dialog with no image; 'Front image of identity card is required' and 'Back image of identity card is required' show and nothing is uploaded."
pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Submit', exact: true }).click();
  await dialog.getByText('Front image of identity card is required').waitFor();
  await dialog.getByText('Back image of identity card is required').waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/identity-required.png" > /dev/null
test "$(db.sh "select count(*) from skp_file where product_fk = $id and upload_type = 'IDENTITY_CARD'")" = 0

step "Choosing a side clears its message" "Choose a front image; its message goes and the back one stays; choose Submit; only the back message shows and nothing is uploaded."
pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog');
  await dialog.locator('input[type=file]').nth(0).setInputFiles('$front');
  await dialog.getByText('Front image of identity card is required').waitFor({ state: 'detached' });
  await dialog.getByText('Back image of identity card is required').waitFor();
  await dialog.getByRole('button', { name: 'Submit', exact: true }).click();
  await dialog.getByText('Back image of identity card is required').waitFor();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await dialog.getByText('Front image of identity card is required').count()) throw new Error('the front message came back with a front image chosen');
}" > /dev/null
test "$(db.sh "select count(*) from skp_file where product_fk = $id and upload_type = 'IDENTITY_CARD'")" = 0

step "Cancel forgets images" "Choose Cancel; the dialog closes. Choose Submit for Review again and Submit with no new image; the front message shows again, so the old image is gone."
pw.sh run-code "async page => {
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Submit for Review' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Upload Identity Card image' }).waitFor();
  if (await dialog.getByRole('button', { name: 'Replace' }).count()) throw new Error('the reopened dialog kept an image preview');
  await dialog.getByRole('button', { name: 'Submit', exact: true }).click();
  await dialog.getByText('Front image of identity card is required').waitFor();
}" > /dev/null

step "Upload both sides" "Choose a front and a back image and choose Submit while the upload fails; an error toast shows and the dialog stays. Choose Submit again; the owner lands on the availability page, both images are stored and the listing is PENDING."
pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog');
  await dialog.locator('input[type=file]').nth(0).setInputFiles('$front');
  await dialog.locator('input[type=file]').nth(1).setInputFiles('$back');
  await page.route('**/api/business/listings/skippers/$id', route => route.request().method() === 'POST' ? (route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }))(route) : route.continue());
  try {
    await dialog.getByRole('button', { name: 'Submit', exact: true }).click();
    await page.getByRole('alert').filter({ hasText: 'The upload failed. Please try again.' }).waitFor();
    await dialog.getByRole('button', { name: 'Submit', exact: true }).waitFor();
  } finally {
    await page.unroute('**/api/business/listings/skippers/$id');
  }
  await dialog.getByRole('button', { name: 'Submit', exact: true }).click();
  await page.waitForURL('**/business/listings/skippers/$id/availability', { timeout: 30000 });
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/availability.png" > /dev/null
db.sh "select original_filename from skp_file where product_fk = $id and upload_type = 'IDENTITY_CARD' order by original_filename" | tee "$EVIDENCE/identity-files.txt" | grep -qx 'wizard-id-back.png'
grep -qx 'wizard-id-front.png' "$EVIDENCE/identity-files.txt"
test "$(api.sh --as "$owner" GET /api/business/listings/skippers/$id/status)" = '"PENDING"'

step "Resubmit is refused" "Open the last step of the submitted listing again and choose Submit for Review; the save is refused, an error toast says the listing could not be saved, no dialog opens and the page stays."
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$id/company');
  await page.getByRole('button', { name: 'Submit for Review' }).waitFor();
  const saved = page.waitForResponse(response => response.request().method() === 'PUT' && response.url().includes('/skippers/$id'));
  await page.getByRole('button', { name: 'Submit for Review' }).click();
  const response = await saved;
  if (response.status() < 400) throw new Error('saving a submitted listing answered ' + response.status());
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await page.getByRole('alert').filter({ hasText: 'Your listing could not be saved. Please try again.' }).waitFor();
  if (await page.getByRole('dialog').count()) throw new Error('a refused save opened the identity card dialog');
  await page.getByRole('button', { name: 'Submit for Review' }).waitFor();
}" > /dev/null

step "Upload refused" "Open the dialog of another complete draft, delete its profile photo through the API, choose both images and Submit; the dialog stays, nothing is uploaded and Profile is marked as having errors."
refused_id=$(wizard-draft.sh create verify-wizard-submit-refused | jq -er .listingId)
VERIFY_SESSION=$VERIFY_FEATURE-refused signin.sh "$refused" /settings
VERIFY_SESSION=$VERIFY_FEATURE-refused pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$refused_id/company');
  await page.getByRole('button', { name: 'Submit for Review' }).click();
  await page.getByRole('dialog').getByRole('heading', { name: 'Upload Identity Card image' }).waitFor();
}" > /dev/null
photo_id=$(api.sh --as "$refused" GET /api/business/listings/skippers/$refused_id | jq -er '.values.userPhoto.id')
api.sh --as "$refused" DELETE /api/media/$photo_id > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-refused pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog');
  await dialog.locator('input[type=file]').nth(0).setInputFiles('$front');
  await dialog.locator('input[type=file]').nth(1).setInputFiles('$back');
  const uploaded = page.waitForResponse(response => response.request().method() === 'POST' && response.url().includes('/skippers/$refused_id'));
  await dialog.getByRole('button', { name: 'Submit', exact: true }).click();
  const response = await uploaded;
  if (response.status() !== 406) throw new Error('the upload answered ' + response.status() + ', not 406');
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await dialog.getByRole('heading', { name: 'Upload Identity Card image' }).waitFor();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByRole('navigation', { name: 'Listing steps' }).getByRole('button', { name: /Profile.*This step has errors/ }).waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-refused pw.sh screenshot --filename="$EVIDENCE/upload-refused.png" > /dev/null
test "$(db.sh "select count(*) from skp_file where product_fk = $refused_id and upload_type = 'IDENTITY_CARD'")" = 0
test "$(api.sh --as "$refused" GET /api/business/listings/skippers/$refused_id/status)" = '"DRAFT"'

step "Save refused" "On the same listing, whose profile photo is gone, choose Submit for Review again; the save answers validation errors, no dialog opens and Profile stays marked."
VERIFY_SESSION=$VERIFY_FEATURE-refused pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Submit for Review' }).waitFor();
  const saved = page.waitForResponse(response => response.request().method() === 'PUT' && response.url().includes('/skippers/$refused_id'));
  await page.getByRole('button', { name: 'Submit for Review' }).click();
  const response = await saved;
  if (response.status() >= 400) throw new Error('the save answered ' + response.status() + ' instead of validation errors');
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await page.getByRole('dialog').count()) throw new Error('a save with validation errors opened the identity card dialog');
  await page.getByRole('navigation', { name: 'Listing steps' }).getByRole('button', { name: /Profile.*This step has errors/ }).waitFor();
}" > /dev/null

step "Submit with another approved company" "Open the last step of a complete draft whose owner has two approved companies, choose one and then the other, and choose Submit for Review; the identity card dialog opens. Upload both sides; the listing is PENDING with the second company."
switched_id=$(wizard-draft.sh create verify-wizard-submit-company | jq -er .listingId)
create_approved_company() {
  api.sh --as "$switched" POST /api/companies "$(jq -nc --arg n "$1" '{
    registeredName: $n, brandName: $n, country: {id: 1}, city: "Athens", zip: "10431", address: "1 Harbour Street",
    phone: {dialCode: "30", rawValue: "6912345678", value: "306912345678"}, email: "verify-wizard-submit-company@example.com",
    vatCode: "EL", vatNumber: "123456789", directorName: "Ann Director"
  }')" | jq -er 'select(.status == "ACTIVE") | .id'
}
first_company=$(create_approved_company "First Approved Ltd")
second_company=$(create_approved_company "Second Approved Ltd")
VERIFY_SESSION=$VERIFY_FEATURE-company signin.sh "$switched" /settings
VERIFY_SESSION=$VERIFY_FEATURE-company pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$switched_id/company');
  const select = page.getByRole('combobox', { name: 'Company', exact: true });
  for (const [company, name] of [['$first_company', 'First Approved Ltd'], ['$second_company', 'Second Approved Ltd']]) {
    await select.selectOption(company);
    await page.locator('dd').filter({ hasText: name }).first().waitFor();
  }
  await page.getByRole('button', { name: 'Submit for Review' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Upload Identity Card image' }).waitFor({ timeout: 10000 });
  await page.screenshot({ path: '$EVIDENCE/submit-approved-company.png' });
  await dialog.locator('input[type=file]').nth(0).setInputFiles('$front');
  await dialog.locator('input[type=file]').nth(1).setInputFiles('$back');
  await dialog.getByRole('button', { name: 'Submit', exact: true }).click();
  await page.waitForURL('**/business/listings/skippers/$switched_id/availability');
}" > /dev/null
api.sh --as "$switched" GET /api/business/listings/skippers/$switched_id | tee "$EVIDENCE/submitted-approved-company.json" | jq -e --argjson c "$second_company" '.values.status == "PENDING" and .values.company.id == $c and .values.company.registeredName == "Second Approved Ltd"' > /dev/null
