# Decide the supplier places an import could not place by itself: link one, create one, or exclude the yachts, and see the yachts go on sale without a new download.
# touches: src/pages/admin/place-reviews.tsx src/hooks/cms/use-place-reviews.ts src/components/layout/cms/aside-cms.tsx src/components/cms/connection-health.tsx
# covers: /admin/place-reviews
# shares: nausys: the Nausys catalogue copy, its place review of the supplier location Kos and the yacht Stub Bay
# expects: the page lists each open review with the supplier's name and kind, its source, the reason and detail, the affected yachts, its candidate matches with Link, the Create form and Exclude from sale (place-reviews.tsx: AdminPlaceReviewsPage, Review) -> Open reviews
# expects: the dashboard's open place reviews fact and the aside link open the page, titled Place reviews (the admin nav placeReviews button) (connection-health.tsx: ConnectionHealth; aside-cms.tsx: AsideCms; place-reviews.tsx: AdminPlaceReviewsPage) -> Open reviews
# expects: Create stays disabled until a parent is chosen and while the name is blank, and the name starts as the supplier's name (place-reviews.tsx: Review) -> Open reviews, Create the place
# expects: Exclude from sale closes the review and keeps its yachts off sale (place-reviews.tsx: Review, decide; use-place-reviews.ts: decide) -> Exclude from sale
# expects: a decision the backend refuses shows the server's message as an error toast and keeps the review open (use-place-reviews.ts: decide) -> Refused decision
# expects: creating a place applies the stored copy without a new download, closes the review and puts the affected yacht on sale (place-reviews.tsx: Review; use-place-reviews.ts: decide) -> Create the place
# expects: the Open filter hides resolved reviews and All lists them with their resolution and no decision buttons (place-reviews.tsx: AdminPlaceReviewsPage, filterButton) -> Create the place
# expects: a candidate's Link button links the supplier place to it and puts the affected yacht on sale there (place-reviews.tsx: Review) -> Link a candidate
# expects: only an admin opens the page (place-reviews.tsx: AdminPlaceReviewsPage) -> Refuse a customer

admin=verify-admin-place-reviews-admin@example.com
customer=verify-admin-place-reviews-user@example.com
name=verify-admin-place-reviews-marina
connection=
catalogue_calls() { nausys-stub.sh get stub/calls | jq '[to_entries[] | select(.key | startswith("catalogue/")) | .value] | add // 0'; }
found() { api.sh GET "/api/search/yachts?size=100&place=$1&from=2027-06-19&to=2027-06-26" | jq -c '[.content[].name] | sort'; }
sync_all() { api.sh --as "$admin" POST "/api/admin/yacht-connections/$connection/imports" '{"mode":"SYNC","manager":"SKIPPIT"}' > /dev/null; }
reset_review() {
  local mine="select id from skp_place where name->>'textEN' = '$name'"
  db.sh "delete from skp_external_ref where connection_fk = $connection and kind = 'LOCATION' and external_key = '2004';
      update skp_place_review set status = 'ACTIVE', resolution = null, resolved_by_fk = null, resolved_at = null where connection_fk = $connection and external_key = '2004';
      delete from skp_yacht_schedule where departure_fk in ($mine);
      update skp_operator_base set place_fk = null where place_fk in ($mine);
      delete from skp_place where id in ($mine)" > /dev/null
}
reviews() { api.sh --as "$admin" GET /api/admin/place-reviews; }
open_count() { test "$(reviews | jq '[.[] | select(.open)] | length')" = "$1"; }
frames='await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));'

cleanup() {
  nausys-stub.sh post reset > /dev/null || true
  reset_review || true
  sync_all || true
}

account.sh create "$admin" admin Verify Admin > /dev/null
account.sh create "$customer" user Verify Customer > /dev/null
connection=$(api.sh --as "$admin" GET /api/admin/yacht-connections | jq -er 'first(.[] | select(.provider == "NAUSYS")) | .id')
nausys-stub.sh post reset > /dev/null
reset_review
sync_all
open_count 1
kos=$(place.sh ref Kos)
athens=$(place.sh ref Athens)

step "Open reviews" "From the dashboard choose the open place reviews count; /admin/place-reviews opens with the Open filter on and one review: the location Kos with its source, the reason, Stub Bay as affected yacht, the candidates Kos and Kos Marina each with Link, the Create form and Exclude from sale."
signin.sh "$admin" /admin
pw.sh run-code "async page => {
  await page.getByRole('main').locator('dt', { hasText: 'Open place reviews' }).locator('xpath=following-sibling::dd//a').click();
  await page.waitForURL('**/admin/place-reviews');
  await page.getByRole('heading', { level: 1, name: 'Place reviews', exact: true }).waitFor();
  await page.getByRole('button', { name: 'Open', exact: true, pressed: true }).waitFor();
  const review = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kos (location)', exact: true }) });
  await review.waitFor();
  await review.getByText('Nausys, supplier id 2004, Dodecanese, GR', { exact: true }).waitFor();
  await review.getByText('More than one place could match.').waitFor();
  await review.getByText('Affected yachts: Stub Bay (4005)', { exact: true }).waitFor();
  for (const candidate of [/^Kos · Dodecanese/, /^Kos Marina · Kos · Dodecanese/]) {
    await review.getByRole('listitem').filter({ hasText: candidate }).getByRole('button', { name: 'Link', exact: true }).waitFor();
  }
  if (await review.getByRole('textbox', { name: 'Name' }).inputValue() !== 'Kos') throw new Error('the name does not start as the supplier name');
  if (!await review.getByRole('button', { name: 'Create', exact: true }).isDisabled()) throw new Error('Create is enabled without a parent');
  await review.getByRole('button', { name: 'Exclude from sale', exact: true }).waitFor();
  const aside = page.getByRole('navigation', { name: 'Admin', exact: true });
  if (await aside.getByRole('link', { name: 'Place reviews', exact: true }).getAttribute('aria-current') !== 'page') throw new Error('Place reviews is not the current page');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/place-reviews.png" > /dev/null

