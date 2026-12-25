# Use the admin dashboard to read each yacht connection's health, download and reprocess its catalogue, retry failed downloads, inspect supplier records, delete Nausys availabilities and move between admin pages.
# touches: src/components/layout/cms/aside-cms.tsx src/components/layout/cms/layout-cms.tsx src/hooks/cms/use-nausys-delete-availabilities.ts src/hooks/cms/use-connection-health.ts src/components/cms/connection-health.tsx src/pages/admin/index.tsx
# covers: /admin
# shares: nausys: the Nausys catalogue copy, its download log and the availability dates of the Nausys yachts
# expects: the dashboard shows a card per yacht connection with its name, provider, health facts, warnings and its buttons (index.tsx: CmsDashboard; connection-health.tsx: ConnectionHealth) -> Open dashboard
# expects: the facts show the last download, the last complete download, supplier yachts, listings, searchable without dates, missing availability among searchable listings, excluded by closed markets and the open place reviews with a link to the reviews (connection-health.tsx: ConnectionHealth) -> Open dashboard
# expects: the admin layout shows the header, the title, the footer and the Admin navigation with a link to every admin page, Place reviews after Places (layout-cms.tsx: LayoutCms; aside-cms.tsx: AsideCms) -> Open dashboard
# expects: on a wide screen the admin layout takes the whole width, with the Admin navigation at the left edge of the page and the content filling the rest (layout-cms.tsx: LayoutCms; aside-cms.tsx: AsideCms) -> Full width layout
# expects: a connection that never downloaded shows its download times as never (connection-health.tsx: ConnectionHealth) -> Never downloaded
# expects: Sync now posts a sync import and the card shows the new run (connection-health.tsx: ConnectionHealth; use-connection-health.ts: useConnectionHealth, importAs) -> Sync now
# expects: Read availability posts an occupancy read and the card shows the run (use-connection-health.ts: useConnectionHealth) -> Read availability
# expects: Reprocess stored copy posts a reprocess and the new runs are marked REPROCESS (use-connection-health.ts: useConnectionHealth) -> Reprocess
# expects: a failed download shows its failure in the Downloads table with Retry and Accept loss, and the warning above (connection-health.tsx: ConnectionHealth) -> Failed scope
# expects: Accept loss (the admin connections acceptLoss button) on a failed download asks first, then marks its loss as accepted (connection-health.tsx: ConnectionHealth; use-connection-health.ts: useConnectionHealth) -> Accept loss
# expects: Retry (the admin connections retry button) downloads the scope again and clears its failure once the supplier answers (connection-health.tsx: ConnectionHealth; use-connection-health.ts: useConnectionHealth) -> Retry scope
# expects: an action the backend fails shows The action failed. Please try again. (use-connection-health.ts: run) -> Failed action
# expects: an outcome button lists the supplier records of that outcome with their detail and Supplier data, an action reloads the open list, and pressing it again hides them (connection-health.tsx: Records, ConnectionHealth; use-connection-health.ts: run) -> Outcome records
# expects: Import once shows for a connection that can import (connection-health.tsx: ConnectionHealth) -> Open dashboard
# expects: Delete availabilities asks for confirmation, and cancelling it deletes nothing (index.tsx: onDeleteAvailabilities) -> Cancel delete availabilities
# expects: Delete availabilities shows once on the dashboard, outside the connection cards, while a Nausys connection exists (index.tsx: CmsDashboard) -> Open dashboard
# expects: confirming Delete availabilities removes the availability dates of Nausys yachts and reloads the connection health (index.tsx: onDeleteAvailabilities, useNausysDeleteAvailabilities; use-nausys-delete-availabilities.ts: useNausysDeleteAvailabilities) -> Delete availabilities
# expects: choosing an aside link opens that page and marks the link as the current page (aside-cms.tsx: AsideCms) -> Aside navigation

admin=verify-admin-content-connections-admin@example.com
nausys_dates="select count(*) from skp_availability_date d join skp_availability a on a.id = d.availability_fk where a.product_fk = (select y.id from skp_external_ref r join skp_yacht y on y.vessel_fk = r.vessel_fk and y.is_current where r.kind = 'VESSEL' and r.external_key = '4001' order by r.id limit 1)"
has_dates() { test "$(db.sh "$nausys_dates")" -gt 0; }
no_dates() { test "$(db.sh "$nausys_dates")" -eq 0; }
card='page.getByRole("main").locator("section").filter({ has: page.getByRole("heading", { name: "Nausys", exact: true }) })'
frames='await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));'
sync_all() { api.sh --as "$admin" POST "/api/admin/yacht-connections/$connection/imports" '{"mode":"SYNC","manager":"SKIPPIT"}' > /dev/null; }
health() { api.sh --as "$admin" GET "/api/admin/yacht-connections/$connection/health"; }
newest_run() { health | jq -c '.runs[0]'; }
catalogue_calls() { nausys-stub.sh get stub/calls | jq '[to_entries[] | select(.key | startswith("catalogue/")) | .value] | add // 0'; }
occupancy_calls() { nausys-stub.sh get stub/calls | jq '[to_entries[] | select(.key | startswith("yachtReservation/v6/occupancy/")) | .value] | add // 0'; }
more_occupancy() { test "$(occupancy_calls)" -gt "$1"; }
newer_run() { test "$(newest_run | jq .id)" -gt "$1"; }

