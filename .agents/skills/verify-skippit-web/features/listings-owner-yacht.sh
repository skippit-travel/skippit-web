# List your own yacht as an owner: a signed-in user starts a draft with List your yacht, fill its details, photos, departures, rates, trip length and blocked dates, and submit it with a proof of ownership.
# touches: src/pages/business/listings/index.tsx src/pages/business/listings/yachts/[id].tsx src/components/business/yachts/yacht-listing-teaser.tsx src/components/business/yachts/yacht-overview.tsx src/components/business/yachts/yacht-details-form.tsx src/components/business/yachts/yacht-photos.tsx src/components/business/yachts/yacht-departures.tsx src/components/business/yachts/yacht-calendar.tsx
# touches: src/components/business/yachts/owner-review-panel.tsx src/components/business/yachts/file-button.tsx src/hooks/listings/use-api-action.ts src/utils/helpers/download-file.ts src/actions/paths.ts src/utils/vars/routes.ts src/i18n/lang/i18n.en.ts src/components/layout/header/header.tsx src/hooks/listings/use-create-draft-yacht.ts src/components/layout/footer/footer.tsx src/pages/business/listings/yachts/[id]/preview.tsx
# covers: /business/listings, /business/listings/yachts/[id], /business/listings/yachts/[id]/preview
# expects: a signed-in user without a business listing finds List your yacht in the footer (footer.tsx: Footer) and chooses it in the header, which gives them the business role and opens the editor of a new draft showing the status Draft and what the listing still misses (header.tsx: Header, useCreateDraftYacht; use-create-draft-yacht.ts: useCreateDraftYacht; [id].tsx: BusinessYachtPage; yacht-overview.tsx: YachtOverview) -> Add a yacht
# expects: Add a yacht on Listings creates another draft and opens its editor (index.tsx: useCreateDraftYacht) -> Delete a draft
# expects: the owner's yachts are listed on Listings with their status and an Edit link (index.tsx: ListingsPage; yacht-listing-teaser.tsx: YachtListingTeaser) -> Add a yacht
# expects: Save stores the name, category, guests, cabins and descriptions and confirms with Saved (yacht-details-form.tsx: YachtDetailsForm, submit; use-api-action.ts: useApiAction) -> Save details
# expects: photos upload one at a time without wiping unsaved details, Move earlier (the yachts photos earlier button of yacht-photos.tsx) and Move later (the yachts photos later button of yacht-photos.tsx) reorder them, a photo can be deleted, and the backend keeps that order (yacht-photos.tsx: YachtPhotos, move; [id].tsx: uploadPhoto, deletePhoto) -> Add photos
# expects: a departure from a chosen marina with check-in days and minimum nights is added to the list and stored (yacht-departures.tsx: YachtDepartures, DepartureField, toDto) -> Add a departure
# expects: a rate for a date range, the trip length and a blocked week are stored and listed, a refused block keeps the chosen dates, and a blocked week can be unblocked (yacht-calendar.tsx: YachtCalendar) -> Set rates and block dates
# expects: Preview listing opens the unpublished listing as guests will see it, with a preview note, and a yacht that is not theirs shows Not Found (yacht-overview.tsx: YachtOverview; preview.tsx: YachtPreviewPage) -> Preview
# expects: submitting without a proof shows the backend's reason, and with a proof and note the listing waits for review with its fields read-only (owner-review-panel.tsx: OwnerReviewPanel, upload, refresh; [id].tsx: BusinessYachtPage) -> Submit with proof
# expects: the owner downloads their own proof (owner-review-panel.tsx: OwnerReviewPanel; download-file.ts: downloadFile) -> Submit with proof
# expects: Withdraw takes the listing back to a draft the owner can edit, and a submitted note does not linger in the field (owner-review-panel.tsx: OwnerReviewPanel) -> Withdraw
# expects: a draft can be deleted after a confirmation, which returns to Listings (yacht-overview.tsx: YachtOverview; [id].tsx: remove) -> Delete a draft

