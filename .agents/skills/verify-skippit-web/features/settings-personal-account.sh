# Change your profile photo, email and password on Personal & Security.
# touches: src/pages/settings/personal.tsx src/components/settings/personal/edit-email.tsx src/components/settings/personal/change-password.tsx src/components/settings/personal/upload-photo.tsx src/hooks/file/use-upload.ts src/hooks/file/use-image-dropzone.ts
# covers: /settings/personal
# expects: the personal page shows the placeholder photo, the account's email and the date the password was last changed, and no Delete button without a photo (personal.tsx: PersonalSettingsPage; upload-photo.tsx: UploadPhoto; change-password.tsx: ChangePassword) -> Open personal page
# expects: a file that is not a JPEG or PNG is refused with "Choose a JPG or PNG image." and nothing is uploaded (upload-photo.tsx: UploadPhoto; use-image-dropzone.ts: useImageDropzone, rejectionMessage) -> Refuse unsupported file
# expects: an image larger than 10 MB is refused with "Choose an image smaller than 10 MB." and nothing is uploaded (use-image-dropzone.ts: useImageDropzone, rejectionMessage) -> Refuse unsupported file
# expects: an upload the backend fails shows "The upload failed. Please try again." and keeps the placeholder (use-upload.ts: onUpload; personal.tsx: onUploadLocal) -> Upload photo
# expects: choosing an image uploads it as the profile photo, shows it and offers Delete (personal.tsx: onUploadLocal, onUpload; upload-photo.tsx: UploadPhoto) -> Upload photo
# expects: a delete the backend fails shows "The image could not be deleted. Please try again." and keeps the photo (use-upload.ts: onDelete; personal.tsx: onDeleteLocal) -> Delete photo
# expects: Delete removes the photo, shows the placeholder again and hides Delete (personal.tsx: onDeleteLocal, onDelete; upload-photo.tsx: UploadPhoto) -> Delete photo
# expects: an account whose password was never set shows dots instead of a last-changed date (change-password.tsx: ChangePassword) -> Show unset password
# expects: Cancel closes the email form and keeps the old email (edit-email.tsx: EditEmail) -> Cancel email edit
# expects: an email that belongs to another account is refused with its message, and the form stays open (personal.tsx: putEmail; edit-email.tsx: EditEmail) -> Refuse taken email
# expects: Cancel clears the email error and restores the stored email in the field (edit-email.tsx: EditEmail) -> Cancel clears email error
# expects: another error status of the email save shows a readable message under the form and keeps the old email (personal.tsx: putEmail; edit-email.tsx: EditEmail) -> Refuse malformed email
# expects: a failed request with no response shows "Your change could not be saved. Please try again.", no message under the form, and keeps the form open (personal.tsx: putEmail, notifySaveFailed) -> Email save offline
# expects: the email form asks for the current password, and sends nothing without it (edit-email.tsx: EditEmail, validate) -> Refuse email without password
# expects: a wrong current password shows its message, keeps the form open and the stored email unchanged (personal.tsx: putEmail, emailErrorKey) -> Refuse email without password
# expects: an account with no password, such as one made with Google, adds and changes its email without being asked for one (edit-email.tsx: EditEmail, validate) -> Account without a password
# expects: Save stores the new email, closes the form, clears an earlier error and shows the new email after a reload (personal.tsx: putEmail, changeSuccess; edit-email.tsx: EditEmail) -> Save email
# expects: leaving the current password empty shows its message (change-password.tsx: validate) -> Password validation
# expects: leaving the new password empty shows its message (change-password.tsx: validate) -> Password validation
# expects: leaving the repeat password empty shows its message (change-password.tsx: validate) -> Password validation
# expects: a new password under 8 characters shows the length message (change-password.tsx: validate) -> Password validation
# expects: a repeat that differs from the new password shows the match message (change-password.tsx: validate) -> Password validation
# expects: an invalid password form sends no request (change-password.tsx: ChangePassword, validate) -> Password validation
# expects: Cancel closes the password form and discards what was typed (change-password.tsx: ChangePassword) -> Cancel password edit
# expects: a wrong current password is refused with "Your current password is not correct" under the form, the form stays open, Cancel clears the message, and the stored password is unchanged (personal.tsx: putPassword; change-password.tsx: ChangePassword) -> Refuse wrong old password
# expects: Save stores the new password, closes the form and shows its last-changed date (personal.tsx: putPassword, changeSuccess; change-password.tsx: ChangePassword) -> Save password

