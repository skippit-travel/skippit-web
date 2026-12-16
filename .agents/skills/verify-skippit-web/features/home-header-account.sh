# Use the site header: sign up or log in as a visitor, open the account menu and log out as a member, and move around the business pages.
# touches: src/components/layout/header/header.tsx src/components/layout/header/user-menu-dropdown.tsx src/hooks/auth/use-logout.ts
# expects: switching language while signed in hides guest controls until the session resolves (header.tsx: Header) -> Switch language
# expects: a visitor's header shows the Skippit logo image, the whale mark beside the wordmark (logo.svg, loaded), as its home link, a Become a skipper link to skipper registration, a Log in link and a Sign up button, and no account menu (header.tsx: Header) -> Guest header
# expects: the Become a skipper link is hidden on narrow screens (header.tsx: Header) -> Guest header
# expects: the Log in link opens the login page, and the Skippit logo returns to the home page (header.tsx: Header) -> Open login
# expects: the Sign up button opens the Join Skippit dialog with the traveller and skipper choices, and closing it hides the dialog (header.tsx: Header) -> Open sign-up
# expects: a visitor's Become a skipper link opens skipper registration (header.tsx: Header) -> Guest become skipper
# expects: a signed-in header replaces Log in and Sign up with the account menu, and a traveller gets a Become a skipper button and no business navigation (header.tsx: Header) -> User menu
# expects: a traveller's account menu lists Messages, Trips, Settings and Log out, each linking to its page (user-menu-dropdown.tsx: UserMenuDropdown) -> User menu
# expects: a menu link opens its page (user-menu-dropdown.tsx: UserMenuDropdown) -> Open Settings from the menu
# expects: Log out on a private page ends the session on the server, signs other tabs out through local storage and returns to the home page signed out (header.tsx: useLogout) -> Log out on a private page
# expects: Log out on a public page ends the session and stays on that page signed out (header.tsx: useLogout) -> Log out on a public page
# expects: when the server cannot end the session the user is logged out on the device and told so in an error notification (header.tsx: useLogout) -> Log out when revoke fails
# expects: a traveller's Become a skipper button creates a draft listing and opens its wizard (header.tsx: Header) -> Become a skipper as traveller
# expects: a business account in business view sees the Dashboard, Messages, Listings and Bookings links with the current page marked, and no Become a skipper entry (header.tsx: Header) -> Business navigation
# expects: on a phone the business header shows only the whale mark (logo-mark.svg) as its home link, so the navigation and the account menu fit the screen (header.tsx: Header) -> Business navigation on a phone
# expects: a business navigation link opens its page and becomes the current page (header.tsx: Header) -> Business navigation link
# expects: a business account outside business view has no business navigation, and its menu adds Dashboard (header.tsx: Header; user-menu-dropdown.tsx: UserMenuDropdown) -> Business account on the home page
# expects: an admin's account menu starts with Admin panel and leaves out Dashboard (user-menu-dropdown.tsx: UserMenuDropdown) -> Admin menu
# expects: the Admin panel menu link opens the admin panel (user-menu-dropdown.tsx: UserMenuDropdown) -> Open admin panel

prefix=verify-home-header-account
user=$prefix-user@example.com
owner=$prefix-$EPOCHSECONDS@example.com
business=$prefix-business@example.com
admin=$prefix-admin@example.com
ready="await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').waitFor({ state: 'detached' });"
openMenu="await page.getByRole('button', { name: 'Open account menu' }).click();
  const menu = page.getByRole('menu');
  await menu.waitFor();
  const items = JSON.stringify(await menu.getByRole('menuitem').evaluateAll(els => els.map(e => (e.textContent.trim() || e.querySelector('img')?.alt) + ' ' + e.getAttribute('href'))));"

cleanup() {
  local id
  for id in $(api.sh --as "$owner" GET "/api/business/listings/skippers?size=100" 2> /dev/null | jq -r '.content[].id' 2> /dev/null); do
    api.sh --as verify-fixture-admin@example.com PUT "/api/admin/listings/skippers/$id/status?status=DELETED" > /dev/null || true
  done
}

