# Log in with email and password on /auth/login and land back on the page you came from.
# touches: src/auth/with-redirect-authenticated.tsx src/components/auth/auth-components.tsx src/components/auth/auth-container.tsx src/hooks/auth/use-login.ts src/pages/auth/login.tsx src/utils/helpers/router-helpers.ts src/auth/auth-store.ts
# covers: /auth/login
# shares: social-stub: the one Google, Facebook and X stub profile every social sign-in and link uses
# expects: the login page shows the title, the email and password fields and the log-in button to a signed-out visitor (login.tsx: LoginPage; auth-container.tsx: AuthContainer; auth-components.tsx: AuthForm, AuthSubmitButton; with-redirect-authenticated.tsx: withRedirectAuthenticated) -> Open login page
# expects: the sign-up link keeps the return path and every other query parameter (login.tsx: LoginPage; auth-components.tsx: AuthLink) -> Open login page
# expects: the Forgot password link opens /auth/forgot (login.tsx: LoginPage) -> Open login page
# expects: an empty email is refused with "Enter your email" and nothing is sent (login.tsx: validate) -> Refuse empty email
# expects: an empty password is refused with "Enter your password" and nothing is sent (login.tsx: validate) -> Refuse missing password
# expects: wrong credentials (403) show "Wrong email or password" in an alert and keep the form (login.tsx: onSubmit; auth-components.tsx: AuthErrors) -> Refuse wrong password
# expects: a 400 answer shows the same "Wrong email or password" message (login.tsx: onSubmit) -> Show other failures
# expects: a 429 answer shows "Too many attempts. Please try again later." in an alert and keeps the form (login.tsx: onSubmit) -> Too many attempts
# expects: any other refusal status shows a readable message, never its raw auth.login.<status> key (login.tsx: onSubmit) -> Show readable server errors
# expects: a request that gets no response shows no message and leaves the form usable (login.tsx: onSubmit) -> Show other failures
# expects: the log-in button is disabled while the request is running (auth-components.tsx: AuthSubmitButton; login.tsx: LoginPage) -> Show other failures
# expects: a successful login asks /authentication/token for a session and returns to the page the visitor came from (use-login.ts: useLogin; login.tsx: LoginPage) -> Log in and return
# expects: a token response replaces the session and signs the account in (auth-store.ts: setupAuth, load, endSession) -> Log in and return
# expects: the return path keeps the other query parameters (test/auth-client.test.mjs: local return paths) -> Keep query on return
# expects: an external return address sends a successful login to the home page (test/auth-client.test.mjs: local return paths) -> Refuse external return
# expects: a signed-in visitor is sent from the login page to the home page, or to the local return path (with-redirect-authenticated.tsx: withRedirectAuthenticated) -> Leave login when signed in
# expects: a local return path with its query is kept (test/auth-client.test.mjs: local return paths) -> Leave login when signed in
# expects: a return path with dot segments is normalized (test/auth-client.test.mjs: local return paths) -> Leave login when signed in
# expects: absolute, protocol-relative, backslash and javascript: return addresses are refused (test/auth-client.test.mjs: local return paths) -> Leave login when signed in
# expects: return addresses with control characters are refused (test/auth-client.test.mjs: local return paths) -> Leave login when signed in
# expects: return paths that normalize to a protocol-relative address are refused (test/auth-client.test.mjs: local return paths) -> Leave login when signed in
# expects: an empty, relative or repeated return parameter is refused (test/auth-client.test.mjs: local return paths) -> Leave login when signed in
# expects: every backend call goes to the configured origin (test/auth-client.test.mjs: backend client: origins, credentials, marker, no absolute URLs) -> Log in and return
# expects: every backend call sends the browser's cookies (test/auth-client.test.mjs: backend client: origins, credentials, marker, no absolute URLs) -> Keep session on reload
# expects: /authentication writes carry X-Skippit-Request and calls to /api do not (test/auth-client.test.mjs: backend client: origins, credentials, marker, no absolute URLs) -> Log in and return
# expects: a multipart body is sent as multipart form data (test/auth-client.test.mjs: backend client: origins, credentials, marker, no absolute URLs) -> Upload keeps multipart
# expects: calls to /api carry the access token as a bearer, the token request does not (test/auth-client.test.mjs: backend client: origins, credentials, marker, no absolute URLs) -> Log in and return
# expects: absolute, protocol-relative, backslash and unprefixed endpoint paths are refused before anything is sent (test/auth-client.test.mjs: backend client: origins, credentials, marker, no absolute URLs) -> not driven: no screen hands the backend client a URL the visitor or the server chooses; every call site builds a fixed relative path
# expects: a failing Facebook login signs no one in and keeps the form (login.tsx: onFacebookLogin) -> Facebook login fails
# expects: a failing Facebook login shows a readable message, never its raw auth.login.<status> key (login.tsx: onFacebookLogin) -> Show readable server errors
# known failure: Show readable server errors