stamp=$EPOCHSECONDS
user=verify-account-$stamp@example.com
other=verify-account-other-$stamp@example.com
changed=verify-account-changed-$stamp@example.com
newpassword=Verify-Changed-$stamp
unsupported=$EVIDENCE/not-an-image.txt
photo=$(png.sh settings-personal-account-photo 2f6f9f)

cleanup() {
  id=$(api.sh --as "$user" GET /api/settings/image 2> /dev/null | jq -r '.id // empty') || true
  [[ -z ${id:-} ]] || api.sh --as "$user" DELETE "/api/media/$id" > /dev/null || true
}

step "Open personal page" "Open /settings/personal; it shows the placeholder photo without a Delete button, the account's email and 'Last changed' with a date."
account.sh create "$user" user Verify Account > /dev/null
account.sh create "$other" user Verify Other > /dev/null
signin.sh "$user" /settings/personal
pw.sh run-code "async page => {
  const row = n => page.getByRole('heading', { name: n, exact: true }).locator('xpath=../..');
  await row('Email').getByText('$user', { exact: true }).waitFor();
  await row('Change password').getByText(/^Last changed \d{1,2} \w{3} \d{4}$/).waitFor();
  const src = await page.getByRole('img', { name: 'Profile' }).getAttribute('src');
  if (!src.includes('user-placeholder')) throw new Error('the photo is not the placeholder: ' + src);
  if (await page.getByRole('button', { name: 'Delete' }).count()) throw new Error('Delete shows without a photo');
}" > /dev/null

step "Refuse unsupported file" "Choose a .txt file, then a PNG over 10 MB, in the photo picker; each shows a toast saying why, nothing is uploaded, the placeholder stays and no Delete button appears."
printf 'not an image\n' > "$unsupported"
oversized=$VERIFY_DIR/oversized.png
head -c $((11 * 1024 * 1024)) /dev/zero > "$oversized"
pw.sh run-code "async page => {
  await page.locator('input[type=file]').setInputFiles('$unsupported');
  await page.getByRole('alert').filter({ hasText: 'Choose a JPG or PNG image.' }).waitFor();
  await page.locator('input[type=file]').setInputFiles('$oversized');
  await page.getByRole('alert').filter({ hasText: 'Choose an image smaller than 10 MB.' }).waitFor();
  if (await page.getByRole('button', { name: 'Delete' }).count()) throw new Error('Delete shows after an unsupported file');
  const src = await page.getByRole('img', { name: 'Profile' }).getAttribute('src');
  if (!src.includes('user-placeholder')) throw new Error('the photo changed: ' + src);
}" > /dev/null
api.sh --as "$user" GET /api/settings/image | tee "$EVIDENCE/image-none.json" | jq -e '(.id // null) == null' > /dev/null

step "Upload photo" "Choose a PNG; it uploads, the profile photo shows from the media host and a Delete button appears."
pw.sh run-code "async page => {
  await page.route('**/api/media', route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }));
  try {
    await page.locator('input[type=file]').setInputFiles('$photo');
    await page.getByRole('alert').filter({ hasText: 'The upload failed. Please try again.' }).waitFor();
    if (await page.getByRole('button', { name: 'Delete' }).count()) throw new Error('Delete shows after a failed upload');
  } finally {
    await page.unroute('**/api/media');
  }
  await page.locator('input[type=file]').setInputFiles('$photo');
  await page.getByRole('button', { name: 'Delete' }).waitFor();
  const src = await page.getByRole('img', { name: 'Profile' }).getAttribute('src');
  if (src.includes('user-placeholder')) throw new Error('the photo is still the placeholder');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/photo-uploaded.png" > /dev/null
api.sh --as "$user" GET /api/settings/image | tee "$EVIDENCE/image.json" | jq -e '.id > 0 and (.small | length > 0)' > /dev/null