step "Guest header" "A visitor opens /; the header has the Skippit logo image (whale mark and wordmark), Become a skipper, Log in and Sign up and no account menu, and Become a skipper is hidden on a narrow screen."
account.sh create "$user" user Verify Header > /dev/null
account.sh create "$owner" user Verify Owner > /dev/null
account.sh create "$business" business Verify Business > /dev/null
account.sh create "$admin" admin Verify Admin > /dev/null
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  $ready
  const banner = page.getByRole('banner');
  await banner.getByRole('button', { name: 'Sign up' }).waitFor();
  const links = JSON.stringify(await banner.getByRole('link').evaluateAll(els => els.map(e => (e.textContent.trim() || e.querySelector('img')?.alt) + ' ' + e.getAttribute('href'))));
  if (links !== JSON.stringify(['Skippit /', 'Ελληνικά /el', 'Become a skipper /auth/register/skipper', 'Log in /auth/login'])) throw new Error('visitor header links: ' + links);
  const logo = banner.getByRole('img', { name: 'Skippit' });
  if (!(await logo.evaluate(img => img.complete && img.naturalWidth > 0 && img.getAttribute('src').endsWith('/img/logo.svg')))) throw new Error('the header logo did not load');
  const logoSvg = await logo.evaluate(img => fetch(img.currentSrc).then(r => r.text()));
  if (!logoSvg.includes('fill=\"#81b5ff\"')) throw new Error('the header logo has no whale mark (no sky-blue eye)');
  await banner.getByRole('button', { name: 'Sign up' }).waitFor();
  if (await page.getByRole('button', { name: 'Open account menu' }).count()) throw new Error('a visitor sees the account menu');
  const size = page.viewportSize() || { width: 1280, height: 720 };
  await page.setViewportSize({ width: 800, height: 700 });
  try {
    if (await banner.getByRole('link', { name: 'Become a skipper' }).isVisible()) throw new Error('Become a skipper shows on a narrow screen');
  } finally {
    await page.setViewportSize(size);
  }
  await banner.getByRole('link', { name: 'Become a skipper' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/guest-header.png" > /dev/null

step "Open login" "Choose Log in; /auth/login opens. Choose the Skippit logo; the home page opens."
pw.sh run-code "async page => {
  await page.getByRole('banner').getByRole('link', { name: 'Log in' }).click();
  await page.waitForURL('**/auth/login');
  await page.getByRole('banner').getByRole('link', { name: 'Skippit' }).click();
  await page.waitForURL('$WEB/');
  await page.getByRole('banner').getByRole('button', { name: 'Sign up' }).waitFor();
}" > /dev/null

step "Open sign-up" "Choose Sign up; the Join Skippit dialog offers the traveller and skipper choices. Close it; the dialog is gone and the header stays."
pw.sh run-code "async page => {
  $ready
  await page.getByRole('banner').getByRole('button', { name: 'Sign up' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Join Skippit' }).waitFor();
  const choices = JSON.stringify(await dialog.getByRole('link').evaluateAll(els => els.map(e => e.getAttribute('href'))));
  if (choices !== JSON.stringify(['/auth/register/user', '/auth/register/skipper', '/auth/login'])) throw new Error('sign-up links: ' + choices);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/sign-up-dialog.png" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('banner').getByRole('button', { name: 'Sign up' }).waitFor();
}" > /dev/null

step "Guest become skipper" "Choose Become a skipper as a visitor; skipper registration opens."
pw.sh run-code "async page => {
  await page.getByRole('banner').getByRole('link', { name: 'Become a skipper' }).click();
  await page.waitForURL('**/auth/register/skipper');
}" > /dev/null

step "Switch language" "After a language change the header keeps guest links hidden while the session refreshes."
signin.sh "$user" /
pw.sh run-code "async page => {
  const banner = page.getByRole('banner');
  let resume;
  const hold = new Promise(resolve => { resume = resolve; });
  await page.route('**/authentication/refresh', async route => { await hold; await route.continue(); });
  try {
    const refresh = page.waitForRequest('**/authentication/refresh');
    await banner.getByRole('link', { name: 'Ελληνικά' }).click();
    await refresh;
    await banner.getByRole('img', { name: 'Skippit' }).waitFor();
    await page.screenshot({path: '$EVIDENCE/session-pending.png'});
    if (await banner.locator('a[href$=\"/auth/login\"]').isVisible()) throw new Error('guest login flashed during refresh');
  } finally { resume(); }
  await page.getByRole('button', { name: 'Άνοιγμα μενού λογαριασμού' }).waitFor();
  await page.unrouteAll();
  await banner.getByRole('link', { name: 'English' }).click();
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null

step "User menu" "A traveller signs in; the header shows the account menu and a Become a skipper button, no Log in, Sign up or business navigation, and the menu lists Messages, Trips, Settings and Log out."
signin.sh "$user" /
pw.sh run-code "async page => {
  $ready
  const banner = page.getByRole('banner');
  if (await banner.getByRole('link', { name: 'Log in' }).count() || await banner.getByRole('button', { name: 'Sign up' }).count()) throw new Error('a signed-in header shows Log in or Sign up');
  if (await banner.getByRole('navigation').count()) throw new Error('a traveller sees business navigation');
  await banner.getByRole('button', { name: 'Become a skipper' }).waitFor();
  $openMenu
  if (items !== JSON.stringify(['Messages /messages', 'Trips /trips', 'Settings /settings', 'Log out null'])) throw new Error('traveller menu: ' + items);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/user-menu.png" > /dev/null

step "Open Settings from the menu" "Choose Settings in the menu; /settings opens."
pw.sh run-code "async page => {
  await page.getByRole('menuitem', { name: 'Settings' }).click();
  await page.waitForURL('**/settings');
  await page.getByRole('link', { name: /Personal & Security/ }).waitFor();
}" > /dev/null

