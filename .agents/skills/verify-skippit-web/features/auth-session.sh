# Stay signed in across reloads and token expiry, and log out here or in another tab.
# touches: src/auth/auth-store.ts src/auth/jwt-utils.ts src/hooks/auth/use-logout.ts src/auth/with-auth.tsx
# expects: a reload restores the session through one refresh request that asks for the id token, and the legacy social keys are removed from local storage (auth-store.ts: start, subscribe, useAuthState, refreshToken, load, useAuthenticated, useIdToken; jwt-utils.ts: decodeBase64Url) -> Restore after reload
# expects: calls made after the access token expired share one refresh request and then carry the new token (test/auth-client.test.mjs: refresh: one shared request, no recursion, stale results after logout are discarded; auth-store.ts: getAccessToken, setupAuth; jwt-utils.ts: isExpired) -> Refresh once after expiry
# expects: the refresh request does not trigger another refresh (test/auth-client.test.mjs: refresh: one shared request, no recursion, stale results after logout are discarded; auth-store.ts: settle) -> Refresh once after expiry
# expects: an unreachable backend keeps the session for a later retry (test/auth-client.test.mjs: refresh: one shared request, no recursion, stale results after logout are discarded) -> Keep session when unreachable
# expects: a proxy 5xx answer is not a refusal and keeps the session (test/auth-client.test.mjs: refresh: one shared request, no recursion, stale results after logout are discarded) -> Keep session when unreachable
# expects: a refresh the backend rejects logs the account out (test/auth-client.test.mjs: refresh: one shared request, no recursion, stale results after logout are discarded; auth-store.ts: logout, endSession) -> Log out on refusal
# expects: a first restoration that gets no answer settles as logged out (test/auth-client.test.mjs: refresh: one shared request, no recursion, stale results after logout are discarded) -> Settle when restore is unreachable
# expects: a refresh answered after logout is ignored and does not sign the account back in (test/auth-client.test.mjs: refresh: one shared request, no recursion, stale results after logout are discarded) -> Ignore stale refresh
# expects: a login that completes while the startup refresh is pending survives that refresh failing late (test/auth-client.test.mjs: refresh: one shared request, no recursion, stale results after logout are discarded) -> not driven: the login form renders only after the startup refresh settles, so no screen can complete a login while it is pending
# expects: Log out clears the session at once, revokes the refresh token on the backend and sends the visitor from a private page to the home page, not to the login page (use-logout.ts: useLogout; auth-store.ts: logout, isSkipRedirect, clearSkipRedirect) -> Log out from a private page
# expects: after logging out the private-page redirect to the login page works again (auth-store.ts: clearSkipRedirect, isSkipRedirect; with-auth.tsx: withAuth) -> Log out from a private page
# expects: logging out in one tab logs out every other tab of the browser (auth-store.ts: start) -> Log out in another tab
# expects: a failed revoke request still logs out here and shows the "could not end your session" notification (use-logout.ts: useLogout) -> Log out in another tab
# expects: a signed-in account without the permission is sent home from a permission-gated page, and one with it stays (auth-store.ts: checkPermissions, getAuthState) -> Check permissions

user=verify-auth-session-1@example.com
admin=verify-auth-session-admin@example.com
cors="{ 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }"
open_personal="{
  const answers = Promise.all([
    page.waitForResponse(r => r.url().includes('/api/settings/personal')),
    page.waitForResponse(r => r.url().includes('/api/settings/image')),
  ]);
  await page.getByRole('link', { name: /Personal & Security/ }).click();
  await answers;
}"
visit_js="await page.clock.fastForward('00:10'); await page.getByRole('link', { name: 'Settings', exact: true }).click(); $open_personal"
# Expire the token without firing the header's unread-count poll, which would refresh it before the click.
expire_js="await page.clock.fastForward('00:10'); await page.clock.setSystemTime(await page.evaluate(() => Date.now() + 11 * 60 * 1000));"
revoked_note="You are logged out on this device, but the server could not end your session. Please try again later."

account.sh create "$user" user Verify Session > /dev/null
account.sh create "$admin" admin Verify Admin > /dev/null

step "Restore after reload" "Sign in, store legacy social keys, reload; /authentication/refresh asks for the id token, the account menu and name come back, and the legacy keys are gone."
signin.sh "$user" /settings/personal
pw.sh run-code "async page => {
  await page.evaluate(() => { localStorage.setItem('authRoles', 'x'); localStorage.setItem('twitterToken', 'y'); localStorage.setItem('verify-keep', '1'); });
  const refreshes = [];
  page.on('request', r => { if (r.url().endsWith('/authentication/refresh')) refreshes.push(r.postData()); });
  await page.reload();
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByText('Verify Session', { exact: true }).waitFor();
  if (refreshes.length !== 1) throw new Error('refresh requests after reload: ' + refreshes.length);
  if (JSON.parse(refreshes[0]).scope !== 'token idtoken') throw new Error('scope ' + refreshes[0]);
  const keys = await page.evaluate(() => [localStorage.getItem('authRoles'), localStorage.getItem('twitterToken'), localStorage.getItem('verify-keep')]);
  if (keys[0] !== null || keys[1] !== null || keys[2] !== '1') throw new Error('local storage keys: ' + JSON.stringify(keys));
}" > /dev/null

