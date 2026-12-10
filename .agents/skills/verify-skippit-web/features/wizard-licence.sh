# Choose licence types and add or remove licences and qualifications on step 3 of the skipper listing wizard.
# touches: src/components/business/profile/crew-listing-licence.tsx src/components/business/profile/qualifications/add-qualification-modal.tsx src/components/business/profile/qualifications/qualification-item.tsx src/components/general/photo/image-drop-field.tsx src/components/layout/modal/modal.tsx src/hooks/listings/use-crew-listing.ts src/pages/listing/crew/[id]/[step].tsx src/components/general/notification.tsx
# covers: /listing/crew/[id]/[step]
# expects: the licence step shows a Motorboat and a Sailboat checkbox and the Add licence and Add qualification buttons (crew-listing-licence.tsx: CrewListingLicence) -> Open licence step
# expects: after an empty step is saved, the licence type and qualification errors show under their fields (crew-listing-licence.tsx: errorOf) -> Show required errors
# expects: checking a licence type adds it to the listing's licence types (crew-listing-licence.tsx: toggleLicenceType) -> Choose licence types, Save step
# expects: unchecking a licence type removes it from the listing's licence types (crew-listing-licence.tsx: toggleLicenceType) -> Choose licence types, Save step
# expects: Add licence (the listing crew licence add licence button of crew-listing-licence.tsx) opens the Add a Licence dialog with the licences and Other (crew-listing-licence.tsx: CrewListingLicence, add-qualification-modal.tsx: AddQualificationModal) -> Validate licence dialog
# expects: Add stays disabled until a choice and a photo are both given (add-qualification-modal.tsx: AddQualificationModal) -> Validate licence dialog
# expects: choosing Other shows a custom title field, and Add stays disabled while the title is blank (add-qualification-modal.tsx: AddQualificationModal) -> Validate licence dialog
# expects: a file that is not a JPEG or PNG is refused with "Choose a JPG or PNG image.", and closing that toast keeps the dialog open with its choices (image-drop-field.tsx: ImageDropField; use-image-dropzone.ts: useImageDropzone; modal.tsx: Modal; notification.tsx: NotificationProvider, keepOpenOnToast) -> Refuse a text file
# expects: Cancel closes the dialog without adding anything and the next dialog starts empty (add-qualification-modal.tsx: AddQualificationModal, crew-listing-licence.tsx: CrewListingLicence) -> Cancel licence dialog
# expects: an Add the backend fails shows "The upload failed. Please try again.", keeps the dialog open with its choices and lists nothing (add-qualification-modal.tsx: AddQualificationModal; use-crew-listing.ts: onAddQualification) -> Add listed licence
# expects: Add uploads the photo with the chosen licence, stores it on the listing and lists it (use-crew-listing.ts: onAddQualification, [step].tsx: onAddQualification) -> Add listed licence
# expects: a listed licence shows the title of its option (crew-listing-licence.tsx: getQualification) -> Add listed licence
# expects: a listed licence shows its photo as a thumbnail (qualification-item.tsx: QualificationItem) -> Add listed licence
# expects: Add closes the dialog (add-qualification-modal.tsx: AddQualificationModal) -> Add listed licence
# expects: a licence already added is no longer offered in the dialog (crew-listing-licence.tsx: CrewListingLicence) -> Hide used licence
# expects: an Other licence is stored with its custom title and listed under it (use-crew-listing.ts: onAddQualification, crew-listing-licence.tsx: getQualification) -> Add custom licence
# expects: Add qualification (the listing crew licence add qualification button of crew-listing-licence.tsx) opens the Add a Qualification dialog with only the qualification options and its own custom title label (crew-listing-licence.tsx: CrewListingLicence, add-qualification-modal.tsx: AddQualificationModal) -> Add qualification
# expects: the remove button of a listed item removes it from the list and from the saved listing (qualification-item.tsx: QualificationItem, crew-listing-licence.tsx: CrewListingLicence) -> Remove qualification, Save step

