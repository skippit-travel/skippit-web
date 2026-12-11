# Create a traveller account on /auth/register/user and land on the photo step.
# touches: src/components/auth/register/register-form.tsx src/hooks/auth/use-register.ts src/pages/auth/register/user.tsx
# covers: /auth/register/user
# shares: social-stub: the one Google, Facebook and X stub profile every social sign-in and link uses
# expects: the register page shows its title, a log-in link that keeps the query, the form with its terms link, the divider and the three social buttons (user.tsx: UserRegisterPage; register-form.tsx: RegisterForm) -> Open form
# expects: the terms link opens /legal/terms in a new tab (register-form.tsx: RegisterForm) -> Open form
# expects: an empty email is refused with "Enter your email" (register-form.tsx: validate) -> Validate empty
# expects: an empty first name is refused with "Enter your first name" (register-form.tsx: validate) -> Validate empty
# expects: an empty last name is refused with "Enter your last name" (register-form.tsx: validate) -> Validate empty
# expects: an empty password is refused with "Choose a password" (register-form.tsx: validate) -> Validate empty
# expects: an empty repeat password is refused with "Enter your password again" (register-form.tsx: validate) -> Validate empty
# expects: unchecked terms are refused with "Accept the terms and conditions to continue" (register-form.tsx: validate) -> Validate empty
# expects: an email without a domain is refused with "Enter a valid email address" (register-form.tsx: validate) -> Validate formats
# expects: a password under 8 characters is refused with "Use at least 8 characters" (register-form.tsx: validate) -> Validate formats
# expects: a repeat that differs from the password is refused with "Passwords do not match" (register-form.tsx: validate) -> Validate formats
# expects: a form that fails validation sends nothing and creates no account (register-form.tsx: RegisterForm, validate) -> Validate formats
# expects: Create account is disabled while the request runs (register-form.tsx: RegisterForm) -> Register
# expects: a valid form registers the account with the names, as a pending traveller with the traveller role only (use-register.ts: useRegister, onSubmit; user.tsx: UserRegisterPage, onSubmit) -> Register
# expects: registering sends the verification email with its link (use-register.ts: onSubmit) -> Register
# expects: a created account goes to the photo step and keeps the query (use-register.ts: doRegisterRedirect) -> Register
# expects: an email that already has an account shows "There is already an account with this email" and the form stays usable (use-register.ts: onSubmit) -> Show failures
# expects: a 400 answer shows the message of its validation code (use-register.ts: onSubmit) -> Show failures
# expects: another failed status shows the readable text of its auth.register.<status> key (use-register.ts: onSubmit) -> Show failures
# expects: a 429 answer shows "Too many attempts. Please try again later." in an alert and keeps the form (use-register.ts: onSubmit) -> Too many attempts
# expects: a request that gets no response shows a readable message and leaves the form usable (use-register.ts: onSubmit) -> Show failures
# expects: choosing Facebook with an SDK answer that carries a token posts it with the traveller role to the facebook login endpoint (user.tsx: onFacebook; use-register.ts: useRegister, onFacebook, onFacebookLogin) -> Facebook sign-up
# expects: a failing Facebook login keeps the form and signs no one in (use-register.ts: onFacebookLogin) -> Facebook sign-up
# expects: a failing Facebook login shows readable text, never its raw auth.register.<status> key (use-register.ts: onFacebookLogin) -> Show failures
# expects: a Facebook login that works signs the account in and lands on the page of the redirect in the address (use-register.ts: onFacebookLogin) -> Facebook sign-up
# expects: choosing Google asks the backend for the Google address, returns through the callback page with the traveller role and lands on the page of the redirect (user.tsx: onGoogle; use-register.ts: useRegister, onGoogle) -> Google sign-up
# expects: choosing Twitter asks the backend for the Twitter address, returns through the callback page with the traveller role and lands on the page of the redirect (user.tsx: onTwitter; use-register.ts: useRegister, onTwitter) -> Twitter sign-up
# known failure: Show failures

user=verify-auth-register-user-$((EPOCHSECONDS % 100000))@example.com
taken=verify-auth-register-user-taken@example.com
dotted=verify-auth-register-user-d..$((EPOCHSECONDS % 100000))@example.com
unfinished=verify-auth-register-user-bad
password=Verify-Pass-1234
errors_session=$VERIFY_FEATURE-errors

fill_form() {
  printf "%s" "await page.locator('input[name=email]').fill('$1'); await page.locator('input[name=firstName]').fill('$2'); await page.locator('input[name=lastName]').fill('$3'); await page.locator('input[name=password]').fill('$4'); await page.locator('input[name=passwordRepeat]').fill('$5');"
}
hydrate="const submit = page.getByRole('button', { name: 'Create account' }); for (let i = 0; i < 40 && !(await page.getByText('Enter your email', { exact: true }).count()); i++) { await submit.click(); await page.evaluate(() => new Promise(r => setTimeout(r, 250))); }"

