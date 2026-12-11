# Upload and delete the profile photo and the gallery photos on step 2 of the skipper listing wizard.
# touches: src/components/business/profile/crew-listing-profile.tsx src/hooks/listings/use-crew-listing.ts src/pages/listing/crew/[id]/[step].tsx
# covers: /listing/crew/[id]/[step]
# expects: after an empty step is saved, a missing profile photo and a missing gallery photo show their required messages (crew-listing-profile.tsx: error, crew-listing-profile.tsx: errorOf) -> Show required errors
# expects: uploading a profile photo stores it on the owner, shows it with a Delete button and clears its required message (use-crew-listing.ts: onUploadUserPhoto, [step].tsx: onUploadUserPhoto, crew-listing-profile.tsx: errorOf) -> Upload profile photo
# expects: uploading gallery photos stores each one on the listing, lists them in upload order and clears the gallery message (crew-listing-profile.tsx: onDropImage, [step].tsx: onUpload) -> Upload gallery photos
# expects: the Delete photo button of a gallery photo removes that photo from the page and the listing and keeps the others (crew-listing-profile.tsx: onDeleteImage, [step].tsx: onDelete) -> Delete gallery photo
# expects: the Delete button removes the profile photo from the page and the owner (use-crew-listing.ts: onDeleteUserPhoto, [step].tsx: onDeleteUserPhoto) -> Delete profile photo
# expects: the Delete button also removes a profile photo uploaded on the same page load (use-crew-listing.ts: onDeleteUserPhoto) -> Delete photo right after upload

run=verify-wizard-profile-$EPOCHSECONDS
owner=$run-owner@example.com
first=$(png.sh wizard-profile-gallery-1 3a9d8c)
second=$(png.sh wizard-profile-gallery-2 d98a3c)
face=$(png.sh wizard-profile-face 2f6f9f)

cleanup() { wizard-draft.sh delete "$run" || true; }

step "Show required errors" "A business owner opens step 2 of an empty draft, chooses Next, then Back; 'The profile photo is required' and 'Upload at least one photo' show."
cleanup
account.sh create "$owner" business Verify Profile > /dev/null
id=$(api.sh --as "$owner" POST /api/business/listings/skippers | jq -er .id)
signin.sh "$owner" /settings
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$id/profile');
  await page.getByRole('heading', { name: 'Profile', level: 1 }).waitFor();
  await page.getByRole('button', { name: 'Upload photo' }).waitFor();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/licence');
  await page.getByRole('heading', { name: 'Licence', level: 1 }).waitFor();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/profile');
  await page.getByRole('alert').filter({ hasText: 'The profile photo is required' }).waitFor();
  await page.getByRole('alert').filter({ hasText: 'Upload at least one photo' }).waitFor();
  if (await page.getByRole('main').getByRole('button', { name: 'Delete', exact: true }).count()) throw new Error('an empty draft shows a Delete button');
  if (await page.getByRole('main').getByRole('img', { name: /^Gallery/ }).count()) throw new Error('an empty draft shows gallery photos');
}" > /dev/null

step "Upload profile photo" "Choose a picture for the profile photo; a Delete button appears, the required message goes and the owner's photo is stored, still shown after a reload."
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  await main.locator('input[type=file]').nth(0).setInputFiles('$face');
  await main.getByRole('button', { name: 'Delete', exact: true }).waitFor();
  await page.getByRole('alert').filter({ hasText: 'The profile photo is required' }).waitFor({ state: 'detached' });
  await page.getByRole('alert').filter({ hasText: 'Upload at least one photo' }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '.values.userPhoto.id != null' > /dev/null

step "Upload gallery photos" "Choose two pictures for the gallery; Gallery 1 and Gallery 2 show, the gallery message goes, both are stored on the listing and still shown after a reload."
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  await main.locator('input[type=file]').nth(1).setInputFiles(['$first', '$second']);
  await main.getByRole('img', { name: 'Gallery 2' }).waitFor();
  await page.getByRole('alert').filter({ hasText: 'Upload at least one photo' }).waitFor({ state: 'detached' });
  await page.reload();
  await main.getByRole('img', { name: 'Gallery 2' }).waitFor();
  await main.getByRole('button', { name: 'Delete', exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/profile-uploaded.png" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | tee "$EVIDENCE/listing-uploaded.json" | jq -e '(.values.galleryPhotos | length) == 2 and .values.userPhoto.id != null' > /dev/null

step "Delete gallery photo" "Choose Delete photo 1; that photo leaves the page and the listing, the second one stays."
kept=$(pw.sh run-code "async page => {
  const main = page.getByRole('main');
  await main.getByRole('img', { name: 'Gallery 2' }).waitFor();
  const kept = decodeURIComponent(await main.getByRole('img', { name: 'Gallery 2' }).getAttribute('src'));
  await main.getByRole('button', { name: 'Delete photo 1' }).click();
  await main.getByRole('img', { name: 'Gallery 2' }).waitFor({ state: 'detached' });
  await main.getByRole('img', { name: 'Gallery 1' }).waitFor();
  if (await main.getByRole('button', { name: 'Delete photo 2' }).count()) throw new Error('the deleted photo left its delete button');
  return kept;
}" | jq -r .)
gallery_left() { api.sh --as "$owner" GET /api/business/listings/skippers/$id | tee "$EVIDENCE/listing-gallery-deleted.json" | jq -e --arg kept "$kept" '(.values.galleryPhotos | length) == 1 and (.values.galleryPhotos[0].small as $small | $kept | contains($small))' > /dev/null; }
wait_for 10 gallery_left

step "Delete profile photo" "After a reload, choose Delete under the profile photo; the Delete button goes, the placeholder shows and the owner's photo is removed."
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  await page.reload();
  await main.getByRole('img', { name: 'Gallery 1' }).waitFor();
  await main.getByRole('button', { name: 'Delete', exact: true }).click();
  await main.getByRole('button', { name: 'Delete', exact: true }).waitFor({ state: 'detached' });
  await main.getByRole('button', { name: 'Upload photo' }).waitFor();
  await main.getByRole('img', { name: 'Gallery 1' }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '.values.userPhoto == null' > /dev/null

step "Delete photo right after upload" "Upload a profile photo and choose Delete without reloading; the Delete button goes and the owner's photo is removed."
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  await main.locator('input[type=file]').nth(0).setInputFiles('$face');
  await main.getByRole('button', { name: 'Delete', exact: true }).waitFor();
  await main.getByRole('button', { name: 'Delete', exact: true }).click();
  await main.getByRole('button', { name: 'Delete', exact: true }).waitFor({ state: 'detached', timeout: 10000 });
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '.values.userPhoto == null' > /dev/null
pw.sh screenshot --filename="$EVIDENCE/photo-deleted-after-upload.png" > /dev/null