owner=verify-wizard-licence-owner@example.com
photo=$(png.sh wizard-licence-photo 2f6f9f)

cleanup() { wizard-draft.sh delete verify-wizard-licence || true; }

step "Open licence step" "A business owner with an empty draft opens step 3 of the wizard; both licence types are unchecked, the Add licence and Add qualification buttons show and no item is listed."
cleanup
account.sh create "$owner" business Verify Licence > /dev/null
id=$(api.sh --as "$owner" POST /api/business/listings/skippers | jq -er .id)
signin.sh "$owner" /settings
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$id/licence');
  await page.getByRole('heading', { name: 'Licence', level: 1 }).waitFor();
  await page.getByRole('button', { name: 'Add licence' }).waitFor();
  await page.getByRole('button', { name: 'Add qualification' }).waitFor();
  for (const name of ['Motorboat', 'Sailboat']) {
    const box = page.getByRole('checkbox', { name });
    await box.waitFor();
    if (await box.isChecked()) throw new Error(name + ' is checked on an empty draft');
  }
  if (await page.getByRole('main').getByRole('listitem').count()) throw new Error('an empty draft lists a qualification');
}" > /dev/null

step "Show required errors" "Choose Next, then Back; the licence step shows 'Please select your licence type' and 'At least one qualification is required'."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/company');
  await page.getByRole('heading', { name: 'Company Details', level: 1 }).waitFor();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/licence');
  await page.getByRole('alert').filter({ hasText: 'Please select your licence type' }).waitFor();
  await page.getByRole('alert').filter({ hasText: 'At least one qualification is required' }).waitFor();
}" > /dev/null

step "Choose licence types" "Check Motorboat and Sailboat, then uncheck Motorboat; only Sailboat stays checked and its error goes while the qualification error stays."
pw.sh run-code "async page => {
  const motor = page.getByRole('checkbox', { name: 'Motorboat' });
  const sail = page.getByRole('checkbox', { name: 'Sailboat' });
  await motor.check();
  await sail.check();
  if (!(await motor.isChecked()) || !(await sail.isChecked())) throw new Error('checking a licence type did not keep it checked');
  await motor.uncheck();
  if (await motor.isChecked()) throw new Error('unchecking Motorboat kept it checked');
  if (!(await sail.isChecked())) throw new Error('unchecking Motorboat also unchecked Sailboat');
  await page.getByRole('alert').filter({ hasText: 'Please select your licence type' }).waitFor({ state: 'detached' });
  await page.getByRole('alert').filter({ hasText: 'At least one qualification is required' }).waitFor();
}" > /dev/null

step "Validate licence dialog" "Open Add licence; Add stays disabled with nothing, with only a photo, enables with a licence and a photo, and with Other needs a non-blank custom title."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Add licence' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Add a Licence' }).waitFor();
  const add = dialog.getByRole('button', { name: 'Add', exact: true });
  const select = dialog.getByRole('combobox');
  const options = await select.evaluate(s => [...s.options].map(o => o.value));
  if (!options.includes('3') || !options.includes('other')) throw new Error('the licence dialog does not offer the licences and Other: ' + options);
  if (!(await add.isDisabled())) throw new Error('Add is enabled with nothing chosen');
  await dialog.locator('input[type=file]').setInputFiles('$photo');
  await dialog.getByRole('button', { name: 'Replace' }).waitFor();
  if (!(await add.isDisabled())) throw new Error('Add is enabled with a photo and no licence');
  await select.selectOption('3');
  if (await add.isDisabled()) throw new Error('Add is disabled with a licence and a photo');
  await select.selectOption('other');
  const custom = dialog.getByRole('textbox', { name: 'Custom licence title' });
  await custom.waitFor();
  if (!(await add.isDisabled())) throw new Error('Add is enabled with Other and no title');
  await custom.fill('   ');
  if (!(await add.isDisabled())) throw new Error('Add is enabled with a blank custom title');
  await custom.fill('verify-wizard-licence-draft');
  if (await add.isDisabled()) throw new Error('Add is disabled with Other, a title and a photo');
}" > /dev/null

