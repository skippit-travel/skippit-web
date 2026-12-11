# Add and remove gallery photos in the Photos section of a skipper listing's profile page.
# touches: src/components/business/profile/edit/business-profile-edit.tsx src/components/general/photo/upload-gallery.tsx src/hooks/file/use-upload.ts src/hooks/file/use-image-dropzone.ts src/pages/business/listings/skippers/[id]/index.tsx
# covers: /business/listings/skippers/[id]
# expects: the Photos section shows the listing's gallery photos with an Edit button and no add or delete controls (business-profile-edit.tsx: BusinessProfileEdit) -> Open photos
# expects: Edit opens the gallery editor with an Add Photo tile, a delete button on every photo and a Done button (business-profile-edit.tsx: BusinessProfileEdit) -> Open gallery editor
# expects: photos added to the editor are uploaded to the listing's gallery and shown after the existing photos (business-profile-edit.tsx: onDropImageLocal; index.tsx: onUpload) -> Upload two photos
# expects: every photo is sent in its own upload request, with the listing id and the gallery type (use-upload.ts: useUpload, onUpload) -> Upload two photos
# expects: a file that is not a JPEG or PNG is refused with "Choose a JPG or PNG image." and nothing is uploaded (upload-gallery.tsx: UploadGallery; use-image-dropzone.ts: useImageDropzone) -> Refuse a text file
# expects: deleting a photo removes it from the editor and from the stored gallery (business-profile-edit.tsx: onDeleteImageLocal; use-upload.ts: onDelete; index.tsx: onDelete) -> Delete a photo
# expects: the settings done button closes the gallery editor and shows the photos without edit controls, and the photos are still there after a reload (business-profile-edit.tsx: BusinessProfileEdit) -> Close the editor

prefix=verify-listings-photos
owner=$prefix-owner@example.com
listings=/api/business/listings/skippers
fixtures=$VERIFY_SKILL/.cache/fixtures

js='const root = page.getByRole("heading", { name: "Photos", exact: true }).locator("xpath=../../..");
const must = (ok, what) => { if (!ok) throw new Error(what); };'

cleanup() { skipper.sh delete "$prefix" || true; }

step "Open photos" "The owner opens the listing's profile page; the Photos section shows the one gallery photo and an Edit button, with no Add Photo tile, delete button or Done button."
skipper=$(skipper.sh create "$prefix" | jq -r .skipperId)
gallery=$(api.sh --as "$owner" GET "$listings/$skipper" | jq -e '.values.galleryPhotos | if length == 1 then .[0].id else error("expected one gallery photo") end')
original=$gallery
signin.sh "$owner" "/business/listings/skippers/$skipper"
pw.sh run-code "async page => {
  $js
  await root.getByRole('img', { name: 'Gallery 1' }).waitFor();
  await root.getByRole('button', { name: 'Edit' }).waitFor();
  for (const name of ['Delete photo 1', 'Done']) must((await root.getByRole('button', { name }).count()) === 0, name + ' shows before Edit');
  must((await root.getByText('Add Photo').count()) === 0, 'Add Photo shows before Edit');
}" > /dev/null

step "Open gallery editor" "Choose Edit on Photos; the section shows an Add Photo tile, a delete button on the photo and a Done button."
pw.sh run-code "async page => {
  $js
  await root.getByRole('button', { name: 'Edit' }).click();
  await root.getByText('Add Photo').waitFor();
  await root.getByRole('button', { name: 'Delete photo 1' }).waitFor();
  await root.getByRole('button', { name: 'Done' }).waitFor();
  must((await root.getByRole('button', { name: 'Edit' }).count()) === 0, 'Edit still shows in the editor');
}" > /dev/null

step "Upload two photos" "Drop two PNG files on the Add Photo tile; two upload requests are sent, both photos appear after the first one, and the backend lists three gallery photos."
pw.sh run-code "async page => {
  $js
  const posts = [];
  page.on('request', r => { if (r.method() === 'POST' && r.url().includes('/api/media')) posts.push(r.url()); });
  await root.locator('input[type=file]').setInputFiles(['$fixtures/id-front.png', '$fixtures/id-back.png']);
  await root.getByRole('img', { name: 'Gallery 3' }).waitFor();
  await root.getByRole('img', { name: 'Gallery 1' }).waitFor();
  must(posts.length === 2, 'expected 2 upload requests, saw ' + posts.length);
}" > /dev/null
api.sh --as "$owner" GET "$listings/$skipper" | jq -e --argjson original "$original" '.values.galleryPhotos | length == 3 and all(.uploadType == "GALLERY") and any(.id == $original)' > /dev/null

step "Refuse a text file" "Drop a text file on the Add Photo tile; a toast asks for a JPG or PNG image, no upload request is sent and the gallery still has three photos."
printf 'not an image\n' > "$EVIDENCE/not-an-image.txt"
pw.sh run-code "async page => {
  $js
  const posts = [];
  page.on('request', r => { if (r.method() === 'POST' && r.url().includes('/api/media')) posts.push(r.url()); });
  await root.locator('input[type=file]').setInputFiles('$EVIDENCE/not-an-image.txt');
  await page.getByRole('alert').filter({ hasText: 'Choose a JPG or PNG image.' }).waitFor();
  await page.evaluate(async api => { await fetch(api + '/api/commons/languages'); }, '$PAGE_API');
  must(posts.length === 0, 'a text file was uploaded');
  must((await root.getByRole('img').count()) === 3, 'the gallery no longer has three photos');
}" > /dev/null
api.sh --as "$owner" GET "$listings/$skipper" | jq -e '.values.galleryPhotos | length == 3' > /dev/null

step "Delete a photo" "Choose Delete photo 1; a DELETE request for that photo succeeds, it leaves the editor, the other two stay, and the backend lists two gallery photos without it."
pw.sh run-code "async page => {
  $js
  const gone = page.waitForResponse(r => r.request().method() === 'DELETE' && r.url().endsWith('/api/media/$original'));
  await root.getByRole('button', { name: 'Delete photo 1' }).click();
  const response = await gone;
  must(response.ok(), 'DELETE answered ' + response.status());
  await root.getByRole('img', { name: 'Gallery 3' }).waitFor({ state: 'detached' });
  await root.getByRole('img', { name: 'Gallery 1' }).waitFor();
  await root.getByRole('img', { name: 'Gallery 2' }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET "$listings/$skipper" | jq -e --argjson original "$original" '.values.galleryPhotos | length == 2 and all(.id != $original)' > /dev/null

step "Close the editor" "Choose Done; the editor closes and the two photos show without add or delete controls, and they are still there after a reload."
pw.sh run-code "async page => {
  $js
  await root.getByRole('button', { name: 'Done' }).click();
  await root.getByRole('button', { name: 'Edit' }).waitFor();
  for (const name of ['Delete photo 1', 'Done']) must((await root.getByRole('button', { name }).count()) === 0, name + ' still shows after Done');
  must((await root.getByText('Add Photo').count()) === 0, 'Add Photo still shows after Done');
  must((await root.getByRole('img').count()) === 2, 'expected two photos after Done');
  await page.reload();
  await root.getByRole('img', { name: 'Gallery 2' }).waitFor();
  must((await root.getByRole('img').count()) === 2, 'expected two photos after the reload');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/photos-saved.png" > /dev/null
api.sh --as "$owner" GET "$listings/$skipper" | tee "$EVIDENCE/listing.json" | jq -e '.values.galleryPhotos | length == 2' > /dev/null
