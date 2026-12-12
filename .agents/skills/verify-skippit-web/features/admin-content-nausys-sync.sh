# Use the admin dashboard to sync the Nausys commons and yachts, delete Nausys availabilities and move between admin pages.
# touches: src/components/layout/cms/aside-cms.tsx src/components/layout/cms/layout-cms.tsx src/hooks/cms/use-nausys-delete-availabilities.ts src/hooks/cms/use-nausys-sync.ts src/pages/admin/index.tsx
# covers: /admin
# shares: nausys: the Nausys sync log and the availability dates of the Nausys yacht
# expects: the dashboard shows a card per sync with its title, Sync now buttons and the Delete availabilities button (index.tsx: CmsDashboard, SyncCard, lastSync) -> Open dashboard
# expects: the last sync times show as "Last synced: dd/MM/yyyy h:mm am or pm" (use-nausys-sync.ts: useNausysSync, handleSynced, lastSync) -> Open dashboard
# expects: a sync that never ran shows "Last synced: never" (use-nausys-sync.ts: handleSynced) -> Never synced
# expects: the admin layout shows the header, the title, the footer and the Admin navigation with a link to every admin page (layout-cms.tsx: LayoutCms; aside-cms.tsx: AsideCms) -> Open dashboard
# expects: on a wide screen the admin layout takes the whole width, with the Admin navigation at the left edge of the page and the content filling the rest (layout-cms.tsx: LayoutCms; aside-cms.tsx: AsideCms) -> Full width layout
# expects: choosing an aside link opens that page and marks the link as the current page (aside-cms.tsx: AsideCms) -> Aside navigation
# expects: Sync now of the commons posts the sync and refreshes its last sync time (index.tsx: CmsDashboard; use-nausys-sync.ts: doSync, useNausysSync) -> Sync commons
# expects: Sync now of the yachts posts the sync and refreshes its last sync time (index.tsx: CmsDashboard; use-nausys-sync.ts: doSync, useNausysSync) -> Sync yachts
# expects: Sync now of the reservations posts the sync and refreshes its last sync time (index.tsx: CmsDashboard; use-nausys-sync.ts: doSync, useNausysSync) -> Sync reservations
# expects: the Sync now buttons wait while a sync runs (index.tsx: CmsDashboard) -> Failed sync
# expects: a sync that fails says so and keeps the last sync time (use-nausys-sync.ts: doSync) -> Failed sync
# expects: Delete availabilities asks for confirmation, and cancelling it deletes nothing (index.tsx: onDeleteAvailabilities) -> Cancel delete availabilities
# expects: confirming Delete availabilities removes the availability dates of Nausys yachts (index.tsx: onDeleteAvailabilities; use-nausys-delete-availabilities.ts: useNausysDeleteAvailabilities) -> Delete availabilities

admin=verify-admin-content-nausys-sync-admin@example.com
nausys_dates="select count(*) from skp_availability_date d join skp_availability a on a.id = d.availability_fk where a.product_fk = (select y.id from skp_external_ref r join skp_yacht y on y.vessel_fk = r.vessel_fk and y.is_current where r.kind = 'VESSEL' and r.external_key = '4001' order by r.id limit 1)"
sync_rows() { db.sh "select count(*) from skp_nausys_sync where type = '$1'"; }
more_rows() { test "$(sync_rows "$1")" -gt "$2"; }
has_dates() { test "$(db.sh "$nausys_dates")" -gt 0; }
no_dates() { test "$(db.sh "$nausys_dates")" -eq 0; }
shown() { date -d "$(api.sh --as "$admin" GET /api/admin/nausys/sync | jq -r ".$1")" '+%d/%m/%Y %-I:%M %P'; }

cleanup() {
  api.sh --as "$admin" POST /api/admin/nausys/sync/commons > /dev/null || true
  api.sh --as "$admin" POST /api/admin/nausys/sync/yachts > /dev/null || true
}

account.sh create "$admin" admin Verify Admin > /dev/null
api.sh --as "$admin" POST /api/admin/nausys/sync/commons > /dev/null
api.sh --as "$admin" POST /api/admin/nausys/sync/yachts > /dev/null
api.sh --as "$admin" POST /api/admin/nausys/sync/reservations > /dev/null