owner=verify-listings-owner-yacht-$EPOCHSECONDS@example.com
fixtures=$VERIFY_SKILL/.cache/fixtures
mkdir -p "$fixtures"
printf '%%PDF-1.4\nregistration of a verify yacht\n%%%%EOF\n' > "$fixtures/yacht-registration.pdf"
first_photo=$(png.sh owner-yacht-first 2f6f9f)
second_photo=$(png.sh owner-yacht-second 9f6f2f)
yacht() { api.sh --as "$owner" GET "/api/business/listings/yachts/$yid"; }
pick_day() { echo "await form.locator('button[name=$1]').click();
  await page.getByRole('combobox', { name: 'Choose the Year' }).selectOption('2027');
  await page.getByRole('combobox', { name: 'Choose the Month' }).selectOption({ label: 'June' });
  await page.getByRole('button', { name: /June $2, 2027/ }).click();"; }

cleanup() {
  for id in $(db.sh "select p.id from skp_product p join skp_user u on u.id = p.user_fk where u.email = '$owner'" 2> /dev/null); do
    db.sh "update skp_product set status = 'DELETED' where id = $id; update skp_yacht set is_current = false where id = $id" > /dev/null || true
  done
}

account.sh create "$owner" user Verify Owner > /dev/null

step "Add a yacht" "Signed in as a user with no business listing, see List your yacht in the footer and choose it in the header; the editor of a new draft opens with the status Draft and a list of what is missing, and Listings shows the draft with an Edit link."
signin.sh "$owner" /
pw.sh run-code "async page => {
  await page.locator('footer').getByRole('button', { name: 'List your yacht' }).waitFor();
  await page.locator('header').getByRole('button', { name: 'List your yacht' }).click();
  await page.waitForURL(/\/business\/listings\/yachts\/[0-9]+$/);
  await page.getByText('Draft', { exact: true }).first().waitFor();
  await page.getByText(/^Still missing: name, category, guests, description, photos, departures, rates$/).waitFor();
}" > /dev/null
yid=$(api.sh --as "$owner" GET /api/business/listings/yachts | jq -er '.[0].id')
yacht | jq -e '.status == "DRAFT" and .review.state == "DRAFT"' > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/business/listings');
  await page.getByRole('heading', { name: 'Unnamed yacht' }).waitFor();
  await page.getByRole('link', { name: 'Edit' }).first().click();
  await page.waitForURL(/\/business\/listings\/yachts\/$yid$/);
}" > /dev/null

step "Save details" "Fill the name, category Sailing yacht, builder, model, 6 guests, 3 cabins, a draught of 1.85 m and the English and Greek descriptions and choose Save; Saved is shown and the backend stores every value."
pw.sh run-code "async page => {
  const form = page.getByRole('form', { name: 'Details' });
  await form.getByRole('textbox', { name: 'Name' }).fill('Verify Meltemi');
  await form.locator('select[name=category]').selectOption({ label: 'Sailing yacht' });
  await form.getByRole('textbox', { name: 'Builder' }).fill('Verify Yards');
  await form.getByRole('textbox', { name: 'Model' }).fill('Verify 38');
  await form.getByRole('spinbutton', { name: 'Guests' }).fill('6');
  await form.getByRole('spinbutton', { name: 'Cabins' }).fill('3');
  await form.getByRole('spinbutton', { name: 'Draught (m)' }).fill('1.85');
  await form.getByRole('textbox', { name: 'Description in English' }).fill('A calm family boat.');
  await form.getByRole('textbox', { name: 'Description in Greek' }).fill('Ήρεμο οικογενειακό σκάφος.');
  await form.getByRole('button', { name: 'Save' }).click();
  await page.getByText('Saved', { exact: true }).waitFor();
  await page.getByRole('heading', { name: 'Verify Meltemi' }).waitFor();
}" > /dev/null
yacht | jq -e '.name == "Verify Meltemi" and .maxPersons == 6 and .cabins == 3 and .draught == 1.85 and .descriptionEn == "A calm family boat." and .descriptionEl == "Ήρεμο οικογενειακό σκάφος." and .category != null and .builder == "Verify Yards" and .model == "Verify 38"' > /dev/null