step "Delete photo" "Choose Delete; the placeholder shows again, Delete disappears and the stored photo is gone."
pw.sh run-code "async page => {
  await page.route('**/api/media/*', route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }));
  try {
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByRole('alert').filter({ hasText: 'The image could not be deleted. Please try again.' }).waitFor();
    await page.getByRole('button', { name: 'Delete' }).waitFor();
  } finally {
    await page.unroute('**/api/media/*');
  }
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.getByRole('button', { name: 'Delete' }).waitFor({ state: 'detached' });
  const src = await page.getByRole('img', { name: 'Profile' }).getAttribute('src');
  if (!src.includes('user-placeholder')) throw new Error('the photo is not the placeholder: ' + src);
}" > /dev/null
api.sh --as "$user" GET /api/settings/image | jq -e '(.id // null) == null' > /dev/null

step "Show unset password" "Clear the stored password date and reload; the password row shows dots instead of a last-changed date."
db.sh "update skp_user set password_last_changed = null where email = '$user'" > /dev/null
pw.sh run-code "async page => {
  await page.reload();
  const row = page.getByRole('heading', { name: 'Change password', exact: true }).locator('xpath=../../..');
  await row.getByText('••••••••', { exact: true }).waitFor();
}" > /dev/null

step "Cancel email edit" "Edit the email, type another address and choose Cancel; the form closes and the old email stays."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Email', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('verify-account-cancelled@example.com');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'detached' });
  await row.getByText('$user', { exact: true }).waitFor();
}" > /dev/null
api.sh --as "$user" GET /api/settings/personal | jq -e --arg e "$user" '.email == $e' > /dev/null

step "Refuse email without password" "Edit the email and choose Save with no password, then with a wrong one; 'Enter your current password' and then 'Your current password is not correct' show, the form stays open and the stored email is unchanged."
pw.sh run-code "async page => {
  const requests = [];
  page.on('request', r => { if (r.method() === 'PUT' && r.url().includes('/settings/personal/email')) requests.push(r.url()); });
  const row = page.getByRole('heading', { name: 'Email', exact: true }).locator('xpath=../../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('$changed');
  await page.getByRole('button', { name: 'Save' }).click();
  await row.getByText('Enter your current password', { exact: true }).waitFor();
  if (requests.length) throw new Error('the form was sent without a password');
  await row.locator('input[name=password]').fill('Wrong-pass-1');
  await page.getByRole('button', { name: 'Save' }).click();
  await row.getByRole('alert').filter({ hasText: 'Your current password is not correct' }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/email-wrong-password.png' });
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'detached' });
}" > /dev/null
test "$(db.sh "select count(*) from skp_user where email = '$user'")" = 1

step "Refuse taken email" "Edit the email, enter another account's address and choose Save; 'There is already an account with this email' shows, the form stays open and the stored email is unchanged."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Email', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('$other');
  await page.locator('input[name=password]').fill('$PASSWORD');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('alert').filter({ hasText: 'There is already an account with this email' }).waitFor();
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/email-taken.png" > /dev/null
api.sh --as "$user" GET /api/settings/personal | jq -e --arg e "$user" '.email == $e' > /dev/null

step "Cancel clears email error" "Choose Cancel, then Edit again; the error is gone and the field holds the stored email."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Email', exact: true }).locator('xpath=../..');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'detached' });
  await row.getByRole('button', { name: 'Edit' }).click();
  const field = page.getByRole('textbox', { name: 'Email' });
  await field.waitFor();
  if ((await field.inputValue()) !== '$user') throw new Error('the field does not hold the stored email');
  if (await page.getByRole('alert').filter({ hasText: 'already an account' }).count()) throw new Error('the error is still shown');
}" > /dev/null

step "Email save offline" "Cancel and edit again, block the email request and choose Save; a toast says the change could not be saved, no message shows under the form and the form stays open."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Email', exact: true }).locator('xpath=../..');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'detached' });
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('$changed');
  await page.locator('input[name=password]').fill('$PASSWORD');
  await page.route('**/settings/personal/email', route => route.abort());
  try {
    const failed = page.waitForEvent('requestfailed', r => r.url().includes('/settings/personal/email'));
    await page.getByRole('button', { name: 'Save' }).click();
    await failed;
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  } finally {
    await page.unroute('**/settings/personal/email');
  }
  await page.getByRole('alert').filter({ hasText: 'Your change could not be saved. Please try again.' }).waitFor();
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
  if ((await row.getByRole('alert').allTextContents()).join('').trim()) throw new Error('an error message is shown under the form');
}" > /dev/null
api.sh --as "$user" GET /api/settings/personal | jq -e --arg e "$user" '.email == $e' > /dev/null