cleanup() {
  nausys-stub.sh post reset > /dev/null || true
  sync_all || true
}

account.sh create "$admin" admin Verify Admin > /dev/null
connection=$(api.sh --as "$admin" GET /api/admin/yacht-connections | jq -er 'first(.[] | select(.provider == "NAUSYS")) | .id')
nausys-stub.sh post reset > /dev/null
sync_all

step "Open dashboard" "Open /admin; the header, the Dashboard title, the footer and the Admin navigation with links to all 16 admin pages show, and the Nausys card shows its provider, the health facts and warnings of the backend, the open reviews linking to the place reviews, and the buttons Sync now, Import once, Read availability, Reprocess stored copy; Delete availabilities shows once, above the cards."
signin.sh "$admin" /admin
health > "$EVIDENCE/health.json"
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  const card = $card;
  await card.waitFor();
  await main.getByRole('heading', { level: 1, name: 'Dashboard', exact: true }).waitFor();
  await card.getByText('NAUSYS · Active', { exact: true }).waitFor();
  for (const name of ['Sync now', 'Import once', 'Read availability', 'Reprocess stored copy']) await card.getByRole('button', { name, exact: true }).waitFor();
  if (await main.getByRole('button', { name: 'Delete availabilities', exact: true }).count() !== 1) throw new Error('Delete availabilities is not shown once');
  if (await card.getByRole('button', { name: 'Delete availabilities', exact: true }).count() !== 0) throw new Error('Delete availabilities sits inside the card');
  const health = $(cat "$EVIDENCE/health.json");
  const fact = async label => (await card.locator('dt', { hasText: label }).first().locator('xpath=following-sibling::dd').first().textContent()).trim();
  const expected = [['Supplier yachts', health.supplierYachts], ['Listings', health.listings], ['Searchable without dates', health.searchable], ['Searchable listings missing availability', (health.staleListings ?? 0) + ' / ' + (health.searchable ?? 0)], ['Excluded by closed markets', health.outcomes.CLOSED_MARKET], ['Open place reviews', health.openReviews]];
  for (const [label, value] of expected) if (await fact(label) !== String(value ?? 0)) throw new Error(label + ' shows ' + await fact(label) + ', not ' + value);
  await card.locator('dt', { hasText: 'Last download' }).first().waitFor();
  await card.locator('dt', { hasText: 'Last complete download' }).waitFor();
  for (const warning of health.warnings) await card.getByText(warning, { exact: true }).waitFor();
  const reviews = await card.locator('dd a').getAttribute('href');
  if (reviews !== '/admin/place-reviews') throw new Error('reviews link ' + reviews);
  if (await page.title() !== 'Dashboard') throw new Error('title ' + await page.title());
  await page.getByRole('banner').getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('contentinfo').getByText('Skippit Ltd.').waitFor();
  const links = await page.getByRole('navigation', { name: 'Admin', exact: true }).getByRole('link').evaluateAll(a => a.map(l => l.textContent + ' ' + l.getAttribute('href')));
  const names = ['Dashboard /admin', 'Languages /admin/languages', 'Countries /admin/countries', 'Places /admin/places', 'Place reviews /admin/place-reviews', 'Qualifications /admin/qualifications', 'Tags /admin/tags', 'Users /admin/users', 'Bookings /admin/bookings', 'Payouts /admin/payouts', 'Skippers /admin/listings/skippers', 'Yacht reviews /admin/yacht-reviews', 'Owner access /admin/yacht-grants', 'Email templates /admin/email/templates', 'Newsletter /admin/newsletter', 'Settings /admin/settings'];
  if (JSON.stringify(links) !== JSON.stringify(names)) throw new Error('aside links: ' + JSON.stringify(links));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/dashboard.png" > /dev/null