step "Add photos" "Type more of the English description without saving, then upload two photos: the unsaved text stays in the field. Move the second one earlier, then the new first one later and the second one earlier again, then delete the photo now second; the backend keeps one photo, the one uploaded second."
pw.sh run-code "async page => {
  const description = page.getByRole('form', { name: 'Details' }).getByRole('textbox', { name: 'Description in English' });
  await description.fill('A calm family boat. Not saved yet.');
  await page.locator('input[name=photo]').setInputFiles('$first_photo');
  await page.getByRole('img', { name: 'Photo 1' }).waitFor();
  if (await description.inputValue() !== 'A calm family boat. Not saved yet.') throw new Error('a photo upload wiped the unsaved description');
  await description.fill('A calm family boat.');
  await page.locator('input[name=photo]').setInputFiles('$second_photo');
  await page.getByRole('img', { name: 'Photo 2' }).waitFor();
}" > /dev/null
read -r first second < <(yacht | jq -r '[.photos[].id] | @tsv')
move_photo() {
  pw.sh run-code "async page => {
    const src = await page.getByRole('img', { name: 'Photo 2' }).getAttribute('src');
    await page.getByRole('button', { name: '$1' }).nth($2).click();
    await page.waitForFunction(src => document.querySelector('img[alt=\"Photo 1\"]')?.getAttribute('src') === src, src);
  }" > /dev/null
  yacht | jq -e --argjson a "$3" --argjson b "$4" '[.photos[].id] == [$a, $b]' > /dev/null
}
move_photo 'Move earlier' 1 "$second" "$first"
move_photo 'Move later' 0 "$first" "$second"
move_photo 'Move earlier' 1 "$second" "$first"
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Delete photo 2' }).click();
  await page.getByRole('img', { name: 'Photo 1' }).waitFor();
  await page.getByRole('img', { name: 'Photo 2' }).waitFor({ state: 'detached' });
}" > /dev/null
yacht | jq -e --argjson b "$second" '[.photos[].id] == [$b]' > /dev/null

step "Add a departure" "Choose Olympic Marina, Saturday check-in and at least 7 nights and choose Add departure; the departure is listed and the backend stores it with Saturday check-in and check-out."
pw.sh run-code "async page => {
  const form = page.getByRole('form', { name: 'Add departure' });
  await form.getByRole('button', { name: 'Departure point' }).click();
  await page.getByPlaceholder('Search islands, regions and marinas').fill('Olympic');
  await page.getByRole('listbox').getByRole('option', { name: /^Olympic Marina/ }).click();
  await form.locator('button[name=checkInDays]').click();
  await page.getByRole('option', { name: 'Saturday' }).click();
  await page.keyboard.press('Escape');
  await form.getByRole('spinbutton', { name: 'Minimum nights' }).fill('7');
  await form.getByRole('button', { name: 'Add departure' }).click();
  await page.getByRole('button', { name: 'Remove departure from Olympic Marina' }).waitFor();
}" > /dev/null
yacht | jq -e '.schedules | length == 1 and .[0].departure.name == "Olympic Marina" and .[0].checkInDays == ["SATURDAY"] and .[0].checkOutDays == ["SATURDAY"] and .[0].minNights == 7' > /dev/null

step "Set rates and block dates" "Price 5 to 26 June 2027 at 300 EUR a night, limit trips to 7-14 days; blocking 19 back to 12 June is refused and keeps the chosen dates, then block 12 to 19 June 2027, unblock it and block it again; each is listed and stored, and nothing is missing any more."
pw.sh run-code "async page => {
  let form = page.getByRole('form', { name: 'Set rate' });
  $(pick_day from '5th')
  $(pick_day to '26th')
  await form.getByRole('spinbutton', { name: 'Price per night (EUR)' }).fill('300');
  await form.getByRole('button', { name: 'Set rate' }).click();
  await page.getByText(/€300/).first().waitFor();
  form = page.getByRole('form', { name: 'Trip length' });
  await form.getByRole('spinbutton', { name: 'Shortest trip (days)' }).fill('7');
  await form.getByRole('spinbutton', { name: 'Longest trip (days)' }).fill('14');
  const limits = page.waitForResponse(r => r.request().method() === 'PUT' && r.url().split('?')[0] === '$PAGE_API/api/business/listings/yachts/$yid/limits');
  await form.getByRole('button', { name: 'Save' }).click();
  const status = (await limits).status();
  if (status !== 200) throw new Error('saving trip length returned ' + status);
  await form.getByRole('button', { name: 'Save', disabled: false }).waitFor();
  await page.getByText('Saved', { exact: true }).first().waitFor();
  form = page.getByRole('form', { name: 'Block dates' });
  $(pick_day from '19th')
  $(pick_day to '12th')
  await form.getByRole('button', { name: 'Block dates' }).click();
  await page.getByText('The period must end after it starts').first().waitFor();
  await form.locator('button[name=to]', { hasText: '12 Jun 2027' }).waitFor();
  $(pick_day from '12th')
  $(pick_day to '19th')
  await form.getByRole('button', { name: 'Block dates' }).click();
  await page.getByRole('button', { name: /^Unblock from 12 Jun 2027/ }).click();
  await page.getByText('No blocked dates.').waitFor();
  $(pick_day from '12th')
  $(pick_day to '19th')
  await form.getByRole('button', { name: 'Block dates' }).click();
  await page.getByRole('button', { name: /^Unblock from 12 Jun 2027/ }).waitFor();
}" > /dev/null
yacht | tee "$EVIDENCE/listing.json" | jq -e '(.rates | length > 0) and all(.rates[]; .amount == 30000) and .rates[0].from == "2027-06-05"
  and .minDays == 7 and .maxDays == 14 and [.blocks[] | {from, to}] == [{"from":"2027-06-12","to":"2027-06-19"}] and .missing == []' > /dev/null