step "Refuse a text file" "In the open dialog choose a .txt file; a toast asks for a JPG or PNG image. Close the toast; the dialog stays open with the custom title still typed."
printf 'not an image\n' > "$VERIFY_DIR/not-an-image.txt"
pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog');
  await dialog.locator('input[type=file]').setInputFiles('$VERIFY_DIR/not-an-image.txt');
  const toast = page.getByRole('alert').filter({ hasText: 'Choose a JPG or PNG image.' });
  await toast.waitFor();
  await toast.getByRole('button', { name: 'Close' }).click();
  await toast.waitFor({ state: 'detached' });
  await dialog.getByRole('heading', { name: 'Add a Licence' }).waitFor();
  const title = await dialog.getByRole('textbox', { name: 'Custom licence title' }).inputValue();
  if (title !== 'verify-wizard-licence-draft') throw new Error('the dialog lost its custom title: ' + title);
}" > /dev/null

step "Cancel licence dialog" "Choose Cancel; the dialog closes, nothing is listed or stored, and Add licence opens a dialog with no choice, no photo and Add disabled."
pw.sh run-code "async page => {
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Add licence' }).waitFor();
  if (await page.getByRole('main').getByRole('listitem').count()) throw new Error('Cancel listed a qualification');
  await page.getByRole('button', { name: 'Add licence' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Add a Licence' }).waitFor();
  if ((await dialog.getByRole('combobox').inputValue()) !== '') throw new Error('the reopened dialog kept a choice');
  if (await dialog.getByRole('button', { name: 'Replace' }).count()) throw new Error('the reopened dialog kept a photo');
  if (!(await dialog.getByRole('button', { name: 'Add', exact: true }).isDisabled())) throw new Error('Add is enabled in the reopened dialog');
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await dialog.waitFor({ state: 'detached' });
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '(.values.qualifications // []) | length == 0' > /dev/null

step "Add listed licence" "Choose a licence and a photo and choose Add while the upload fails; an error toast shows, the dialog stays open and nothing is listed. Choose Add again; the dialog closes and the licence is listed with its title and thumbnail and stored on the listing."
pw.sh run-code "async page => {
  await page.route('**/skippers/$id/qualifications', route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }));
  try {
    await page.getByRole('button', { name: 'Add licence' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('combobox').selectOption('3');
    await dialog.locator('input[type=file]').setInputFiles('$photo');
    await dialog.getByRole('button', { name: 'Add', exact: true }).click();
    await page.getByRole('alert').filter({ hasText: 'The upload failed. Please try again.' }).waitFor();
    await dialog.getByRole('heading', { name: 'Add a Licence' }).waitFor();
    if (await page.getByRole('main').getByRole('listitem').filter({ hasText: 'Offshore certificate' }).count()) throw new Error('a failed upload is listed');
  } finally {
    await page.unroute('**/skippers/$id/qualifications');
  }
  if ((await page.getByRole('dialog').getByRole('combobox').inputValue()) !== '3') throw new Error('the dialog lost its licence choice');
  await page.getByRole('dialog').getByRole('button', { name: 'Add', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  const item = page.getByRole('main').getByRole('listitem').filter({ hasText: 'Offshore certificate' });
  await item.waitFor();
  await item.locator('img').waitFor();
  await page.getByRole('button', { name: /^Remove .*Offshore certificate/ }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '[.values.qualifications[] | select(.qualification.id == 3 and .photo.thumbnail != null)] | length == 1' > /dev/null

step "Hide used licence" "Open Add licence again; the licence already added is not offered, the other licences and Other still are."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Add licence' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Add a Licence' }).waitFor();
  const options = await dialog.getByRole('combobox').evaluate(s => [...s.options].map(o => o.value));
  if (options.includes('3')) throw new Error('the used licence is still offered: ' + options);
  if (!options.includes('1') || !options.includes('4') || !options.includes('other')) throw new Error('the other licences are not offered: ' + options);
}" > /dev/null

step "Add custom licence" "Choose Other, type a custom title, add a photo and choose Add; the licence is listed under the custom title and stored with it."
pw.sh run-code "async page => {
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox').selectOption('other');
  await dialog.getByRole('textbox', { name: 'Custom licence title' }).fill('verify-wizard-licence-custom');
  await dialog.locator('input[type=file]').setInputFiles('$photo');
  await dialog.getByRole('button', { name: 'Add', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByRole('main').getByRole('listitem').filter({ hasText: 'verify-wizard-licence-custom' }).waitFor();
  await page.getByRole('button', { name: 'Remove verify-wizard-licence-custom' }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '[.values.qualifications[] | select(.other == "verify-wizard-licence-custom")] | length == 1' > /dev/null

step "Add qualification" "Open Add qualification; the dialog offers only qualification options and its own custom title label; add one with a photo and it is listed under its title."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Add qualification' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Add a Qualification' }).waitFor();
  const options = await dialog.getByRole('combobox').evaluate(s => [...s.options].map(o => ({ value: o.value, label: o.text })));
  if (options.some(o => o.value === '1' || o.value === '4')) throw new Error('the qualification dialog offers licences: ' + JSON.stringify(options));
  const generic = options.find(o => o.value !== '' && o.value !== 'other');
  if (!generic) throw new Error('the qualification dialog offers no qualification: ' + JSON.stringify(options));
  await dialog.getByRole('combobox').selectOption('other');
  await dialog.getByRole('textbox', { name: 'Custom qualification title' }).waitFor();
  await dialog.getByRole('combobox').selectOption(generic.value);
  await dialog.locator('input[type=file]').setInputFiles('$photo');
  await dialog.getByRole('button', { name: 'Add', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByRole('main').getByRole('listitem').filter({ hasText: generic.label }).waitFor();
  await page.getByRole('main').getByRole('listitem').filter({ hasText: 'Offshore certificate' }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '[.values.qualifications[] | select(.qualification != null and .qualification.type != "LICENCE")] | length == 1' > /dev/null

step "Remove qualification" "Choose the remove button of the custom licence; it leaves the list, the other two items stay."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Remove verify-wizard-licence-custom' }).click();
  await page.getByRole('main').getByRole('listitem').filter({ hasText: 'verify-wizard-licence-custom' }).waitFor({ state: 'detached' });
  await page.getByRole('main').getByRole('listitem').filter({ hasText: 'Offshore certificate' }).waitFor();
  if ((await page.getByRole('main').getByRole('listitem').count()) !== 2) throw new Error('removing one item did not leave two');
}" > /dev/null

step "Save step" "Choose Next; step 4 opens, and the listing keeps only Sailboat and the two remaining items, which the licence step shows again after a reload."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/company');
  await page.getByRole('heading', { name: 'Company Details', level: 1 }).waitFor();
  await page.goto('$WEB/listing/crew/$id/licence');
  await page.getByRole('main').getByRole('listitem').filter({ hasText: 'Offshore certificate' }).waitFor();
  if ((await page.getByRole('main').getByRole('listitem').count()) !== 2) throw new Error('the reloaded step does not list two items');
  if (await page.getByRole('checkbox', { name: 'Motorboat' }).isChecked()) throw new Error('Motorboat is checked after the reload');
  if (!(await page.getByRole('checkbox', { name: 'Sailboat' }).isChecked())) throw new Error('Sailboat is not checked after the reload');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/licence-saved.png" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | tee "$EVIDENCE/listing.json" | jq -e '.values.licenceTypes == ["SAILBOAT"] and (.values.qualifications | length) == 2 and ([.values.qualifications[].other] | all(. == null))' > /dev/null
