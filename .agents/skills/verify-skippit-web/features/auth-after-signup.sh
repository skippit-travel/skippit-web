# Confirm an email address from the link in the confirmation email, then add (and remove) a profile photo on the page that follows signup.
# known failure: Delete stored photo
# touches: src/auth/with-auth.tsx src/pages/auth/verify/[token].tsx src/pages/register/photo.tsx
# covers: /auth/verify/[token], /register/photo
# expects: while the confirmation call runs the page reads "Verifying your email…" (verify/[token].tsx: VerifyEmailPage) -> Confirm email
# expects: the page sends the link's token to the backend, which activates the account (verify/[token].tsx: confirm) -> Confirm email
# expects: a confirmed link shows "Email verified" with its text and a Continue to Skippit link (verify/[token].tsx: VerifyEmailPage) -> Confirm email
# expects: Continue to Skippit opens the home page (verify/[token].tsx: VerifyEmailPage) -> Continue to Skippit
# expects: a link that was already used, or whose token is unknown, shows "We could not verify your email" without a continue link (verify/[token].tsx: VerifyEmailPage) -> Reuse link, Unknown token
# expects: a signed-out visitor of the photo page is sent to the login page, which remembers the page to return to (with-auth.tsx: withAuth, PrivatePage) -> Signed out photo page
# expects: an account without the permission a page needs is sent to the home page (with-auth.tsx: withAuth, PrivatePage) -> Wrong role
# expects: a signed-in account sees the photo page with its title, text, a placeholder picture, a Skip for now link to the home page, and neither Delete nor Continue (photo.tsx: RegisterUploadPhotoPage) -> Open photo page
# expects: choosing a photo uploads it, shows it in place of the placeholder and offers Delete and Continue (photo.tsx: RegisterUploadPhotoPage, onUploadLocal, onUpload) -> Upload photo
# expects: the stored photo shows again after a reload, and Skip for now and Continue follow the redirect in the address (photo.tsx: RegisterUploadPhotoPage) -> Reload keeps photo
# expects: Delete removes the photo, restores the placeholder and hides Continue (photo.tsx: onDeleteLocal, onDelete) -> Delete photo
# expects: Skip for now leaves for the redirect page (photo.tsx: RegisterUploadPhotoPage) -> Skip photo
# expects: the backend no longer stores the photo after Delete (photo.tsx: onDeleteLocal, onDelete) -> Delete stored photo

user=verify-auth-after-signup-p${EPOCHSECONDS: -5}@example.com
fresh=verify-auth-after-signup-$EPOCHSECONDS@example.com

no_image() { test -z "$(api.sh --as "$user" GET /api/settings/image | jq -r '.id // empty')"; }

account.sh create "$user" user Verify Photo > /dev/null

step "Confirm email" "A new account opens the link from its confirmation email; while the call is held the page reads Verifying your email…, then Email verified with a Continue to Skippit link, and the account is ACTIVE."
body=$(jq -nc --arg e "$fresh" --arg p "$PASSWORD" '{email: $e, firstName: "Verify", lastName: "Signup", password: $p, passwordRepeat: $p, acceptTerms: true, roles: ["role.user"]}')
api.sh POST /authentication/register "$body" > /dev/null
link=$(mail.sh link "$fresh" /auth/verify/)
test "$(db.sh "select status from skp_user where email = '$fresh'")" = PENDING
pw.sh open "$WEB/legal/cookies" > /dev/null
pw.sh run-code "async page => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route('**/authentication/confirm*', async route => { await gate; await route.continue(); });
  await page.goto('$link');
  await page.getByRole('heading', { name: 'Verifying your email…' }).waitFor();
  release();
  await page.getByRole('heading', { name: 'Email verified' }).waitFor();
  await page.getByText('Thanks for confirming your email. Your account is ready.').waitFor();
  await page.getByRole('link', { name: 'Continue to Skippit' }).waitFor();
  await page.unrouteAll({ behavior: 'ignoreErrors' });
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/email-verified.png" > /dev/null
db.sh "select status from skp_user where email = '$fresh'" | tee "$EVIDENCE/status.txt" | grep -qx ACTIVE

step "Continue to Skippit" "Choose Continue to Skippit; the home page opens."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: 'Continue to Skippit' }).click();
  await page.waitForURL('$WEB/');
}" > /dev/null

step "Reuse link" "Open the same confirmation link again; the page says We could not verify your email and offers no continue link."
pw.sh run-code "async page => {
  await page.goto('$link');
  await page.getByRole('heading', { name: 'We could not verify your email' }).waitFor();
  await page.getByText('The link may have expired or already been used.').waitFor();
  if (await page.getByRole('link', { name: 'Continue to Skippit' }).count()) throw new Error('a failed confirmation offers Continue to Skippit');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/verify-failed.png" > /dev/null