step "Log out on a private page" "On /settings choose Log out; the server revokes the session, the logout key is set in local storage and the home page opens signed out."
pw.sh run-code "async page => {
  $ready
  await page.getByRole('button', { name: 'Open account menu' }).click();
  const revoked = page.waitForResponse(r => r.url().includes('/authentication/revoke'));
  await page.getByRole('menuitem', { name: 'Log out' }).click();
  const response = await revoked;
  if (response.status() >= 400) throw new Error('revoke answered ' + response.status());
  await page.waitForURL('$WEB/');
  await page.getByRole('banner').getByRole('button', { name: 'Sign up' }).waitFor();
  if (!(await page.evaluate(() => window.localStorage.getItem('logout')))) throw new Error('the logout key is not in local storage');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/logged-out-home.png" > /dev/null

step "Log out on a public page" "Sign in on /legal/terms and choose Log out; the revoke call succeeds, the page stays /legal/terms and the header shows Log in and Sign up."
signin.sh "$user" /legal/terms
pw.sh run-code "async page => {
  $ready
  await page.getByRole('button', { name: 'Open account menu' }).click();
  const revoked = page.waitForResponse(r => r.url().includes('/authentication/revoke'));
  await page.getByRole('menuitem', { name: 'Log out' }).click();
  const response = await revoked;
  if (response.status() >= 400) throw new Error('revoke answered ' + response.status());
  await page.getByRole('banner').getByRole('button', { name: 'Sign up' }).waitFor();
  await page.getByRole('banner').getByRole('link', { name: 'Log in' }).waitFor();
  if (await page.evaluate(() => window.location.pathname) !== '/legal/terms') throw new Error('logout left the public page');
}" > /dev/null

step "Log out when revoke fails" "Sign in and choose Log out while the revoke call fails; the header is signed out and a notification says the server could not end the session."
signin.sh "$user" /legal/terms
pw.sh run-code "async page => {
  $ready
  await page.route('**/authentication/revoke', route => route.abort());
  try {
    await page.getByRole('button', { name: 'Open account menu' }).click();
    await page.getByRole('menuitem', { name: 'Log out' }).click();
    await page.getByText(/You are logged out on this device, but the server could not end your session/).waitFor();
    await page.getByRole('banner').getByRole('button', { name: 'Sign up' }).waitFor();
  } finally {
    await page.unroute('**/authentication/revoke');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/revoke-failed.png" > /dev/null

step "Become a skipper as traveller" "Sign in as a traveller and choose Become a skipper in the header; a draft listing is created and its wizard opens."
signin.sh "$owner" /
pw.sh run-code "async page => {
  $ready
  const created = page.waitForResponse(r => r.url().includes('/api/business/listings/skippers') && r.request().method() === 'POST');
  await page.getByRole('banner').getByRole('button', { name: 'Become a skipper' }).click();
  const response = await created;
  if (response.status() >= 400) throw new Error('creating the draft answered ' + response.status());
  await page.waitForURL('**/listing/crew/*/personal');
}" > /dev/null
api.sh --as "$owner" GET "/api/business/listings/skippers?size=100" | jq -e '.content | length == 1' > /dev/null