user=verify-auth-login-1@example.com
origin=$WEB
[[ ${VERIFY_APP:-dev} == build ]] && origin=$API
login_js="await page.getByRole('textbox', { name: 'Email' }).fill('$user'); await page.getByRole('textbox', { name: 'Password' }).fill('$PASSWORD'); await page.getByRole('button', { name: 'Log in' }).click();"
cors="{ 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }"

account.sh create "$user" user Verify Login > /dev/null
base64 -d > "$EVIDENCE/pixel.png" <<< iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==

step "Open login page" "A signed-out visitor opens /auth/login?redirect=/settings/personal&x=1; the title, fields and button show, the sign-up link keeps both query parameters and Forgot password links to /auth/forgot."
pw.sh open "$WEB/legal/cookies" > /dev/null
pw.sh run-code "async page => {
  await page.context().clearCookies();
  await page.goto('$WEB/auth/login?redirect=%2Fsettings%2Fpersonal&x=1');
  await page.getByRole('heading', { name: 'Welcome back', level: 1 }).waitFor();
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
  await page.getByRole('textbox', { name: 'Password' }).waitFor();
  await page.getByRole('button', { name: 'Log in' }).waitFor();
  const signup = await page.getByRole('link', { name: 'Create an account' }).getAttribute('href');
  if (!signup.startsWith('/auth/register/user?') || !signup.includes('redirect=%2Fsettings%2Fpersonal') || !signup.includes('x=1')) throw new Error('sign-up link lost the query: ' + signup);
  const forgot = await page.getByRole('link', { name: 'Forgot password?' }).getAttribute('href');
  if (forgot !== '/auth/forgot') throw new Error('forgot link: ' + forgot);
}" > /dev/null

step "Refuse empty email" "Choose Log in with both fields empty; Enter your email shows on the email field and no token request is sent."
pw.sh run-code "async page => {
  const tokens = [];
  page.on('request', r => { if (r.url().includes('/authentication/token')) tokens.push(r.url()); });
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByText('Enter your email', { exact: true }).waitFor();
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (tokens.length) throw new Error('a token request was sent for an empty form');
}" > /dev/null

step "Refuse missing password" "Enter an email and choose Log in; Enter your password shows and no token request is sent."
pw.sh run-code "async page => {
  const tokens = [];
  page.on('request', r => { if (r.url().includes('/authentication/token')) tokens.push(r.url()); });
  await page.getByRole('textbox', { name: 'Email' }).fill('$user');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByText('Enter your password', { exact: true }).waitFor();
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (tokens.length) throw new Error('a token request was sent without a password');
}" > /dev/null

step "Refuse wrong password" "Enter the email with a wrong password and choose Log in; the backend answers 403 and an alert says Wrong email or password while the form stays."
pw.sh run-code "async page => {
  await page.getByRole('textbox', { name: 'Password' }).fill('Verify-Wrong-0000');
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url().includes('/authentication/token')),
    page.getByRole('button', { name: 'Log in' }).click(),
  ]);
  if (response.status() !== 403) throw new Error('expected 403, got ' + response.status());
  await page.getByRole('alert').filter({ hasText: 'Wrong email or password' }).waitFor();
  await page.getByRole('button', { name: 'Log in' }).waitFor();
  if (!page.url().includes('/auth/login')) throw new Error('left the login page: ' + page.url());
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/wrong-password.png" > /dev/null