step "Unknown token" "Open a confirmation link with a token the backend does not know; the page says We could not verify your email."
pw.sh run-code "async page => {
  await page.goto('$WEB/auth/verify/verify-auth-after-signup-unknown-token');
  await page.getByRole('heading', { name: 'We could not verify your email' }).waitFor();
}" > /dev/null

step "Signed out photo page" "A signed-out visitor opens /register/photo; the login page opens with redirect=/register/photo in its address."
pw.sh run-code "async page => {
  await page.context().clearCookies();
  await page.goto('$WEB/register/photo');
  await page.waitForURL('$WEB/auth/login?redirect=%2Fregister%2Fphoto');
  await page.getByRole('heading', { name: 'Welcome back' }).waitFor();
}" > /dev/null

step "Open photo page" "A signed-in account opens /register/photo; it shows the title, the text and a Skip for now link to the home page, a placeholder picture, and neither Delete nor Continue."
signin.sh "$user" /register/photo
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Add a profile photo' }).waitFor();
  await page.getByText('A friendly face helps skippers know who they are sailing with. You can drop a photo here too.').waitFor();
  await page.getByRole('button', { name: 'Upload photo' }).waitFor();
  const skip = await page.getByRole('link', { name: 'Skip for now' }).getAttribute('href');
  const src = await page.getByRole('img', { name: 'Profile' }).getAttribute('src');
  const extra = await page.getByRole('button', { name: 'Delete', exact: true }).count() + await page.getByRole('link', { name: 'Continue', exact: true }).count();
  if (skip !== '/') throw new Error('Skip for now goes to ' + skip);
  if (src.includes('skippit-media')) throw new Error('the placeholder is a stored photo: ' + src);
  if (extra) throw new Error('Delete or Continue shows without a photo');
}" > /dev/null
test "$(api.sh --as "$user" GET /api/settings/image | jq -r '.id // empty')" = ""

step "Upload photo" "Choose a PNG file; the picture is stored, replaces the placeholder, and Delete and Continue appear."
png=$(png.sh auth-after-signup-photo 3f7fbf)
pw.sh run-code "async page => {
  await page.locator('input[type=file]').setInputFiles('$png');
  await page.getByRole('button', { name: 'Delete', exact: true }).waitFor();
  await page.getByRole('link', { name: 'Continue', exact: true }).waitFor();
  const src = await page.getByRole('img', { name: 'Profile' }).getAttribute('src');
  if (!src.includes('skippit-media')) throw new Error('the uploaded photo is not shown: ' + src);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/photo-uploaded.png" > /dev/null
api.sh --as "$user" GET /api/settings/image | tee "$EVIDENCE/image.json" | jq -e '.id != null and .uploadType == "USER"' > /dev/null

step "Reload keeps photo" "Open /register/photo?redirect=/legal/terms; the stored photo shows, and both Skip for now and Continue link to /legal/terms."
pw.sh run-code "async page => {
  await page.goto('$WEB/register/photo?redirect=%2Flegal%2Fterms');
  await page.getByRole('button', { name: 'Delete', exact: true }).waitFor();
  const src = await page.getByRole('img', { name: 'Profile' }).getAttribute('src');
  const skip = await page.getByRole('link', { name: 'Skip for now' }).getAttribute('href');
  const next = await page.getByRole('link', { name: 'Continue', exact: true }).getAttribute('href');
  if (!src.includes('skippit-media')) throw new Error('the stored photo is not shown after a reload: ' + src);
  if (skip !== '/legal/terms' || next !== '/legal/terms') throw new Error('links go to ' + skip + ' and ' + next);
}" > /dev/null

step "Delete photo" "Choose Delete; the placeholder returns, Continue goes away, and Skip for now stays."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await page.getByRole('button', { name: 'Delete', exact: true }).waitFor({ state: 'detached' });
  await page.getByRole('link', { name: 'Skip for now' }).waitFor();
  if (await page.getByRole('link', { name: 'Continue', exact: true }).count()) throw new Error('Continue shows without a photo');
  const src = await page.getByRole('img', { name: 'Profile' }).getAttribute('src');
  if (src.includes('skippit-media')) throw new Error('the deleted photo is still shown: ' + src);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/photo-deleted.png" > /dev/null

step "Skip photo" "Choose Skip for now; the redirect page /legal/terms opens."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: 'Skip for now' }).click();
  await page.waitForURL('$WEB/legal/terms');
}" > /dev/null

step "Wrong role" "A traveller opens /business/listings, which needs the business permission; the home page opens instead."
pw.sh run-code "async page => {
  await page.goto('$WEB/business/listings');
  await page.waitForURL('$WEB/');
}" > /dev/null

step "Delete stored photo" "After Delete, the backend has no photo for the account."
wait_for 10 no_image
