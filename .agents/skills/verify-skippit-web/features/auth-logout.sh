# Log out from a private page or another tab.
# touches: src/auth/auth-store.ts src/hooks/auth/use-logout.ts src/auth/with-auth.tsx
# expects: Log out clears the session at once, revokes the refresh token on the backend and sends the visitor from a private page to the home page, not to the login page (use-logout.ts: useLogout; auth-store.ts: logout, isSkipRedirect, clearSkipRedirect) -> Log out from a private page
# expects: after logging out the private-page redirect to the login page works again (auth-store.ts: clearSkipRedirect, isSkipRedirect; with-auth.tsx: withAuth) -> Log out from a private page
# expects: logging out in one tab logs out every other tab of the browser (auth-store.ts: start) -> Log out in another tab
# expects: a failed revoke request still logs out here and shows the "could not end your session" notification (use-logout.ts: useLogout) -> Log out in another tab

user=verify-auth-logout-1@example.com
revoked_note="You are logged out on this device, but the server could not end your session. Please try again later."
account.sh create "$user" user Verify Session > /dev/null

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
