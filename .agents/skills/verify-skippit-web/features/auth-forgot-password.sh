# Ask for a password reset email on /auth/forgot and choose a new password from its link on /auth/forgot/change.
# touches: src/pages/auth/forgot/change.tsx src/pages/auth/forgot/index.tsx
# covers: /auth/forgot, /auth/forgot/change
# expects: the forgot page shows its title, the explanation, the email field with focus, the send button and a link back to log in (index.tsx: ForgotPasswordPage) -> Open forgot page
# expects: an empty email is refused with "Enter your email" (index.tsx: validate) -> Refuse empty email
# expects: a reset request the backend fails shows "We could not send the reset link. Please try again." and keeps the form (index.tsx: onSubmit) -> Show request failure
# expects: a 429 answer shows "Too many attempts. Please try again later." and keeps the form (index.tsx: onSubmit) -> Too many attempts
# expects: an address with no account gets the same success notice in place of the form and no email, so nobody learns which addresses exist (index.tsx: ForgotPasswordPage, onSubmit) -> Request for unknown address
# expects: an address with an account gets the success notice, a stored reset token and an email with a link to /auth/forgot/change (index.tsx: ForgotPasswordPage, onSubmit) -> Request for known address
# expects: the change page shows its title, the new password and repeat fields and the change button (change.tsx: ForgotPasswordChangePage) -> Refuse empty passwords
# expects: an empty new password is refused with "Choose a password" (change.tsx: validate) -> Refuse empty passwords
# expects: an empty repeat password is refused with "Enter your password again" (change.tsx: validate) -> Refuse empty passwords
# expects: a new password under 8 characters is refused with "Use at least 8 characters" (change.tsx: validate) -> Refuse weak passwords
# expects: a repeat that differs from the new password is refused with "Passwords do not match" (change.tsx: validate) -> Refuse weak passwords
# expects: a form that fails validation sends nothing and keeps the old password (change.tsx: validate, ForgotPasswordChangePage) -> Refuse weak passwords
# expects: a token the backend does not know leaves the form open, shows no success notice and keeps the old password (change.tsx: onSubmit, ForgotPasswordChangePage) -> Refuse unknown token
# expects: a token the backend does not know or that expired shows "This link has expired or was already used. Ask for a new reset link." (change.tsx: onSubmit) -> Refuse unknown token
# expects: another failure of the change shows "We could not change your password. Please try again." and keeps the form (change.tsx: onSubmit) -> Refuse unknown token
# expects: a valid token with matching passwords shows the success notice with a Log in link in place of the form (change.tsx: ForgotPasswordChangePage, onSubmit) -> Change password
# expects: the new password logs in, the old one no longer does and the token works once (change.tsx: onSubmit) -> Change password

user=verify-auth-forgot-password-$((EPOCHSECONDS % 100000))@example.com
unknown=verify-auth-forgot-password-nobody-$((EPOCHSECONDS % 100000))@example.com
old_password=$PASSWORD
new_password=Verify-New-$EPOCHSECONDS
token_status() {
  API_STATUS_OK="400 401 403 404" api.sh POST /authentication/token "$(jq -nc --arg u "$user" --arg p "$1" '{grant_type: "client_credentials", username: $u, password: $p, scope: "token idtoken"}')" > /dev/null
  head -n 1 "$VERIFY_DIR/api-last.txt" | sed 's/.*-> //'
}
click_until() {
  printf "%s" "const button = page.getByRole('button', { name: '$1' }); for (let i = 0; i < 40 && !(await page.getByText('$2', { exact: true }).count()); i++) { await button.click(); await page.evaluate(() => new Promise(r => setTimeout(r, 250))); }"
}