step "Show other failures" "With answers stubbed, a held request disables the button and a 500 re-enables it, a 400 shows Wrong email or password, and a dropped request shows no new message and re-enables the button."
pw.sh run-code "async page => {
  const cors = $cors;
  const button = page.getByRole('button', { name: 'Log in' });
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  try {
    await page.route('**/authentication/token', async route => { await gate; await route.fulfill({ status: 500, contentType: 'application/json', headers: cors, body: '{}' }); });
    await button.click();
    await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Log in' && b.disabled));
    release();
    await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Log in' && !b.disabled));
    await page.unroute('**/authentication/token');

    await page.route('**/authentication/token', route => route.fulfill({ status: 400, contentType: 'application/json', headers: cors, body: '{}' }));
    await button.click();
    await page.getByRole('alert').filter({ hasText: 'Wrong email or password' }).waitFor();
    await page.unroute('**/authentication/token');

    await page.route('**/authentication/token', route => route.abort());
    await Promise.all([page.waitForEvent('requestfailed', r => r.url().includes('/authentication/token')), button.click()]);
    await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.textContent === 'Log in' && !b.disabled));
    await page.getByRole('alert').filter({ hasText: 'Wrong email or password' }).waitFor();
    if (!page.url().includes('/auth/login')) throw new Error('left the login page: ' + page.url());
  } finally {
    release();
    await page.unroute('**/authentication/token');
  }
}" > /dev/null

step "Too many attempts" "Choose Log in while the backend answers 429; an alert says Too many attempts and the form stays."
pw.sh run-code "async page => {
  await page.route('**/authentication/token', route => route.fulfill({ status: 429, contentType: 'application/json', headers: $cors, body: '{}' }));
  try {
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.getByRole('alert').filter({ hasText: 'Too many attempts. Please try again later.' }).waitFor();
    await page.getByRole('button', { name: 'Log in' }).waitFor();
  } finally {
    await page.unroute('**/authentication/token');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/too-many-attempts.png" > /dev/null

step "Log in and return" "A signed-out visitor opens /settings/personal and is sent to the login page; logging in returns to /settings/personal, the token request has the marker and no bearer, and /api calls have a bearer, cookies and no marker, all to the configured origin."
pw.sh run-code "async page => {
  await page.context().clearCookies();
  const origin = '$origin';
  const seen = [];
  const urls = [];
  page.on('request', async r => {
    const url = r.url();
    if (!url.includes('/authentication/') && !url.includes('/api/')) return;
    urls.push(url);
    seen.push({ method: r.method(), path: url.slice(origin.length), headers: await r.allHeaders() });
  });
  await page.goto('$WEB/settings/personal');
  await page.getByRole('heading', { name: 'Welcome back', level: 1 }).waitFor();
  if (!page.url().includes('redirect=%2Fsettings%2Fpersonal')) throw new Error('no return path in ' + page.url());
  $login_js
  await page.waitForURL('$WEB/settings/personal');
  await page.getByText('Verify Login', { exact: true }).waitFor();
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const outside = urls.filter(u => !u.startsWith(origin));
  if (outside.length) throw new Error('calls outside ' + origin + ': ' + outside.join(', '));
  const writes = seen.filter(c => c.method === 'POST' && c.path.startsWith('/authentication/'));
  const tokenCalls = writes.filter(c => c.path === '/authentication/token');
  if (!tokenCalls.length) throw new Error('no token request');
  for (const c of writes) if (c.headers['x-skippit-request'] !== '1') throw new Error('no marker on ' + c.path);
  for (const c of tokenCalls) if (c.headers.authorization) throw new Error('bearer on the token request');
  const apiCalls = seen.filter(c => c.path.startsWith('/api/'));
  if (!apiCalls.length) throw new Error('no api call');
  for (const c of apiCalls) {
    if (c.headers['x-skippit-request']) throw new Error('marker on ' + c.path);
    if (!c.headers.authorization || !c.headers.authorization.startsWith('Bearer ey')) throw new Error('no bearer on ' + c.path);
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/logged-in-return.png" > /dev/null

step "Keep session on reload" "Reload /settings/personal; the session comes back through /authentication/refresh, which has the marker and sends the cookies, and the account menu shows."
pw.sh run-code "async page => {
  const refreshes = [];
  page.on('request', async r => { if (r.url().endsWith('/authentication/refresh')) refreshes.push(await r.allHeaders()); });
  await page.reload();
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByText('Verify Login', { exact: true }).waitFor();
  if (!refreshes.length) throw new Error('no refresh request after reload');
  if (!refreshes[0].cookie || !refreshes[0].cookie.includes('refresh_token=')) throw new Error('refresh without the cookie');
  if (refreshes[0]['x-skippit-request'] !== '1') throw new Error('refresh without the marker');
}" > /dev/null

step "Upload keeps multipart" "Choose a photo on /settings/personal; /api/media gets a multipart form body with a bearer and answers 201."
pw.sh run-code "async page => {
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url().includes('/api/media') && r.request().method() === 'POST'),
    page.locator('input[type=file]').setInputFiles('$EVIDENCE/pixel.png'),
  ]);
  if (response.status() !== 201) throw new Error('upload answered ' + response.status());
  const headers = await response.request().allHeaders();
  if (!headers['content-type'].startsWith('multipart/form-data; boundary=')) throw new Error('not multipart: ' + headers['content-type']);
  if (!headers.authorization) throw new Error('upload without bearer');
}" > /dev/null