step "Business navigation" "A business account opens /business/bookings; the header links Dashboard, Messages, Listings and Bookings with Bookings marked current and has no Become a skipper entry."
signin.sh "$business" /business/bookings
pw.sh run-code "async page => {
  $ready
  const nav = page.getByRole('banner').getByRole('navigation');
  await nav.waitFor();
  const links = JSON.stringify(await nav.getByRole('link').evaluateAll(els => els.map(e => e.getAttribute('aria-label') + ' ' + e.getAttribute('href') + ' ' + e.getAttribute('aria-current'))));
  const expected = ['Dashboard /business/dashboard null', 'Messages /business/messages null', 'Listings /business/listings null', 'Bookings /business/bookings page'];
  if (links !== JSON.stringify(expected)) throw new Error('business navigation: ' + links);
  if (await page.getByRole('banner').getByText('Become a skipper').count()) throw new Error('a business account sees Become a skipper');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/business-navigation.png" > /dev/null

step "Business navigation on a phone" "On a 375 px wide screen, the business header shows only the whale mark as its home link, and the account menu ends inside the screen."
pw.sh run-code "async page => {
  const size = page.viewportSize() || { width: 1280, height: 720 };
  await page.setViewportSize({ width: 375, height: 700 });
  try {
    const banner = page.getByRole('banner');
    const logo = banner.getByRole('img', { name: 'Skippit' });
    if ((await logo.count()) !== 1) throw new Error('phone business header shows ' + (await logo.count()) + ' logo images');
    if (!(await logo.evaluate(img => img.complete && img.naturalWidth > 0 && img.getAttribute('src').endsWith('/img/logo-mark.svg')))) throw new Error('the phone business header does not show the whale mark');
    const menu = await banner.getByRole('button', { name: 'Open account menu' }).boundingBox();
    const menuRight = menu.x + menu.width;
    if (menuRight > 375) throw new Error('the account menu ends at ' + Math.round(menuRight) + ' px on a 375 px screen');
    await page.screenshot({ path: '$EVIDENCE/business-navigation-phone.png' });
  } finally {
    await page.setViewportSize(size);
  }
  await page.getByRole('banner').getByRole('img', { name: 'Skippit' }).and(page.locator('[src$=\"/img/logo.svg\"]')).waitFor();
}" > /dev/null

step "Business navigation link" "Choose Messages in the business navigation; /business/messages opens and Messages becomes the current page."
pw.sh run-code "async page => {
  await page.getByRole('banner').getByRole('link', { name: 'Messages' }).click();
  await page.waitForURL('**/business/messages');
  await page.locator('header nav a[aria-label=\"Messages\"][aria-current=\"page\"]').waitFor();
  await page.locator('header nav a[aria-label=\"Bookings\"]:not([aria-current])').waitFor();
}" > /dev/null

step "Business account on the home page" "The business account opens /; the header has no business navigation and the menu starts with Dashboard."
pw.sh run-code "async page => {
  await page.goto('$WEB/');
  $ready
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  if (await page.getByRole('banner').getByRole('navigation').count()) throw new Error('business navigation shows outside business view');
  if (await page.getByRole('banner').getByText('Become a skipper').count()) throw new Error('a business account sees Become a skipper');
  $openMenu
  if (items !== JSON.stringify(['Dashboard /business/dashboard', 'Messages /messages', 'Trips /trips', 'Settings /settings', 'Log out null'])) throw new Error('business menu: ' + items);
}" > /dev/null

step "Admin menu" "An admin opens /; the menu starts with Admin panel and has no Dashboard."
signin.sh "$admin" /
pw.sh run-code "async page => {
  $ready
  $openMenu
  if (items !== JSON.stringify(['Admin panel /admin', 'Messages /messages', 'Trips /trips', 'Settings /settings', 'Log out null'])) throw new Error('admin menu: ' + items);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/admin-menu.png" > /dev/null

step "Open admin panel" "Choose Admin panel in the menu; /admin opens."
pw.sh run-code "async page => {
  await page.getByRole('menuitem', { name: 'Admin panel' }).click();
  await page.waitForURL('**/admin');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null