step "Preview" "Choose Preview listing: a new tab shows the yacht as guests will see it, with a preview note, its name and departure from Olympic Marina, while the public yacht page is not found, and the preview of a yacht that is not theirs shows Not Found."
pw.sh run-code "async page => {
  const [preview] = await Promise.all([page.context().waitForEvent('page'), page.getByRole('link', { name: 'Preview listing' }).click()]);
  await preview.getByText('Preview: this is how guests see your listing.').waitFor();
  await preview.getByRole('heading', { name: 'Verify Meltemi' }).first().waitFor();
  await preview.getByText(/Olympic Marina/).first().waitFor();
  await preview.screenshot({ path: '$EVIDENCE/preview.png', fullPage: true });
  await preview.goto('$WEB/business/listings/yachts/999999/preview');
  await preview.getByRole('img', { name: 'Not Found' }).waitFor();
  await preview.close();
}" > /dev/null
[[ $(curl -s -o /dev/null -w '%{http_code}' "$API/api/product/yachts/$yid") == 404 ]]

step "Submit with proof" "Submit for review without a proof: the backend's reason is shown. Add the registration PDF, download it again, write a note and submit: the listing waits for review, the details are read-only and no Save is offered."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Submit for review' }).click();
  await page.getByText('Add proof that you own the yacht before submitting').waitFor();
  await page.locator('input[name=proof]').setInputFiles('$fixtures/yacht-registration.pdf');
  await page.getByText('yacht-registration.pdf', { exact: true }).waitFor();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download yacht-registration.pdf' }).click();
  await (await download).saveAs('$EVIDENCE/downloaded.pdf');
  await page.getByRole('textbox', { name: 'Note for staff' }).fill('Registration attached');
  await page.getByRole('button', { name: 'Submit for review' }).click();
  await page.getByText('Waiting for staff', { exact: true }).waitFor();
  await page.getByText('Waiting for review', { exact: true }).waitFor();
  await page.getByText('The listing waits for review. Withdraw the review to make changes.').waitFor();
  if (await page.getByRole('button', { name: 'Save' }).count()) throw new Error('a locked listing offers Save');
  await page.screenshot({ path: '$EVIDENCE/submitted.png', fullPage: true });
}" > /dev/null
cmp "$EVIDENCE/downloaded.pdf" "$fixtures/yacht-registration.pdf"
yacht | jq -e '.status == "PENDING" and .review.state == "PENDING" and .review.proofs == 1' > /dev/null

step "Withdraw" "Choose Withdraw; the listing is a draft again, its details can be saved and the note field is empty for the next submission."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Withdraw' }).click();
  await page.getByText('Not submitted', { exact: true }).waitFor();
  await page.getByRole('form', { name: 'Details' }).getByRole('button', { name: 'Save' }).waitFor();
  if (await page.getByRole('textbox', { name: 'Note for staff' }).inputValue()) throw new Error('the submitted note is still in the field');
}" > /dev/null
yacht | jq -e '.status == "DRAFT" and .review.state == "DRAFT"' > /dev/null

step "Delete a draft" "Add a second yacht, choose Delete draft and confirm; Listings opens again and lists only Verify Meltemi."
pw.sh run-code "async page => {
  await page.goto('$WEB/business/listings');
  await page.getByRole('button', { name: 'Add a yacht' }).click();
  await page.waitForURL(url => /\/business\/listings\/yachts\/[0-9]+$/.test(url.pathname) && !url.pathname.endsWith('/$yid'));
  await page.getByRole('button', { name: 'Delete draft' }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.waitForURL(/\/business\/listings$/);
  await page.getByRole('heading', { name: 'Verify Meltemi' }).waitFor();
  if (await page.getByRole('heading', { name: 'Unnamed yacht' }).count()) throw new Error('the deleted draft is still listed');
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/yachts | jq -e --argjson id "$yid" '[.[].id] == [$id]' > /dev/null