step "Full width layout" "At a 1920 px wide window, the Admin navigation starts at the left edge of the page and the dashboard content reaches past the 1240 px page width to near the right edge."
pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  try {
    const nav = await page.getByRole('navigation', { name: 'Admin', exact: true }).boundingBox();
    if (!nav || nav.x !== 0) throw new Error('Admin navigation starts at x=' + nav?.x);
    const title = await $card.boundingBox();
    if (!title || title.x + title.width < 1800) throw new Error('content ends at x=' + (title && title.x + title.width));
    await page.screenshot({ path: '$EVIDENCE/dashboard-wide.png' });
  } finally {
    await page.setViewportSize({ width: 1280, height: 800 });
  }
}" > /dev/null

step "Never downloaded" "With the health answered as never downloaded, the card shows never for the last download and the last complete download."
pw.sh run-code "async page => {
  await page.route('**/api/admin/yacht-connections/*/health', async route => {
    const response = await route.fetch();
    const body = await response.json();
    await route.fulfill({ response, json: { ...body, lastAttemptAt: null, lastCompleteAt: null } });
  });
  try {
    await page.reload();
    const card = $card;
    for (const label of ['Last download', 'Last complete download']) {
      const value = card.locator('dt', { hasText: new RegExp('^' + label + '\$') }).locator('xpath=following-sibling::dd');
      await value.waitFor();
      if ((await value.textContent()).trim() !== 'never') throw new Error(label + ' shows ' + await value.textContent());
    }
  } finally {
    await page.unroute('**/api/admin/yacht-connections/*/health');
  }
  await page.reload();
  await $card.getByRole('button', { name: 'Sync now', exact: true }).waitFor();
}" > /dev/null

step "Sync now" "Choose Sync now; a sync import with mode SYNC is posted for the connection, the backend logs new runs, and the card's Recent runs list the newest one as a MANUAL run."
before=$(newest_run | jq .id)
pw.sh run-code "async page => {
  const card = $card;
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/api/admin/yacht-connections/$connection/imports'));
  await card.getByRole('button', { name: 'Sync now', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('import answered ' + response.status());
  const body = response.request().postDataJSON();
  if (body.mode !== 'SYNC' || body.manager !== 'SKIPPIT') throw new Error('import body ' + JSON.stringify(body));
}" > /dev/null
wait_for 15 newer_run "$before"
run=$(newest_run)
pw.sh run-code "async page => {
  const card = $card;
  await card.getByText('Recent runs', { exact: true }).click();
  await card.getByText('$(jq -r '"\(.kind) \(.scope) (MANUAL): \(.outcome)"' <<< "$run")').first().waitFor();
}" > /dev/null