step "Open form" "Open /auth/register/user with a return path; the page shows the title, a log-in link keeping the path, every field, the terms link, the divider and the social buttons."
pw.sh open "$WEB/auth/register/user?redirect=%2Fsettings" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Create your account' }).waitFor();
  await page.getByText('Already have an account?').waitFor();
  const login = await page.getByRole('main').getByRole('link', { name: 'Log in' }).getAttribute('href');
  if (login !== '/auth/login?redirect=%2Fsettings') throw new Error('log-in link goes to ' + login);
  for (const name of ['email', 'firstName', 'lastName', 'password', 'passwordRepeat']) await page.locator('input[name=' + name + ']').waitFor();
  for (const label of ['Email', 'First name', 'Last name', 'Password', 'Repeat password']) await page.getByText(label, { exact: true }).waitFor();
  const terms = page.getByRole('link', { name: 'terms and conditions' });
  if ((await terms.getAttribute('href')) !== '/legal/terms') throw new Error('terms link does not go to /legal/terms');
  if ((await terms.getAttribute('target')) !== '_blank') throw new Error('terms link does not open a new tab');
  await page.getByText('or', { exact: true }).waitFor();
  for (const name of ['Continue with Google', 'Continue with Facebook', 'Continue with Twitter']) await page.getByRole('button', { name }).waitFor();
  await page.getByRole('button', { name: 'Create account' }).waitFor();
}" > /dev/null