step "Save email" "Save a new address; the form closes, the new email shows after a reload, the backend stores it and the earlier error does not come back."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Email', exact: true }).locator('xpath=../..');
  await page.getByRole('textbox', { name: 'Email' }).fill('$other');
  await page.locator('input[name=password]').fill('$PASSWORD');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('alert').filter({ hasText: 'There is already an account with this email' }).waitFor();
  await page.getByRole('textbox', { name: 'Email' }).fill('$changed');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'detached' });
  await row.getByText('$changed', { exact: true }).waitFor();
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
  if (await page.getByRole('alert').filter({ hasText: 'already an account' }).count()) throw new Error('the earlier error is still shown');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.reload();
  await page.getByRole('heading', { name: 'Email', exact: true }).locator('xpath=../..').getByText('$changed', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/email-saved.png" > /dev/null
api.sh --as "$changed" GET /api/settings/personal | tee "$EVIDENCE/personal-email.json" | jq -e --arg e "$changed" '.email == $e' > /dev/null

step "Password validation" "Choose Save on an empty password form, then with a 7-character new password, then with a repeat that differs; each message shows and no request is sent."
pw.sh run-code "async page => {
  const requests = [];
  page.on('request', r => { if (r.method() === 'PUT' && r.url().includes('/settings/personal/password')) requests.push(r.url()); });
  const row = page.getByRole('heading', { name: 'Change password', exact: true }).locator('xpath=../../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await row.getByRole('button', { name: 'Save' }).click();
  await row.getByText('Enter your current password', { exact: true }).waitFor();
  await row.getByText('Enter a new password', { exact: true }).waitFor();
  await row.getByText('Enter the new password again', { exact: true }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/password-empty.png' });
  await row.locator('input[name=passwordOld]').fill('$PASSWORD');
  await row.locator('input[name=passwordNew]').fill('short12');
  await row.locator('input[name=passwordRepeat]').fill('short12');
  await row.getByRole('button', { name: 'Save' }).click();
  await row.getByText('Use at least 8 characters', { exact: true }).waitFor();
  await row.locator('input[name=passwordNew]').fill('long-enough-1');
  await row.locator('input[name=passwordRepeat]').fill('different-1');
  await row.getByRole('button', { name: 'Save' }).click();
  await row.getByText('The passwords don’t match', { exact: true }).waitFor();
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (requests.length) throw new Error('an invalid form sent ' + requests.length + ' request(s)');
}" > /dev/null

step "Cancel password edit" "Choose Cancel, then Edit again; the form closed and reopens empty."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Change password', exact: true }).locator('xpath=../../..');
  await row.getByRole('button', { name: 'Cancel' }).click();
  await row.locator('input[name=passwordOld]').waitFor({ state: 'detached' });
  await row.getByRole('button', { name: 'Edit' }).click();
  const field = row.locator('input[name=passwordOld]');
  await field.waitFor();
  if ((await field.inputValue()) !== '') throw new Error('the old input was kept');
  if ((await row.locator('input[name=passwordNew]').inputValue()) !== '') throw new Error('the new password was kept');
  if (await row.getByText('Use at least 8 characters').count() + await row.getByText('The passwords don’t match').count()) throw new Error('a validation message was kept');
  await row.getByRole('button', { name: 'Cancel' }).click();
}" > /dev/null

step "Refuse wrong old password" "Fill a wrong current password and a valid new one and choose Save; 'Your current password is not correct' shows under the form, the form stays open, Cancel clears the message and the old password still signs in."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Change password', exact: true }).locator('xpath=../../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await row.locator('input[name=passwordOld]').fill('Wrong-old-1');
  await row.locator('input[name=passwordNew]').fill('$newpassword');
  await row.locator('input[name=passwordRepeat]').fill('$newpassword');
  const saved = page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/settings/personal/password'));
  await row.getByRole('button', { name: 'Save' }).click();
  const status = (await saved).status();
  if (status !== 400) throw new Error('the backend answered ' + status);
  await row.getByRole('alert').filter({ hasText: 'Your current password is not correct' }).waitFor();
  await row.locator('input[name=passwordOld]').waitFor();
  await page.screenshot({ path: '$EVIDENCE/password-wrong-old.png' });
  await row.getByRole('button', { name: 'Cancel' }).click();
  await row.getByRole('button', { name: 'Edit' }).click();
  await row.locator('input[name=passwordOld]').waitFor();
  if (await row.getByRole('alert').count()) throw new Error('the message is still shown after Cancel');
  await row.getByRole('button', { name: 'Cancel' }).click();
}" > /dev/null
body=$(jq -nc --arg u "$changed" --arg p "$PASSWORD" '{grant_type: "client_credentials", username: $u, password: $p, scope: "token idtoken"}')
api.sh POST /authentication/token "$body" | jq -e '.access_token | length > 0' > /dev/null