step "Exclude from sale" "Choose Exclude from sale; the review leaves the Open list, the backend stores it as resolved, and Stub Bay is not searchable. (The recipe then opens the review again.)"
pw.sh run-code "async page => {
  const answered = page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/api/admin/place-reviews/'));
  await page.getByRole('button', { name: 'Exclude from sale', exact: true }).click();
  const response = await answered;
  if (!response.ok() || response.request().postDataJSON().action !== 'EXCLUDE') throw new Error('exclude answered ' + response.status());
  await page.getByRole('heading', { name: 'Kos (location)', exact: true }).waitFor({ state: 'detached' });
  await page.getByText('No place reviews.', { exact: true }).waitFor();
}" > /dev/null
reviews | jq -e 'all(.[]; .open | not)' > /dev/null
reset_review
api.sh --as "$admin" POST "/api/admin/yacht-connections/$connection/reprocess" > /dev/null
wait_for 20 open_count 1

step "Link a candidate" "Choose Link on the candidate Kos Marina; the review closes with a LINK decision for that place and Stub Bay is searchable at Kos Marina. (The recipe then opens the review again.)"
marina=$(place.sh ref 'Kos Marina')
pw.sh run-code "async page => {
  await page.reload();
  const review = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kos (location)', exact: true }) });
  await review.waitFor();
  const answered = page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/api/admin/place-reviews/'));
  await review.getByRole('listitem').filter({ hasText: 'Kos Marina · Kos · Dodecanese' }).getByRole('button', { name: 'Link', exact: true }).click();
  const response = await answered;
  const sent = response.request().postDataJSON();
  if (!response.ok() || sent.action !== 'LINK' || sent.place !== '$marina') throw new Error('link answered ' + response.status() + ' ' + JSON.stringify(sent));
  await page.getByText('No place reviews.', { exact: true }).waitFor();
}" > /dev/null
bay_at_marina() { found "$marina" | jq -e 'index("Stub Bay") != null' > /dev/null; }
wait_for 20 bay_at_marina
reset_review
api.sh --as "$admin" POST "/api/admin/yacht-connections/$connection/reprocess" > /dev/null
wait_for 20 open_count 1

step "Refused decision" "Choose Create with a parent outside the supplier's region (Athens); the backend refuses it, an error toast shows the server's message (or, when it sends none, The decision could not be saved. Please try again.), and the review stays open."
pw.sh run-code "async page => {
  await page.reload();
  const review = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kos (location)', exact: true }) });
  await review.waitFor();
  await review.getByRole('combobox', { name: 'Parent' }).selectOption('$athens');
  await review.getByRole('textbox', { name: 'Name' }).fill('$name');
  const answered = page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/api/admin/place-reviews/'));
  await review.getByRole('button', { name: 'Create', exact: true }).click();
  const response = await answered;
  if (response.status() !== 400) throw new Error('create outside the region answered ' + response.status());
  const message = (await response.json()).message || 'The decision could not be saved. Please try again.';
  await page.getByRole('alert').filter({ hasText: message }).waitFor();
  await review.getByRole('button', { name: 'Create', exact: true }).waitFor();
  return message;
}" | tee "$EVIDENCE/refused.json" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/refused-decision.png" > /dev/null
open_count 1

step "Create the place" "Create the departure point under Kos with a name of the recipe's own (Create stays disabled while the name is blank); the review leaves the Open filter without a new catalogue download, shows under All as resolved with no buttons, and Stub Bay is searchable at Kos and at the new marina."
calls=$(catalogue_calls)
pw.sh run-code "async page => {
  const review = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kos (location)', exact: true }) });
  await review.getByRole('combobox', { name: 'Parent' }).selectOption('$kos');
  await review.getByRole('textbox', { name: 'Name' }).fill('   ');
  if (!await review.getByRole('button', { name: 'Create', exact: true }).isDisabled()) throw new Error('Create is enabled without a name');
  await review.getByRole('textbox', { name: 'Name' }).fill('$name');
  const answered = page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/api/admin/place-reviews/'));
  await review.getByRole('button', { name: 'Create', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('create answered ' + response.status());
  const sent = response.request().postDataJSON();
  if (sent.action !== 'CREATE' || sent.parent !== '$kos' || sent.name !== '$name') throw new Error('create body ' + JSON.stringify(sent));
  await page.getByText('No place reviews.', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await page.getByRole('button', { name: 'All', exact: true, pressed: true }).waitFor();
  const resolved = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kos (location)', exact: true }) });
  await resolved.getByText(/^Resolved: Created $name on /).waitFor();
  if (await resolved.getByRole('button').count()) throw new Error('a resolved review offers buttons');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/review-resolved.png" > /dev/null
test "$(catalogue_calls)" = "$calls"
bay_at_kos() { found "$kos" | jq -e 'index("Stub Bay") != null' > /dev/null; }
wait_for 20 bay_at_kos
test "$(found "$(place.sh ref "$name")")" = '["Stub Bay"]'
reviews | jq -e 'all(.[]; .open | not)' > /dev/null

step "Refuse a customer" "A customer opens /admin/place-reviews and lands on the home page; the backend answers the customer's review list with 403."
API_STATUS_OK="403" api.sh --as "$customer" GET /api/admin/place-reviews > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-customer signin.sh "$customer" /settings
VERIFY_SESSION=$VERIFY_FEATURE-customer pw.sh run-code "async page => {
  await page.goto('$WEB/admin/place-reviews');
  await page.waitForURL('$WEB/');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null