step "Keep query on return" "A signed-out visitor opens /auth/login?redirect=/settings/personal&a=1 and logs in; the page lands on /settings/personal?a=1."
pw.sh run-code "async page => {
  await page.context().clearCookies();
  await page.goto('$WEB/auth/login?redirect=%2Fsettings%2Fpersonal&a=1');
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
  $login_js
  await page.waitForURL('$WEB/settings/personal?a=1');
  await page.getByText('Verify Login', { exact: true }).waitFor();
}" > /dev/null

step "Refuse external return" "A signed-out visitor opens /auth/login?redirect=https://evil.test/ and logs in; the page lands on the home page of this site."
pw.sh run-code "async page => {
  await page.context().clearCookies();
  await page.goto('$WEB/auth/login?redirect=https%3A%2F%2Fevil.test%2F');
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
  $login_js
  await page.waitForURL('$WEB/');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null

step "Leave login when signed in" "A signed-in visitor opens /auth/login with each return address; safe ones are followed (dot segments normalized) and every unsafe or malformed one lands on the home page."
pw.sh run-code "async page => {
  const cases = [
    ['', '$WEB/'],
    ['?redirect=%2Fsettings%2Fpersonal%3Ftab%3D1', '$WEB/settings/personal?tab=1'],
    ['?redirect=%2Fa%2F..%2Fsettings', '$WEB/settings'],
    ['?redirect=https%3A%2F%2Fevil.test%2F', '$WEB/'],
    ['?redirect=%2F%2Fevil.test', '$WEB/'],
    ['?redirect=%2F%5Cevil.test', '$WEB/'],
    ['?redirect=javascript%3Aalert(1)', '$WEB/'],
    ['?redirect=%2F%09evil', '$WEB/'],
    ['?redirect=%2Fok%0A%2F%2Fevil.test', '$WEB/'],
    ['?redirect=%2F..%2F%2Fevil.test', '$WEB/'],
    ['?redirect=%2F.%2F%2Fevil.test', '$WEB/'],
    ['?redirect=%2Fa%2F..%2F%2Fevil.test', '$WEB/'],
    ['?redirect=', '$WEB/'],
    ['?redirect=settings', '$WEB/'],
    ['?redirect=%2Fa&redirect=%2Fb', '$WEB/'],
  ];
  for (const [query, expected] of cases) {
    await page.goto('$WEB/auth/login' + query);
    await page.waitForURL(url => !url.pathname.startsWith('/auth/login'));
    await page.getByRole('button', { name: 'Open account menu' }).waitFor();
    if (page.url() !== expected) throw new Error('redirect' + query + ' went to ' + page.url() + ', expected ' + expected);
  }
}" > /dev/null