step "Validate empty" "Choose Create account on the empty form; each required field and the terms show their message."
pw.sh run-code "async page => {
  $hydrate
  for (const text of ['Enter your email', 'Enter your first name', 'Enter your last name', 'Choose a password', 'Enter your password again', 'Accept the terms and conditions to continue']) await page.getByText(text, { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/empty-form.png" > /dev/null

step "Validate formats" "Fill an email without a domain, a short password and a different repeat, then choose Create account; each format message shows and no account is created."
pw.sh run-code "async page => {
  $(fill_form "$unfinished" Pia Lee short shorty)
  await page.getByRole('button', { name: 'Create account' }).click();
  for (const text of ['Enter a valid email address', 'Use at least 8 characters', 'Passwords do not match']) await page.getByText(text, { exact: true }).waitFor();
  if (await page.getByText('Enter your first name', { exact: true }).count()) throw new Error('a filled first name is still refused');
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (!page.url().includes('/auth/register/user')) throw new Error('left the form: ' + page.url());
}" > /dev/null
test "$(db.sh "select count(*) from skp_user where email = '$unfinished'")" = 0

step "Too many attempts" "Fill every field, tick the terms and choose Create account while the backend answers 429; an alert says Too many attempts and the form stays."
pw.sh run-code "async page => {
  await page.route('**/authentication/register', route => route.fulfill({ status: 429, contentType: 'application/json', headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '{}' }));
  try {
    $(fill_form "$user" Pia Lee "$password" "$password")
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Create account' }).click();
    await page.getByRole('alert').filter({ hasText: 'Too many attempts. Please try again later.' }).waitFor();
    await page.locator('button:enabled', { hasText: 'Create account' }).waitFor();
  } finally {
    await page.unroute('**/authentication/register');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/too-many-attempts.png" > /dev/null

step "Register" "Fill every field, tick the terms and choose Create account; the button is disabled while the request runs, the pending traveller account is stored, the verification email is sent and the photo step opens with the return path."
pw.sh run-code "async page => {
  await page.route('**/authentication/register', async route => { await page.evaluate(() => new Promise(r => setTimeout(r, 1500))); await route.continue(); });
  $(fill_form "$user" Pia Lee "$password" "$password")
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Create account' }).click();
  await page.locator('button:disabled', { hasText: 'Create account' }).waitFor();
  await page.waitForURL('**/register/photo?redirect=%2Fsettings');
  await page.unroute('**/authentication/register');
  await page.getByRole('heading', { name: 'Add a profile photo' }).waitFor();
  const skip = await page.getByRole('link', { name: 'Skip for now' }).getAttribute('href');
  if (skip !== '/settings') throw new Error('skip link goes to ' + skip);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/photo-step.png" > /dev/null
db.sh "select u.status, d.first_name, d.last_name from skp_user u join skp_user_details d on d.id = u.user_details_fk where u.email = '$user'" | tee "$EVIDENCE/account.tsv" | grep -qx $'PENDING\tPia\tLee'
roles=$(db.sh "select string_agg(r.code, ',' order by r.code) from skp_user_role_assoc a join skp_role r on r.id = a.role_fk join skp_user u on u.id = a.user_fk where u.email = '$user'")
test "$roles" = role.user
mail.sh link "$user" /auth/verify/ | tee "$EVIDENCE/verify-link.txt" | grep -q '/auth/verify/'

fb_sdk='window.FB={init:o=>{window.__fbInit=o},login:(cb,o)=>{window.__fbLogin=o;cb(window.__fbAnswer)}};window.fbAsyncInit();'
retry='const clickSocial = async (name, part) => { const button = page.getByRole("button", { name }); await button.waitFor(); for (let i = 0; i < 8; i++) { const sent = page.waitForRequest(r => r.url().includes(part), { timeout: 2000 }).then(() => true, () => false); await button.click(); if (await sent) return; } throw new Error("no request to " + part + " after clicking " + name); };'
cors="{ 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }"

step "Facebook sign-up" "On /auth/register/user?redirect=/legal/terms choose Facebook while the backend answers 500, then let it through; the failure keeps the form, the access token is posted with the traveller role and the account lands on /legal/terms."
facebook=$(pw.sh run-code "async page => {
  $retry
  const bodies = [];
  page.on('request', r => { if (r.method() === 'POST' && r.url().includes('/authentication/facebook/login')) bodies.push(r.postData()); });
  await page.route('**/connect.facebook.net/**', route => route.fulfill({ contentType: 'application/javascript', body: \"$fb_sdk\" }));
  await page.context().clearCookies();
  await page.goto('$WEB/auth/register/user?redirect=%2Flegal%2Fterms');
  await page.getByRole('button', { name: 'Continue with Facebook' }).waitFor();
  await page.evaluate(() => { window.__fbAnswer = { authResponse: { accessToken: 'stub-fb-token' } }; });
  await page.route('**/authentication/facebook/login', route => route.fulfill({ status: 500, contentType: 'application/json', headers: $cors, body: '{}' }));
  try {
    const answered = page.waitForResponse(r => r.url().includes('/authentication/facebook/login'));
    answered.catch(() => {});
    await clickSocial('Continue with Facebook', '/authentication/facebook/login');
    await answered;
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.locator('input[name=email]').waitFor();
    if (!page.url().includes('/auth/register/user')) throw new Error('left the form: ' + page.url());
  } finally {
    await page.unroute('**/authentication/facebook/login');
  }
  await clickSocial('Continue with Facebook', '/authentication/facebook/login');
  await page.waitForURL('$WEB/legal/terms');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  return { body: bodies[bodies.length - 1] };
}")
echo "$facebook" > "$EVIDENCE/facebook-signup.json"
jq -e '.body | fromjson | .fbAccessToken == "stub-fb-token" and .roles == ["role.user"]' <<< "$facebook" > /dev/null

step "Google sign-up" "Sign out and choose Google on /auth/register/user?redirect=/legal/terms; the backend is asked for the Google address, the stub returns the browser to the callback page, which posts the code with the traveller role, and the account lands on /legal/terms."
google=$(pw.sh run-code "async page => {
  $retry
  const urls = [], bodies = [];
  page.on('request', r => {
    if (r.method() !== 'POST') return;
    if (r.url().includes('/authentication/google/url')) urls.push(r.url());
    if (r.url().includes('/authentication/google/login')) bodies.push(r.postData());
  });
  await page.context().clearCookies();
  await page.goto('$WEB/auth/register/user?redirect=%2Flegal%2Fterms');
  await clickSocial('Continue with Google', '/authentication/google/url');
  await page.waitForURL('$WEB/legal/terms');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  return { url: urls[0], body: bodies[0] };
}")
echo "$google" > "$EVIDENCE/google-signup.json"
jq -e '(.url | test("context=login")) and (.body | fromjson | .roles == ["role.user"] and .authenticationCode == "stub-google-code")' <<< "$google" > /dev/null

step "Twitter sign-up" "Sign out and choose Twitter on /auth/register/user?redirect=/legal/terms; the backend is asked for the Twitter address, the stub returns the browser to the callback page, which posts the traveller role with the request token, secret and verifier, and the account lands on /legal/terms."
twitter=$(pw.sh run-code "async page => {
  $retry
  const urls = [], bodies = [];
  page.on('request', r => {
    if (r.method() !== 'POST') return;
    if (r.url().includes('/authentication/twitter/url')) urls.push(r.url());
    if (r.url().includes('/authentication/twitter/login')) bodies.push(r.postData());
  });
  await page.context().clearCookies();
  await page.goto('$WEB/auth/register/user?redirect=%2Flegal%2Fterms');
  await clickSocial('Continue with Twitter', '/authentication/twitter/url');
  await page.waitForURL('$WEB/legal/terms');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  return { url: urls[0], body: bodies[0] };
}")
echo "$twitter" > "$EVIDENCE/twitter-signup.json"
jq -e '(.url | test("context=login")) and (.body | fromjson | .roles == ["role.user"] and .tokenSecret == "stub-x-request-secret" and .oauthVerifier == "stub-x-verifier")' <<< "$twitter" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/twitter-signed-in.png" > /dev/null

step "Show failures" "In a fresh browser, submit a taken email, a malformed email, a failing server and a dropped connection, then choose Facebook while the backend answers 500; each leaves the form usable and shows a readable message."
account.sh create "$taken" user Taken Account > /dev/null
VERIFY_SESSION=$errors_session pw.sh open "$WEB/auth/register/user" > /dev/null
VERIFY_SESSION=$errors_session pw.sh run-code "async page => {
  $hydrate
  await page.getByRole('checkbox').check();
  const problems = [];
  const send = async match => {
    const [res] = await Promise.all([page.waitForResponse(match), submit.click()]);
    return res.status();
  };
  const usable = async label => {
    await page.getByRole('button', { name: 'Create account' }).waitFor();
    if (await submit.isDisabled()) throw new Error(label + ': Create account stays disabled');
    if (!page.url().includes('/auth/register/user')) throw new Error(label + ': left the form for ' + page.url());
  };
  const alertText = () => page.getByRole('alert').filter({ hasText: /\S/ }).first().innerText({ timeout: 3000 }).catch(() => '');
  const isKey = text => text === '' || /^auth\.register\./.test(text);
  const isRegister = r => r.url().includes('/authentication/register');

  $(fill_form "$taken" Dup Licate "$password" "$password")
  if (await send(isRegister) !== 409) throw new Error('a taken email was not answered with 409');
  await usable('taken email');
  const taken = await page.getByText('There is already an account with this email', { exact: true }).waitFor({ timeout: 3000 }).then(() => true, () => false);
  if (!taken) problems.push('a taken email shows \"' + await alertText() + '\" instead of \"There is already an account with this email\"');

  $(fill_form "$dotted" Pia Lee "$password" "$password")
  if (await send(isRegister) !== 400) throw new Error('a malformed email was not answered with 400');
  await usable('malformed email');
  const malformed = await page.getByText('Email does not have proper format', { exact: true }).waitFor({ timeout: 3000 }).then(() => true, () => false);
  if (!malformed) problems.push('a 400 answer shows no \"Email does not have proper format\" message');

  $(fill_form "$user" Pia Lee "$password" "$password")
  await page.route('**/authentication/register', route => route.fulfill({ status: 500, contentType: 'application/json', body: '{}' }));
  if (await send(isRegister) !== 500) throw new Error('the stubbed server error was not answered with 500');
  await usable('server error');
  const serverText = await alertText();
  if (isKey(serverText)) problems.push('a 500 answer shows \"' + serverText + '\"');

  await page.unroute('**/authentication/register');
  await page.route('**/authentication/register', route => route.abort('failed'));
  await Promise.all([page.waitForEvent('requestfailed', isRegister), submit.click()]);
  await usable('dropped connection');
  const droppedText = await alertText();
  if (isKey(droppedText)) problems.push('a dropped connection shows \"' + droppedText + '\"');

  await page.unroute('**/authentication/register');
  $retry
  await page.route('**/connect.facebook.net/**', route => route.fulfill({ contentType: 'application/javascript', body: \"$fb_sdk\" }));
  await page.route('**/authentication/facebook/login', route => route.fulfill({ status: 500, contentType: 'application/json', headers: $cors, body: '{}' }));
  try {
    await page.goto('$WEB/auth/register/user');
    await page.getByRole('button', { name: 'Continue with Facebook' }).waitFor();
    await page.evaluate(() => { window.__fbAnswer = { authResponse: { accessToken: 'stub-fb-token' } }; });
    const answered = page.waitForResponse(r => r.url().includes('/authentication/facebook/login'));
    answered.catch(() => {});
    await clickSocial('Continue with Facebook', '/authentication/facebook/login');
    await answered;
    const facebookText = await alertText();
    if (isKey(facebookText)) problems.push('a Facebook login 500 shows \"' + facebookText + '\"');
  } finally {
    await page.unroute('**/authentication/facebook/login');
    await page.unroute('**/connect.facebook.net/**');
  }

  await page.screenshot({ path: '$EVIDENCE/failures.png' });
  if (problems.length) throw new Error(problems.join('; '));
}" > /dev/null
test "$(db.sh "select count(*) from skp_user where email in ('$taken', '$dotted', '$user')")" = 2
