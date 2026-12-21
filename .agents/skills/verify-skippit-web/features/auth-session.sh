# Stay signed in across reloads and token expiry.
# touches: src/auth/auth-store.ts src/auth/jwt-utils.ts src/auth/with-auth.tsx
# expects: a reload restores the session through one refresh request that asks for the id token, and the legacy social keys are removed from local storage (auth-store.ts: start, subscribe, useAuthState, refreshToken, load, useAuthenticated, useIdToken; jwt-utils.ts: decodeBase64Url) -> Restore after reload
# expects: calls made after the access token expired share one refresh request and then carry the new token (auth-store.ts: getAccessToken, setupAuth; jwt-utils.ts: isExpired) -> Refresh once after expiry
# expects: the refresh request does not trigger another refresh (auth-store.ts: settle) -> Refresh once after expiry
# expects: an unreachable backend keeps the session for a later retry (auth-store.ts: refreshToken) -> Keep session when unreachable
# expects: a proxy 5xx answer is not a refusal and keeps the session (auth-store.ts: refreshToken) -> Keep session when unreachable
# expects: a refresh the backend rejects logs the account out (auth-store.ts: logout, endSession) -> Log out on refusal
# expects: a first restoration that gets no answer settles as logged out (auth-store.ts: refreshToken) -> Settle when restore is unreachable
# expects: a refresh answered after logout is ignored and does not sign the account back in (auth-store.ts: refreshToken, logout) -> Ignore stale refresh

user=verify-auth-session-1@example.com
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

account.sh create "$user" user Verify Session > /dev/null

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
pw.sh run-code "async page => {
  await page.clock.install();
  await page.goto('$WEB/settings/personal');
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