step "Save password" "Fill all three fields and choose Save; the form closes, 'Last changed' shows today's date and the backend accepts the new password and refuses the old one."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Change password', exact: true }).locator('xpath=../../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await row.locator('input[name=passwordOld]').fill('$PASSWORD');
  await row.locator('input[name=passwordNew]').fill('$newpassword');
  await row.locator('input[name=passwordRepeat]').fill('$newpassword');
  await row.getByRole('button', { name: 'Save' }).click();
  await row.locator('input[name=passwordOld]').waitFor({ state: 'detached' });
  await row.getByText(/^Last changed \d{1,2} \w{3} \d{4}$/).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/password-saved.png" > /dev/null
body=$(jq -nc --arg u "$changed" --arg p "$newpassword" '{grant_type: "client_credentials", username: $u, password: $p, scope: "token idtoken"}')
api.sh POST /authentication/token "$body" | jq -e '.access_token | length > 0' > /dev/null
body=$(jq -nc --arg u "$changed" --arg p "$PASSWORD" '{grant_type: "client_credentials", username: $u, password: $p, scope: "token idtoken"}')
API_STATUS_OK=403 api.sh POST /authentication/token "$body" | tee "$EVIDENCE/old-password.json" | jq -e '.status == 403' > /dev/null

step "Refuse malformed email" "Edit the email, enter 'not-an-email' and choose Save; the backend refuses it, an error shows under the form, the form stays open and the stored email is unchanged."
pw.sh run-code "async page => {
  const row = page.getByRole('heading', { name: 'Email', exact: true }).locator('xpath=../..');
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('not-an-email');
  await page.locator('input[name=password]').fill('$newpassword');
  const saved = page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/settings/personal/email'));
  await page.getByRole('button', { name: 'Save' }).click();
  const status = (await saved).status();
  if (status !== 400) throw new Error('the backend answered ' + status);
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/email-malformed.png' });
}" > /dev/null
test "$(db.sh "select count(*) from skp_user where email = 'not-an-email'")" = 0
test "$(db.sh "select count(*) from skp_user where email = '$changed'")" = 1
pw.sh run-code "async page => {
  const alerts = (await page.getByRole('alert').allTextContents()).join('|').trim();
  if (!alerts) throw new Error('no error is shown under the form');
  if (/settings\\.personal\\.email\\./.test(alerts)) throw new Error('the error shows a raw translation key: ' + alerts);
}" > /dev/null

step "Account without a password" "The account loses its email and password, as one made with Google has none; its email form asks for no password, and Save stores a first address and then a corrected one."
db.sh "update skp_user set email = null, password = 'SOCIAL_PASSWORD_SSO' where email = '$changed'" > /dev/null
pw.sh run-code "async page => {
  await page.reload();
  const row = page.getByRole('heading', { name: 'Email', exact: true }).locator('xpath=../../..');
  await page.getByText('Verify Account', { exact: true }).first().waitFor();
  for (const address of ['typo-$changed', 'fixed-$changed']) {
    await row.getByRole('button', { name: 'Edit' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill(address);
    if (await page.locator('input[name=password]').count()) throw new Error('an account without a password is asked for one');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'detached' });
    await row.getByText(address, { exact: true }).waitFor();
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/email-no-password-account.png" > /dev/null
test "$(db.sh "select count(*) from skp_user where email = 'fixed-$changed'")" = 1