step "Refresh once after expiry" "Reload with a page clock, wait until the token is about to expire and jump past its expiry, then open Personal & Security; exactly one refresh request goes out (scope token) and both /api calls carry a new bearer token."
pw.sh run-code "async page => {
  await page.clock.install();
  const first = page.waitForResponse(r => r.url().endsWith('/authentication/refresh'));
  const before = [];
  page.on('request', async r => { if (r.url().includes('/api/settings/')) before.push((await r.allHeaders()).authorization); });
  await page.reload();
  const tokens = await (await first).json();
  await page.getByText('Verify Session', { exact: true }).waitFor();
  const expiry = await page.evaluate(token => JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp, tokens.access_token);
  // the new token must outlive the old one: its expiry has a whole second of its own
  await page.waitForFunction(exp => Date.now() > (exp - 595) * 1000, expiry);
  const jump = await page.evaluate(exp => exp * 1000 + 200 - Date.now(), expiry);
  const old = [...before];
  const calls = [];
  page.on('request', async r => {
    const url = r.url();
    if (url.endsWith('/authentication/refresh')) calls.push({ refresh: true, body: r.postData() });
    else if (url.includes('/api/settings/')) calls.push({ refresh: false, authorization: (await r.allHeaders()).authorization });
  });
  await page.clock.fastForward(jump);
  await page.getByRole('link', { name: 'Settings', exact: true }).click();
  const answers = Promise.all([
    page.waitForResponse(r => r.url().includes('/api/settings/personal')),
    page.waitForResponse(r => r.url().includes('/api/settings/image')),
  ]);
  await page.getByRole('link', { name: /Personal & Security/ }).click();
  await answers;
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const refreshes = calls.filter(c => c.refresh);
  const api = calls.filter(c => !c.refresh);
  if (refreshes.length !== 1) throw new Error('refresh requests after expiry: ' + refreshes.length);
  if (JSON.parse(refreshes[0].body).scope !== 'token') throw new Error('scope ' + refreshes[0].body);
  if (api.length < 2) throw new Error('api calls after expiry: ' + api.length);
  for (const c of api) if (!c.authorization || !c.authorization.startsWith('Bearer ey') || old.includes(c.authorization)) throw new Error('not a new bearer: ' + c.authorization);
}" > /dev/null

step "Keep session when unreachable" "With the token expired, a dropped refresh and then a 502 refresh both leave the account menu in place; once the backend answers again the page loads with a new token."
pw.sh run-code "async page => {
  const cors = $cors;
  const attempts = [];
  page.on('request', r => { if (r.url().endsWith('/authentication/refresh')) attempts.push(r.url()); });
  try {
    $expire_js
    await page.route('**/authentication/refresh', route => route.abort());
    $visit_js
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.getByRole('button', { name: 'Open account menu' }).waitFor();
    if (!attempts.length) throw new Error('the dropped refresh was never tried');
    await page.unroute('**/authentication/refresh');

    let gateway = 0;
    await page.route('**/authentication/refresh', route => { gateway += 1; return route.fulfill({ status: 502, contentType: 'application/json', headers: cors, body: '{}' }); });
    $visit_js
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.getByRole('button', { name: 'Open account menu' }).waitFor();
    if (!gateway) throw new Error('the 502 refresh was never tried');
    await page.unroute('**/authentication/refresh');

    const answered = page.waitForResponse(r => r.url().includes('/api/settings/personal') && r.request().headers().authorization);
    $visit_js
    const bearer = (await (await answered).request().allHeaders()).authorization;
    await page.getByText('Verify Session', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Open account menu' }).waitFor();
    if (!bearer || !bearer.startsWith('Bearer ey')) throw new Error('no bearer after the backend came back: ' + bearer);
  } finally {
    await page.unroute('**/authentication/refresh');
  }
}" > /dev/null