step "Read availability" "Choose Read availability; an occupancy read is posted and Nausys gets new occupancy calls."
before=$(occupancy_calls)
pw.sh run-code "async page => {
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/api/admin/yacht-connections/$connection/occupancy'));
  await $card.getByRole('button', { name: 'Read availability', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('occupancy answered ' + response.status());
}" > /dev/null
wait_for 15 more_occupancy "$before"

step "Reprocess" "Choose Reprocess stored copy; the new runs are marked REPROCESS and Nausys gets no catalogue call."
before=$(newest_run | jq .id)
calls=$(catalogue_calls)
pw.sh run-code "async page => {
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/api/admin/yacht-connections/$connection/reprocess'));
  await $card.getByRole('button', { name: 'Reprocess stored copy', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('reprocess answered ' + response.status());
}" > /dev/null
wait_for 15 newer_run "$before"
newest_run | jq -e '.trigger == "REPROCESS"' > /dev/null
test "$(catalogue_calls)" = "$calls"

step "Failed scope" "Nausys refuses the fleet of company 1001 and Sync now runs; the Downloads table shows the failure on FLEET 1001 with Retry and Accept loss, the card warns about it, and the other scopes show none."
nausys-stub.sh post fail/catalogue/v6/yachts/1001 > /dev/null
pw.sh run-code "async page => {
  const card = $card;
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/api/admin/yacht-connections/$connection/imports'));
  await card.getByRole('button', { name: 'Sync now', exact: true }).click();
  await answered;
  const row = card.getByRole('row').filter({ has: page.getByRole('cell', { name: 'FLEET 1001', exact: true }) });
  await row.getByRole('button', { name: 'Retry', exact: true }).waitFor();
  await row.getByRole('button', { name: 'Accept loss', exact: true }).waitFor();
  if (!(await row.getByRole('cell').nth(3).textContent()).trim()) throw new Error('the failed scope shows no failure');
  await card.getByText(/^FLEET 1001 failed/).waitFor();
  const other = card.getByRole('row').filter({ has: page.getByRole('cell', { name: 'FLEET 1002', exact: true }) });
  if (await other.getByRole('button', { name: 'Retry', exact: true }).count()) throw new Error('a healthy scope offers Retry');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/failed-scope.png" > /dev/null

step "Accept loss" "Choose Accept loss on the failed scope and confirm the question; the backend marks its loss accepted and the row says so, without the button."
pw.sh run-code "async page => {
  const card = $card;
  const row = card.getByRole('row').filter({ has: page.getByRole('cell', { name: 'FLEET 1001', exact: true }) });
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().includes('/accept-loss'));
  await row.getByRole('button', { name: 'Accept loss', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByText('Let the next download of this part replace the stored copy', { exact: false }).waitFor();
  await dialog.getByRole('button', { name: 'Confirm', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('accept loss answered ' + response.status());
  await row.getByText('Loss accepted for the next download', { exact: true }).waitFor();
  if (await row.getByRole('button', { name: 'Accept loss', exact: true }).count()) throw new Error('Accept loss still offered');
}" > /dev/null
health | jq -e '.scopes[] | select(.kind == "FLEET" and .scope == "1001") | .acceptLoss' > /dev/null

step "Retry scope" "With Nausys answering again, choose Retry on the failed scope; its failure and the warning go away and the row offers no buttons."
nausys-stub.sh post pass/catalogue/v6/yachts/1001 > /dev/null
pw.sh run-code "async page => {
  const card = $card;
  const row = card.getByRole('row').filter({ has: page.getByRole('cell', { name: 'FLEET 1001', exact: true }) });
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/retry'));
  await row.getByRole('button', { name: 'Retry', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('retry answered ' + response.status());
  await row.getByRole('button', { name: 'Retry', exact: true }).waitFor({ state: 'detached' });
  await card.getByText(/^FLEET 1001 failed/).waitFor({ state: 'detached' });
}" > /dev/null
health | jq -e 'all(.scopes[]; has("failure") | not)' > /dev/null

step "Failed action" "With the backend failing the import, choose Sync now; the toast says The action failed. Please try again. and the card stays."
pw.sh run-code "async page => {
  const card = $card;
  await page.route('**/api/admin/yacht-connections/*/imports', route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }));
  try {
    await card.getByRole('button', { name: 'Sync now', exact: true }).click();
    await page.getByRole('alert').filter({ hasText: 'The action failed. Please try again.' }).waitFor();
  } finally {
    await page.unroute('**/api/admin/yacht-connections/*/imports');
  }
  await card.getByRole('button', { name: 'Sync now', exact: true }).waitFor();
}" > /dev/null

step "Outcome records" "Choose the PARTIAL outcome button; the supplier record of Stub Patchwork lists with its detail, and Supplier data opens its stored copy. Reprocess stored copy reloads the open list. Choosing the button again hides the list."
pw.sh run-code "async page => {
  const card = $card;
  const button = card.getByRole('button', { name: /^PARTIAL: \d+\$/ });
  await button.click();
  await button.and(page.locator('[aria-pressed=true]')).waitFor();
  const record = card.getByRole('listitem').filter({ hasText: 'Yacht 4007' });
  await record.waitFor();
  if (!/USD/.test(await record.innerText())) throw new Error('the record shows no detail: ' + await record.innerText());
  await record.getByText('Supplier data', { exact: true }).click();
  await record.locator('pre').filter({ hasText: 'Stub Patchwork' }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/records.png' });
  const reloaded = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/reprocess'))
    .then(() => page.waitForResponse(r => r.request().method() === 'GET' && r.url().includes('/api/admin/yacht-connections/$connection/records')));
  await card.getByRole('button', { name: 'Reprocess stored copy', exact: true }).click();
  await reloaded;
  await record.waitFor();
  await button.click();
  await record.waitFor({ state: 'detached' });
}" > /dev/null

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
    $frames
  } finally {
    page.off('request', count);
  }
  if (deletes) throw new Error('cancelling sent ' + deletes + ' DELETE requests');
}" > /dev/null
has_dates

step "Delete availabilities" "Choose Delete availabilities and Confirm; the Nausys yacht keeps no availability dates and the connection health loads again; a Sync now brings them back."
pw.sh run-code "async page => {
  const answered = page.waitForResponse(r => r.request().method() === 'DELETE' && r.url().endsWith('/api/admin/nausys/availabilities'));
  const reloaded = answered.then(() => page.waitForResponse(r => r.request().method() === 'GET' && r.url().endsWith('/api/admin/yacht-connections/$connection/health')));
  await page.getByRole('button', { name: 'Delete availabilities' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('DELETE answered ' + response.status());
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await reloaded;
}" > /dev/null
wait_for 15 no_dates
pw.sh run-code "async page => {
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/api/admin/yacht-connections/$connection/imports'));
  await $card.getByRole('button', { name: 'Sync now', exact: true }).click();
  await answered;
}" > /dev/null
wait_for 20 has_dates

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