step "Facebook login fails" "Choose Facebook on the login page while the backend answers 500 to the facebook login; no account is signed in and the form stays."
pw.sh run-code "async page => {
  const cors = $cors;
  const fb_sdk = 'window.FB={init:o=>{window.__fbInit=o},login:(cb,o)=>{window.__fbLogin=o;cb(window.__fbAnswer)}};window.fbAsyncInit();';
  await page.route('**/connect.facebook.net/**', route => route.fulfill({ contentType: 'application/javascript', body: fb_sdk }));
  await page.route('**/authentication/facebook/login', route => route.fulfill({ status: 500, contentType: 'application/json', headers: cors, body: '{}' }));
  try {
    await page.context().clearCookies();
    await page.goto('$WEB/auth/login');
    const facebook = page.getByRole('button', { name: 'Continue with Facebook' });
    await facebook.waitFor();
    await page.evaluate(() => { window.__fbAnswer = { authResponse: { accessToken: 'stub-fb-token' } }; });
    const answered = page.waitForResponse(r => r.url().includes('/authentication/facebook/login'));
    answered.catch(() => {});
    for (let i = 0; i < 8; i++) {
      const sent = page.waitForRequest(r => r.url().includes('/authentication/facebook/login'), { timeout: 2000 }).then(() => true, () => false);
      await facebook.click();
      if (await sent) break;
    }
    await answered;
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.getByRole('textbox', { name: 'Email' }).waitFor();
    if (!page.url().includes('/auth/login')) throw new Error('left the login page: ' + page.url());
  } finally {
    await page.unroute('**/authentication/facebook/login');
    await page.unroute('**/connect.facebook.net/**');
  }
}" > /dev/null

step "Show readable server errors" "With the backend answering 500 to the password login and then to the Facebook login, each alert shows a readable message and not a raw auth.login key."
pw.sh run-code "async page => {
  const cors = $cors;
  const fb_sdk = 'window.FB={init:o=>{window.__fbInit=o},login:(cb,o)=>{window.__fbLogin=o;cb(window.__fbAnswer)}};window.fbAsyncInit();';
  const problems = [];
  const alertText = () => page.getByRole('alert').filter({ hasText: /\\S/ }).first().innerText({ timeout: 3000 }).catch(() => '');
  const isKey = text => text === '' || /auth\\.login\\./.test(text);
  await page.route('**/connect.facebook.net/**', route => route.fulfill({ contentType: 'application/javascript', body: fb_sdk }));
  await page.route('**/authentication/token', route => route.fulfill({ status: 500, contentType: 'application/json', headers: cors, body: '{}' }));
  await page.route('**/authentication/facebook/login', route => route.fulfill({ status: 500, contentType: 'application/json', headers: cors, body: '{}' }));
  try {
    await page.context().clearCookies();
    await page.goto('$WEB/auth/login');
    await page.getByRole('textbox', { name: 'Email' }).waitFor();
    $login_js
    await page.waitForResponse(r => r.url().includes('/authentication/token'));
    const passwordText = await alertText();
    if (isKey(passwordText)) problems.push('a 500 answer to the password login shows \"' + passwordText + '\"');

    await page.goto('$WEB/auth/login');
    const facebook = page.getByRole('button', { name: 'Continue with Facebook' });
    await facebook.waitFor();
    await page.evaluate(() => { window.__fbAnswer = { authResponse: { accessToken: 'stub-fb-token' } }; });
    const answered = page.waitForResponse(r => r.url().includes('/authentication/facebook/login'));
    answered.catch(() => {});
    for (let i = 0; i < 8; i++) {
      const sent = page.waitForRequest(r => r.url().includes('/authentication/facebook/login'), { timeout: 2000 }).then(() => true, () => false);
      await facebook.click();
      if (await sent) break;
    }
    await answered;
    const facebookText = await alertText();
    if (isKey(facebookText)) problems.push('a 500 answer to the Facebook login shows \"' + facebookText + '\"');
    await page.screenshot({ path: '$EVIDENCE/readable-errors.png' });
  } finally {
    await page.unroute('**/authentication/token');
    await page.unroute('**/authentication/facebook/login');
    await page.unroute('**/connect.facebook.net/**');
  }
  if (problems.length) throw new Error(problems.join('; '));
}" > /dev/null