step "Log out on refusal" "With the token expired and the refresh answered 404, the account is logged out: the private page sends the visitor to the login page."
signin.sh "$user" /settings/personal
pw.sh run-code "async page => {
  const cors = $cors;
  await page.clock.install();
  await page.reload();
  await page.getByText('Verify Session', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Settings', exact: true }).click();
  await page.getByRole('link', { name: /Personal & Security/ }).waitFor();
  await page.route('**/authentication/refresh', route => route.fulfill({ status: 404, contentType: 'application/json', headers: cors, body: '{}' }));
  try {
    $expire_js
    const refused = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/authentication/refresh'));
    $open_personal
    const status = (await refused).status();
    if (status !== 404) throw new Error('refresh returned ' + status);
  } finally {
    await page.unroute('**/authentication/refresh');
  }
  await page.waitForURL('**/auth/login**');
  await page.getByRole('heading', { name: 'Welcome back', level: 1 }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/refused-refresh-login.png" > /dev/null

step "Settle when restore is unreachable" "Open the home page with the refresh request dropped; the header settles on Log in instead of staying blank, and a normal reload brings the session back."
signin.sh "$user" /settings/personal
pw.sh run-code "async page => {
  try {
    await page.route('**/authentication/refresh', route => route.abort());
    await page.goto('$WEB/');
    await page.getByRole('link', { name: 'Log in' }).waitFor();
  } finally {
    await page.unroute('**/authentication/refresh');
  }
  await page.reload();
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null

step "Ignore stale refresh" "Expire the token, hold the refresh answer while the visitor logs out, then release it; the answer is ignored, the header stays on Log in and no later call carries a bearer."
signin.sh "$user" /settings/personal
pw.sh run-code "async page => {
  await page.clock.install();
  await page.reload();
  await page.getByText('Verify Session', { exact: true }).waitFor();
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  let held;
  const heldSeen = new Promise(resolve => { held = resolve; });
  const bearers = [];
  page.on('request', async r => { if (r.url().includes('/api/') && (await r.allHeaders()).authorization) bearers.push(r.url()); });
  try {
    await page.route('**/authentication/refresh', async route => {
      const response = await route.fetch();
      held();
      await gate;
      await route.fulfill({ response });
    });
    $expire_js
    await page.getByRole('link', { name: 'Settings', exact: true }).click();
    await page.getByRole('link', { name: /Personal & Security/ }).click();
    await heldSeen;
    await page.getByRole('button', { name: 'Open account menu' }).click();
    await page.getByRole('menuitem', { name: 'Log out' }).click();
    await page.getByRole('link', { name: 'Log in' }).waitFor();
    bearers.length = 0;
    const answered = page.waitForResponse(r => r.url().endsWith('/authentication/refresh'));
    release();
    await answered;
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.getByRole('link', { name: 'Log in' }).waitFor();
    if (await page.getByRole('button', { name: 'Open account menu' }).count()) throw new Error('the stale refresh signed the account back in');
    if (bearers.length) throw new Error('calls with a bearer after logout: ' + bearers.join(', '));
  } finally {
    release();
    await page.unroute('**/authentication/refresh');
  }
}" > /dev/null

step "Log out from a private page" "Choose Log out on /settings/personal; the visitor lands on the home page (not the login page) with Log in showing, the revoke request is sent, and a private page opened afterwards redirects to the login page."
signin.sh "$user" /settings/personal
pw.sh run-code "async page => {
  const revokes = [];
  page.on('response', r => { if (r.url().endsWith('/authentication/revoke')) revokes.push([r.status(), r.request().headers()['x-skippit-request']]); });
  await page.getByRole('button', { name: 'Open account menu' }).click();
  await page.getByRole('menuitem', { name: 'Log out' }).click();
  await page.waitForURL('$WEB/');
  await page.getByRole('link', { name: 'Log in' }).waitFor();
  await page.waitForFunction(() => localStorage.getItem('logout') !== null);
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (page.url() !== '$WEB/') throw new Error('went to ' + page.url());
  if (revokes.length !== 1 || revokes[0][0] !== 200 || revokes[0][1] !== '1') throw new Error('revoke: ' + JSON.stringify(revokes));
  await page.evaluate(() => window.next.router.push('/settings'));
  await page.waitForURL('**/auth/login?**redirect=%2Fsettings**');
  await page.getByRole('heading', { name: 'Welcome back', level: 1 }).waitFor();
  await page.reload();
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/after-logout.png" > /dev/null

step "Log out in another tab" "With two tabs signed in, log out in the second with the revoke request failing; the first tab shows Log in without a reload and the second shows the could-not-end-your-session notification."
signin.sh "$user" /
pw.sh run-code "async page => {
  const other = await page.context().newPage();
  try {
    await other.goto('$WEB/');
    await other.getByRole('button', { name: 'Open account menu' }).waitFor();
    await other.route('**/authentication/revoke', route => route.abort());
    await other.getByRole('button', { name: 'Open account menu' }).click();
    await other.getByRole('menuitem', { name: 'Log out' }).click();
    await other.getByText('$revoked_note').waitFor();
    await other.getByRole('link', { name: 'Log in' }).waitFor();
    await page.getByRole('link', { name: 'Log in' }).waitFor();
    if (await page.getByRole('button', { name: 'Open account menu' }).count()) throw new Error('the first tab still shows the account menu');
  } finally {
    await other.close();
  }
}" > /dev/null

step "Check permissions" "A plain account opening /admin/tags is sent to the home page; an admin account opening it stays on /admin/tags."
signin.sh "$user" /
pw.sh run-code "async page => {
  await page.goto('$WEB/admin/tags');
  await page.waitForURL('$WEB/');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin signin.sh "$admin" /
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  await page.goto('$WEB/admin/tags');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('button', { name: 'Add record', exact: true }).waitFor();
  if (page.url() !== '$WEB/admin/tags') throw new Error('admin went to ' + page.url());
}" > /dev/null