step "Open dashboard" "Open /admin; the header, the Dashboard title, the footer and the Admin navigation with links to all 14 admin pages show, the three sync cards show a last sync time, and Sync now and Delete availabilities are offered."
signin.sh "$admin" /admin
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  await main.getByRole('heading', { name: 'Nausys commons', exact: true }).waitFor();
  await main.getByRole('heading', { name: 'Nausys yachts', exact: true }).waitFor();
  await main.getByRole('heading', { level: 1, name: 'Dashboard', exact: true }).waitFor();
  await main.getByRole('heading', { name: 'Nausys reservations', exact: true }).waitFor();
  if (await main.getByRole('button', { name: 'Sync now' }).count() !== 3) throw new Error('expected three Sync now buttons');
  await main.getByRole('button', { name: 'Delete availabilities' }).waitFor();
  const pattern = /^Last synced: \d{2}\/\d{2}\/\d{4} \d{1,2}:\d{2} (am|pm)$/;
  await main.getByText(pattern).first().waitFor();
  const times = await main.locator('p').allTextContents();
  if (times.filter(t => pattern.test(t)).length !== 3) throw new Error('last sync times: ' + JSON.stringify(times));
  if (await page.title() !== 'Dashboard') throw new Error('title ' + await page.title());
  await page.getByRole('banner').getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('contentinfo').getByText('Skippit Ltd.').waitFor();
  const links = await page.getByRole('navigation', { name: 'Admin', exact: true }).getByRole('link').evaluateAll(a => a.map(l => l.textContent + ' ' + l.getAttribute('href')));
  const expected = ['Dashboard /admin', 'Languages /admin/languages', 'Countries /admin/countries', 'Places /admin/places', 'Qualifications /admin/qualifications', 'Tags /admin/tags', 'Users /admin/users', 'Bookings /admin/bookings', 'Payouts /admin/payouts', 'Skippers /admin/listings/skippers', 'Email templates /admin/email/templates', 'Newsletter /admin/newsletter', 'Settings /admin/settings'];
  if (JSON.stringify(links) !== JSON.stringify(expected)) throw new Error('aside links: ' + JSON.stringify(links));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/dashboard.png" > /dev/null

step "Full width layout" "At a 1920 px wide window, the Admin navigation starts at the left edge of the page and the dashboard content reaches past the 1240 px page width to near the right edge."
pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  try {
    const nav = await page.getByRole('navigation', { name: 'Admin', exact: true }).boundingBox();
    if (!nav || nav.x !== 0) throw new Error('Admin navigation starts at x=' + nav?.x);
    const title = await page.getByRole('main').getByRole('heading', { level: 1, name: 'Dashboard', exact: true }).boundingBox();
    if (!title || title.x + title.width < 1800) throw new Error('content ends at x=' + (title && title.x + title.width));
    await page.screenshot({ path: '$EVIDENCE/dashboard-wide.png' });
  } finally {
    await page.setViewportSize({ width: 1280, height: 800 });
  }
}" > /dev/null

step "Never synced" "With the sync times answered as never run, the cards show Last synced: never."
pw.sh run-code "async page => {
  const origin = await page.evaluate(() => location.origin);
  await page.route('**/api/admin/nausys/sync', route => route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': origin, 'access-control-allow-credentials': 'true' }, body: JSON.stringify({ commons: null, yachts: '', reservations: null }) }));
  try {
    await page.reload();
    await page.getByRole('main').getByText('Last synced: never', { exact: true }).first().waitFor();
    if (await page.getByRole('main').getByText('Last synced: never', { exact: true }).count() !== 3) throw new Error('expected three never synced');
  } finally {
    await page.unroute('**/api/admin/nausys/sync');
  }
  await page.reload();
  await page.getByRole('main').getByText(/^Last synced: \d{2}\//).first().waitFor();
}" > /dev/null

step "Sync commons" "Choose Sync now under the commons; the backend logs a new commons sync and the card shows its time."
before=$(sync_rows COMMONS)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys commons', exact: true }).locator('xpath=ancestor::section').getByRole('button', { name: 'Sync now' }).click();
}" > /dev/null
wait_for 15 more_rows COMMONS "$before" > /dev/null
expected=$(shown commons)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys commons', exact: true }).locator('xpath=ancestor::section').getByText('Last synced: $expected', { exact: true }).waitFor();
}" > /dev/null