step "Open forgot page" "Open /auth/forgot; the page shows its title, the explanation, the focused email field, the send button and the link back to log in."
pw.sh open "$WEB/auth/forgot" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Reset your password' }).waitFor();
  await page.getByText('Enter your email and we will send you a link to choose a new password.').waitFor();
  await page.getByRole('button', { name: 'Send reset link' }).waitFor();
  const back = await page.getByRole('link', { name: 'Back to log in' }).getAttribute('href');
  if (back !== '/auth/login') throw new Error('back link goes to ' + back);
  await page.waitForFunction(() => document.activeElement && document.activeElement.name === 'username', null, { timeout: 10000 });
}" > /dev/null

step "Refuse empty email" "Choose Send reset link with no email; the form shows Enter your email and stays."
pw.sh run-code "async page => {
  $(click_until 'Send reset link' 'Enter your email')
  await page.getByText('Enter your email', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Send reset link' }).waitFor();
}" > /dev/null

step "Show request failure" "Enter an address and choose Send reset link while the backend fails; an error toast shows and the form stays."
pw.sh run-code "async page => {
  await page.route('**/authentication/forgot', route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }));
  try {
    await page.locator('input[name=username]').fill('$unknown');
    await page.getByRole('button', { name: 'Send reset link' }).click();
    await page.getByRole('alert').filter({ hasText: 'We could not send the reset link. Please try again.' }).waitFor();
    await page.getByRole('button', { name: 'Send reset link' }).waitFor();
    if (await page.getByText('Check your inbox.', { exact: false }).count()) throw new Error('a failed request shows the success notice');
  } finally {
    await page.unroute('**/authentication/forgot');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/request-failed.png" > /dev/null

step "Too many attempts" "Reload, enter an address and choose Send reset link while the backend answers 429; a toast says Too many attempts and the form stays."
pw.sh run-code "async page => {
  await page.reload();
  await page.route('**/authentication/forgot', route => route.fulfill({ status: 429, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }));
  try {
    await page.locator('input[name=username]').fill('$unknown');
    await page.getByRole('button', { name: 'Send reset link' }).click();
    await page.getByRole('alert').filter({ hasText: 'Too many attempts. Please try again later.' }).waitFor();
    await page.getByRole('button', { name: 'Send reset link' }).waitFor();
  } finally {
    await page.unroute('**/authentication/forgot');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/too-many-attempts.png" > /dev/null

step "Request for unknown address" "Enter an address that has no account and choose Send reset link; the success notice replaces the form."
pw.sh run-code "async page => {
  await page.locator('input[name=username]').fill('$unknown');
  await page.getByRole('button', { name: 'Send reset link' }).click();
  await page.getByText('Check your inbox. We sent you a link to change your password.').waitFor();
  await page.locator('input[name=username]').waitFor({ state: 'detached' });
  await page.getByRole('link', { name: 'Back to log in' }).waitFor();
}" > /dev/null

step "Request for known address" "Reload, enter the address of a real account and choose Send reset link; the success notice shows, the account gets a reset token and an email with the change link, and the unknown address got none."
account.sh create "$user" user Forgot Password > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/auth/forgot');
  await page.locator('input[name=username]').fill('$user');
  await page.getByRole('button', { name: 'Send reset link' }).click();
  await page.getByText('Check your inbox. We sent you a link to change your password.').waitFor();
  await page.locator('input[name=username]').waitFor({ state: 'detached' });
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/reset-requested.png" > /dev/null
link=$(mail.sh link "$user" /auth/forgot/change)
echo "$link" > "$EVIDENCE/reset-link.txt"
grep -q '/auth/forgot/change?token=' <<< "$link"
test "$(db.sh "select forgot_password_token is not null and forgot_password_token_expires_at > now() from skp_user where email = '$user'")" = t
test "$(mail.sh count "$unknown")" = 0

step "Refuse empty passwords" "Open the emailed link and choose Change password with both fields empty; both required messages show."
pw.sh run-code "async page => {
  await page.goto('$link');
  await page.getByRole('heading', { name: 'Choose a new password' }).waitFor();
  await page.getByText('New password', { exact: true }).waitFor();
  await page.getByText('Repeat new password', { exact: true }).waitFor();
  $(click_until 'Change password' 'Choose a password')
  await page.getByText('Choose a password', { exact: true }).waitFor();
  await page.getByText('Enter your password again', { exact: true }).waitFor();
}" > /dev/null

