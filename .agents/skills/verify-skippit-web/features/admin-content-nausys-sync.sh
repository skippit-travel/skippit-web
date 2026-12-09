# Use the admin dashboard to sync the Nausys commons and yachts, delete Nausys availabilities and move between admin pages.
# touches: src/components/cms/general/cms-dashboard-paper.tsx src/components/layout/cms/aside-cms.tsx src/components/layout/cms/layout-cms.tsx src/hooks/cms/use-nausys-delete-availabilities.ts src/hooks/cms/use-nausys-sync.ts src/pages/admin/index.tsx
# covers: /admin
# shares: nausys: the Nausys sync log and the availability dates of the Nausys yacht
# expects: the dashboard shows a paper per sync with its title, Sync Now buttons and the Delete availabilities button (index.tsx: CmsDashboard; cms-dashboard-paper.tsx: CmsDashboardPaper) -> Open dashboard
# expects: the last sync times show as dd/MM/yyyy h:mm am or pm (use-nausys-sync.ts: useNausysSync, handleSynced) -> Open dashboard
# expects: a sync that never ran shows "Never synced" (use-nausys-sync.ts: handleSynced) -> Never synced
# expects: the admin layout shows the header, the Skippit title, the footer and the aside with a link to every admin page (layout-cms.tsx: LayoutCms; aside-cms.tsx: AsideCms) -> Open dashboard
# expects: choosing an aside link opens that page and marks the link active (aside-cms.tsx: AsideCms) -> Aside navigation
# expects: Sync Now of the commons posts the sync and refreshes its last sync time (index.tsx: doCommonsSync; use-nausys-sync.ts: doSync, useNausysSync) -> Sync commons
# expects: Sync Now of the yachts posts the sync and refreshes its last sync time (index.tsx: doYachtsSYnc; use-nausys-sync.ts: doSync, useNausysSync) -> Sync yachts
# expects: Delete availabilities removes the availability dates of Nausys yachts (index.tsx: useNausysDeleteAvailabilities; use-nausys-delete-availabilities.ts: useNausysDeleteAvailabilities) -> Delete availabilities

admin=verify-admin-content-nausys-sync-admin@example.com
nausys_dates="select count(*) from skp_availability_date d join skp_availability a on a.id = d.availability_fk join skp_product p on p.id = a.product_fk where p.external_source_id = '4001'"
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

step "Open dashboard" "Open /admin; the header, title, footer and the aside links to all 13 admin pages show, both sync papers show a last sync time, and Sync Now and Delete availabilities are offered."
signin.sh "$admin" /admin
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  await main.getByRole('heading', { name: 'Nausys commons last sync' }).waitFor();
  await main.getByRole('heading', { name: 'Nausys yachts last sync' }).waitFor();
  if (await main.getByRole('button', { name: 'Sync Now' }).count() !== 2) throw new Error('expected two Sync Now buttons');
  await main.getByRole('button', { name: 'Delete availabilities' }).waitFor();
  const times = await main.locator('span').allTextContents();
  const pattern = /^\d{2}\/\d{2}\/\d{4} \d{1,2}:\d{2} (am|pm)$/;
  if (times.filter(t => pattern.test(t)).length !== 2) throw new Error('last sync times: ' + JSON.stringify(times));
  if (await page.title() !== 'Skippit') throw new Error('title ' + await page.title());
  await page.getByRole('banner').getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('contentinfo').getByText('Skippit Ltd.').waitFor();
  const links = await page.getByRole('complementary').getByRole('link').evaluateAll(a => a.map(l => l.textContent + ' ' + l.getAttribute('href')));
  const expected = ['Languages /admin/languages', 'Countries /admin/countries', 'Regions /admin/regions', 'Locations /admin/locations', 'Areas /admin/areas', 'Area Groups /admin/area-groups', 'Qualifications /admin/qualifications', 'Tags /admin/tags', 'Users /admin/users', 'Email templates /admin/email/templates', 'Skippers /admin/listings/skippers', 'Newsletter /admin/newsletter', 'Settings /admin/settings'];
  if (JSON.stringify(links) !== JSON.stringify(expected)) throw new Error('aside links: ' + JSON.stringify(links));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/dashboard.png" > /dev/null

step "Never synced" "With the sync times answered as never run, both papers show Never synced."
pw.sh run-code "async page => {
  await page.route('**/api/admin/nausys/sync', route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ commons: null, yachts: '' }) }));
  await page.reload();
  await page.getByRole('main').getByText('Never synced', { exact: true }).first().waitFor();
  if (await page.getByRole('main').getByText('Never synced', { exact: true }).count() !== 2) throw new Error('expected two Never synced');
  await page.unroute('**/api/admin/nausys/sync');
  await page.reload();
  await page.getByRole('main').getByText(/^\d{2}\/\d{2}\/\d{4} \d{1,2}:\d{2} (am|pm)$/).first().waitFor();
}" > /dev/null

step "Sync commons" "Choose Sync Now under the commons; the backend logs a new commons sync and the paper shows its time."
before=$(sync_rows COMMONS)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys commons last sync' }).locator('xpath=..').getByRole('button', { name: 'Sync Now' }).click();
}" > /dev/null
wait_for 15 more_rows COMMONS "$before" > /dev/null
expected=$(shown commons)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys commons last sync' }).locator('xpath=..').getByText('$expected', { exact: true }).waitFor();
}" > /dev/null

step "Sync yachts" "Choose Sync Now under the yachts; the backend logs a new yachts sync and the paper shows its time."
before=$(sync_rows YACHTS)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys yachts last sync' }).locator('xpath=..').getByRole('button', { name: 'Sync Now' }).click();
}" > /dev/null
wait_for 15 more_rows YACHTS "$before" > /dev/null
expected=$(shown yachts)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys yachts last sync' }).locator('xpath=..').getByText('$expected', { exact: true }).waitFor();
}" > /dev/null

step "Delete availabilities" "Choose Delete availabilities; the Nausys yacht keeps no availability dates; a yachts sync brings them back."
has_dates
pw.sh run-code "async page => {
  const answered = page.waitForResponse(r => r.request().method() === 'DELETE' && r.url().endsWith('/api/admin/nausys/availabilities'));
  await page.getByRole('button', { name: 'Delete availabilities' }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('DELETE answered ' + response.status());
}" > /dev/null
wait_for 15 no_dates
before=$(sync_rows YACHTS)
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Nausys yachts last sync' }).locator('xpath=..').getByRole('button', { name: 'Sync Now' }).click();
}" > /dev/null
wait_for 15 more_rows YACHTS "$before" > /dev/null
wait_for 15 has_dates > /dev/null

step "Aside navigation" "Choose Settings in the aside; /admin/settings opens and the Settings link is active while Languages is not."
pw.sh run-code "async page => {
  await page.getByRole('complementary').getByRole('link', { name: 'Settings' }).click();
  await page.waitForURL('**/admin/settings');
  await page.getByRole('button', { name: 'Save' }).waitFor();
  const aside = page.getByRole('complementary');
  const classes = async name => (await aside.getByRole('link', { name, exact: true }).getAttribute('class')) ?? '';
  if (!(await classes('Settings')).split(' ').includes('active')) throw new Error('Settings is not active');
  if ((await classes('Languages')).split(' ').includes('active')) throw new Error('Languages is active');
}" > /dev/null