step "Sync yachts" "Choose Sync now under the yachts; the backend logs a new yachts sync and the card shows its time."
before=$(sync_rows YACHTS)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys yachts', exact: true }).locator('xpath=ancestor::section').getByRole('button', { name: 'Sync now' }).click();
}" > /dev/null
wait_for 15 more_rows YACHTS "$before" > /dev/null
expected=$(shown yachts)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys yachts', exact: true }).locator('xpath=ancestor::section').getByText('Last synced: $expected', { exact: true }).waitFor();
}" > /dev/null

step "Sync reservations" "Choose Sync now under the reservations; the backend logs a new read of the reservations and the card shows its time."
before=$(sync_rows RESERVATIONS)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys reservations', exact: true }).locator('xpath=ancestor::section').getByRole('button', { name: 'Sync now' }).click();
}" > /dev/null
wait_for 15 more_rows RESERVATIONS "$before" > /dev/null
reservations_read=$(shown reservations)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys reservations', exact: true }).locator('xpath=ancestor::section').getByText('Last synced: $reservations_read', { exact: true }).waitFor();
}" > /dev/null

step "Failed sync" "With Nausys refusing the yachts sync, choose Sync now; the page says the sync failed and keeps the last sync time."
pw.sh run-code "async page => {
  let answer;
  const released = new Promise(resolve => { answer = resolve; });
  await page.route('**/api/admin/nausys/sync/yachts', async route => { await released; await route.fulfill({ status: 502, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }); });
  try {
    const card = page.getByRole('heading', { name: 'Nausys yachts', exact: true }).locator('xpath=ancestor::section');
    await card.getByRole('button', { name: 'Sync now' }).click();
    for (const button of [0, 1, 2]) await page.getByRole('button', { name: 'Sync now', disabled: true }).nth(button).waitFor();
    answer();
    await page.getByRole('alert').filter({ hasText: 'The sync with Nausys failed. Please try again.' }).waitFor();
    await card.getByText('Last synced: $expected', { exact: true }).waitFor();
  } finally {
    await page.unroute('**/api/admin/nausys/sync/yachts');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/failed-sync.png" > /dev/null

step "Cancel delete availabilities" "Choose Delete availabilities; a confirmation asks Delete all Nausys yacht availabilities?. Choose Cancel; no DELETE is sent and the Nausys yacht keeps its availability dates."
has_dates
pw.sh run-code "async page => {
  let deletes = 0;
  const count = request => { if (request.method() === 'DELETE') deletes++; };
  page.on('request', count);
  try {
    await page.getByRole('button', { name: 'Delete availabilities' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('heading', { name: 'Delete all Nausys yacht availabilities?' }).waitFor();
    await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
    await dialog.waitFor({ state: 'detached' });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  } finally {
    page.off('request', count);
  }
  if (deletes) throw new Error('cancelling sent ' + deletes + ' DELETE requests');
}" > /dev/null
has_dates

step "Delete availabilities" "Choose Delete availabilities and Confirm; the Nausys yacht keeps no availability dates; a yachts sync brings them back."
pw.sh run-code "async page => {
  const answered = page.waitForResponse(r => r.request().method() === 'DELETE' && r.url().endsWith('/api/admin/nausys/availabilities'));
  await page.getByRole('button', { name: 'Delete availabilities' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('DELETE answered ' + response.status());
  await page.getByRole('dialog').waitFor({ state: 'detached' });
}" > /dev/null
wait_for 15 no_dates
before=$(sync_rows YACHTS)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys yachts', exact: true }).locator('xpath=ancestor::section').getByRole('button', { name: 'Sync now' }).click();
}" > /dev/null
wait_for 15 more_rows YACHTS "$before" > /dev/null
wait_for 15 has_dates > /dev/null

step "Aside navigation" "Choose Settings in the Admin navigation; /admin/settings opens and the Settings link is the current page while Languages is not."
pw.sh run-code "async page => {
  const aside = page.getByRole('navigation', { name: 'Admin', exact: true });
  await aside.getByRole('link', { name: 'Settings', exact: true }).click();
  await page.waitForURL('**/admin/settings');
  await page.getByRole('button', { name: 'Save' }).waitFor();
  const current = async name => (await aside.getByRole('link', { name, exact: true }).getAttribute('aria-current')) ?? '';
  if (await current('Settings') !== 'page') throw new Error('Settings is not the current page');
  if (await current('Languages') !== '') throw new Error('Languages is the current page');
}" > /dev/null