step "Refuse weak passwords" "Enter a short password and a different repeat and choose Change password; the length and match messages show and the old password still logs in."
pw.sh run-code "async page => {
  await page.locator('input[name=passwordNew]').fill('short');
  await page.locator('input[name=passwordRepeat]').fill('shorty');
  await page.getByRole('button', { name: 'Change password' }).click();
  await page.getByText('Use at least 8 characters', { exact: true }).waitFor();
  await page.getByText('Passwords do not match', { exact: true }).waitFor();
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.getByRole('button', { name: 'Change password' }).waitFor();
}" > /dev/null
test "$(token_status "$old_password")" = 200

step "Refuse unknown token" "Open the change page with a token the backend does not know, enter matching passwords and choose Change password; the expired-link toast shows, the form stays, no success notice shows and the old password still logs in. Choose it again while the backend fails; the generic failure toast shows."
pw.sh run-code "async page => {
  await page.goto('$WEB/auth/forgot/change?token=verify-auth-forgot-password-unknown');
  await page.getByRole('heading', { name: 'Choose a new password' }).waitFor();
  $(click_until 'Change password' 'Choose a password')
  await page.locator('input[name=passwordNew]').fill('$new_password');
  await page.locator('input[name=passwordRepeat]').fill('$new_password');
  const [res] = await Promise.all([page.waitForResponse(r => r.url().includes('/authentication/forgot') && r.request().method() === 'PUT'), page.getByRole('button', { name: 'Change password' }).click()]);
  if (res.status() < 400) throw new Error('an unknown token was answered with ' + res.status());
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.getByRole('alert').filter({ hasText: 'This link has expired or was already used. Ask for a new reset link.' }).waitFor();
  if (await page.getByText('Your password is changed.', { exact: false }).count()) throw new Error('an unknown token shows the success notice');
  await page.locator('input[name=passwordNew]').waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/link-expired.png" > /dev/null
pw.sh run-code "async page => {
  await page.route('**/authentication/forgot', route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }));
  try {
    await page.getByRole('button', { name: 'Change password' }).click();
    await page.getByRole('alert').filter({ hasText: 'We could not change your password. Please try again.' }).waitFor();
    await page.locator('input[name=passwordNew]').waitFor();
  } finally {
    await page.unroute('**/authentication/forgot');
  }
}" > /dev/null
test "$(token_status "$old_password")" = 200

step "Change password" "Open the emailed link, enter the new password twice and choose Change password; the success notice with a Log in link replaces the form, the new password logs in, the old one does not and the token cannot be used again."
token=${link##*token=}
pw.sh run-code "async page => {
  await page.goto('$link');
  await page.getByRole('heading', { name: 'Choose a new password' }).waitFor();
  $(click_until 'Change password' 'Choose a password')
  await page.locator('input[name=passwordNew]').fill('$new_password');
  await page.locator('input[name=passwordRepeat]').fill('$new_password');
  await page.getByRole('button', { name: 'Change password' }).click();
  await page.getByText('Your password is changed. You can now log in with your new password.').waitFor();
  await page.locator('input[name=passwordNew]').waitFor({ state: 'detached' });
  const login = await page.getByRole('link', { name: 'Log in' }).last().getAttribute('href');
  if (login !== '/auth/login') throw new Error('log-in link goes to ' + login);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/password-changed.png" > /dev/null
test "$(token_status "$new_password")" = 200
test "$(token_status "$old_password")" != 200
API_STATUS_OK=404 api.sh PUT /authentication/forgot "$(jq -nc --arg t "$token" --arg p "$new_password" '{token: $t, passwordNew: $p, passwordRepeat: $p}')" > /dev/null
head -n 1 "$VERIFY_DIR/api-last.txt" | tee "$EVIDENCE/token-reuse.txt" | grep -q -- '-> 404'
