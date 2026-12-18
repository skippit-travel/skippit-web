# Manage a business account's skipper listings: see each listing's status, hide and show an active one, and delete one.
# touches: src/components/general/status-switch.tsx src/hooks/listings/use-crew-listings.ts src/pages/business/listings/index.tsx src/components/business/crew-listing-teaser.tsx src/pages/business/dashboard.tsx src/utils/helpers/listing/crew-helpers.ts
# covers: /business/listings, /business/dashboard
# expects: an account without listings sees "No listings yet." (index.tsx: ListingsPage) -> Open empty list
# expects: each listing shows its name and links to edit it, its availability and its public preview (index.tsx: ListingsPage) -> Open listings
# expects: an active listing shows an Active switch that is on (status-switch.tsx: StatusSwitch) -> Open listings
# expects: a draft listing shows a Draft badge with no switch, and its Edit link opens the first step of the listing wizard (index.tsx: ListingsPage; status-switch.tsx: StatusSwitch) -> Open draft listing
# expects: a pending listing shows a Pending confirmation badge with no switch (status-switch.tsx: StatusSwitch) -> Open pending listing
# expects: a rejected listing shows a Rejected badge with no switch, and its Edit link opens the first step of the listing wizard (status-switch.tsx: StatusSwitch; crew-helpers.ts: getSkipperEditUrl) -> Open rejected listing
# expects: a listing in any other status, such as disabled, shows no status control (status-switch.tsx: StatusSwitch) -> Open disabled listing
# expects: switching an active listing off asks for confirmation, and Cancel changes nothing (use-crew-listings.ts: confirm, onChangeStatus; index.tsx: onChangeStatus; show-confirmation-modal.tsx: handleClose) -> Cancel hide
# expects: confirming hides the listing: the switch turns off with the label Hidden and the backend stores HIDDEN (use-crew-listings.ts: onChangeStatus; index.tsx: onChangeStatus; status-switch.tsx: StatusSwitch; show-confirmation-modal.tsx: handleClose) -> Hide listing
# expects: switching a hidden listing on asks for confirmation and, once confirmed, makes it Active again (use-crew-listings.ts: onChangeStatus; index.tsx: onChangeStatus; status-switch.tsx: StatusSwitch) -> Show listing
# expects: Delete listing asks for confirmation, and Cancel keeps the listing (use-crew-listings.ts: confirm, onDelete; index.tsx: onDelete) -> Cancel delete
# expects: confirming Delete listing removes the listing from the page and from the backend (use-crew-listings.ts: onDelete; index.tsx: onDelete) -> Delete listing
# expects: /business/dashboard opens the business bookings page (dashboard.tsx: default) -> Open dashboard

active_prefix=verify-listings-manage
draft_prefix=$active_prefix-draft
pending_prefix=$active_prefix-pending
empty_owner=$active_prefix-empty@example.com
draft_owner=$draft_prefix-owner@example.com
admin=verify-fixture-admin@example.com

cleanup() {
  skipper.sh delete "$active_prefix" || true
  skipper.sh delete "$draft_prefix" || true
  skipper.sh delete "$pending_prefix" || true
}
cleanup

step "Open empty list" "An owner without listings opens /business/listings; the page says there are no listings yet."
account.sh create "$empty_owner" business Verify Empty > /dev/null
signin.sh "$empty_owner" /business/listings
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Listings', exact: true }).waitFor();
  await page.getByText('No listings yet.').waitFor();
  if (await page.getByRole('article').count()) throw new Error('an owner without listings sees a listing');
}" > /dev/null

step "Open listings" "An owner with an active listing opens /business/listings; the listing shows its name, an Active switch that is on, and Edit, Availability and Preview listing links to its pages."
info=$(skipper.sh create "$active_prefix")
id=$(jq -r .skipperId <<< "$info")
owner=$(jq -r .ownerEmail <<< "$info")
name="$(jq -r .firstName <<< "$info") $(jq -r .lastName <<< "$info")"
signin.sh "$owner" /business/listings
pw.sh run-code "async page => {
  const card = page.getByRole('article').filter({ hasText: '$name' });
  await card.getByRole('heading', { name: '$name' }).waitFor();
  const toggle = card.getByRole('switch', { name: 'Active' });
  await toggle.waitFor();
  if ((await toggle.getAttribute('aria-checked')) !== 'true') throw new Error('the Active switch is off');
  const links = { 'Edit': '/business/listings/skippers/$id', 'Availability': '/business/listings/skippers/$id/availability', 'Preview listing': '/profiles/$id' };
  for (const [label, href] of Object.entries(links)) {
    const actual = await card.getByRole('link', { name: label, exact: true }).getAttribute('href');
    if (actual !== href) throw new Error(label + ' links to ' + actual + ', not ' + href);
  }
  await card.getByRole('button', { name: 'Delete listing' }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/listings-active.png' });
}" > /dev/null

step "Cancel hide" "Switch the active listing off and choose Cancel in the confirmation; the switch stays on and the backend keeps ACTIVE."
pw.sh run-code "async page => {
  await page.getByRole('switch', { name: 'Active' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByText('Are you sure you want to hide this listing?').waitFor();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await dialog.waitFor({ state: 'detached' });
  const toggle = page.getByRole('switch', { name: 'Active' });
  await toggle.waitFor();
  if ((await toggle.getAttribute('aria-checked')) !== 'true') throw new Error('the switch turned off after Cancel');
}" > /dev/null
api.sh --as "$owner" GET "/api/business/listings/skippers/$id/status" | jq -e '. == "ACTIVE"' > /dev/null

step "Hide listing" "Switch the listing off and choose Confirm; the switch turns off and is labelled Hidden, and the backend stores HIDDEN."
pw.sh run-code "async page => {
  await page.getByRole('switch', { name: 'Active' }).click();
  await page.getByRole('dialog').getByText('Are you sure you want to hide this listing?').waitFor();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();
  const toggle = page.getByRole('switch', { name: 'Hidden' });
  await toggle.waitFor();
  if ((await toggle.getAttribute('aria-checked')) !== 'false') throw new Error('the Hidden switch is on');
  await page.screenshot({ path: '$EVIDENCE/listings-hidden.png' });
}" > /dev/null
api.sh --as "$owner" GET "/api/business/listings/skippers/$id/status" | jq -e '. == "HIDDEN"' > /dev/null

step "Show listing" "Switch the hidden listing on and choose Confirm; the switch turns on and is labelled Active, and the backend stores ACTIVE."
pw.sh run-code "async page => {
  await page.getByRole('switch', { name: 'Hidden' }).click();
  await page.getByRole('dialog').getByText('Are you sure you want to make this listing online?').waitFor();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();
  const toggle = page.getByRole('switch', { name: 'Active' });
  await toggle.waitFor();
  if ((await toggle.getAttribute('aria-checked')) !== 'true') throw new Error('the Active switch is off');
}" > /dev/null
api.sh --as "$owner" GET "/api/business/listings/skippers/$id/status" | jq -e '. == "ACTIVE"' > /dev/null

step "Open dashboard" "The business owner opens /business/dashboard; it shows the Bookings page."
pw.sh run-code "async page => {
  await page.goto('$WEB/business/dashboard');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('heading', { name: 'Bookings', level: 1 }).waitFor();
}" > /dev/null

step "Cancel delete" "Choose Delete listing and then Cancel in the confirmation; the listing stays on the page and in the backend."
pw.sh run-code "async page => {
  await page.goto('$WEB/business/listings');
  const card = page.getByRole('article').filter({ hasText: '$name' });
  await card.getByRole('button', { name: 'Delete listing' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByText('Are you sure you want to delete this listing?').waitFor();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await dialog.waitFor({ state: 'detached' });
  await card.getByRole('heading', { name: '$name' }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers | jq -e --argjson id "$id" '.content | map(.id) | index($id) != null' > /dev/null

step "Delete listing" "Choose Delete listing and Confirm; the listing disappears from the page, which then says there are no listings, and the backend no longer lists it."
owner_listings_empty() { api.sh --as "$owner" GET /api/business/listings/skippers | jq -e '.content | length == 0'; }
pw.sh run-code "async page => {
  page.setDefaultTimeout(10000);
  const card = page.getByRole('article').filter({ hasText: '$name' });
  await card.getByRole('button', { name: 'Delete listing' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();
  await page.getByText('No listings yet.').waitFor();
}" > /dev/null
wait_for 10 owner_listings_empty > /dev/null

step "Open draft listing" "A draft listing shows a Draft badge and no switch; its Edit link opens the first wizard step."
account.sh create "$draft_owner" business "$draft_prefix" Draft > /dev/null
draft_id=$(api.sh --as "$draft_owner" POST /api/business/listings/skippers | jq -er .id)
signin.sh "$draft_owner" /business/listings
pw.sh run-code "async page => {
  const card = page.getByRole('article');
  await card.getByText('Draft', { exact: true }).waitFor();
  if (await card.getByRole('switch').count()) throw new Error('a draft listing shows a switch');
  await card.getByRole('link', { name: 'Edit', exact: true }).click();
  await page.waitForURL('**/listing/crew/$draft_id/personal');
}" > /dev/null

step "Open pending listing" "A listing waiting for approval shows a Pending confirmation badge and no switch."
pending=$(skipper.sh create "$pending_prefix")
pending_id=$(jq -r .skipperId <<< "$pending")
pending_owner=$(jq -r .ownerEmail <<< "$pending")
api.sh --as "$admin" PUT "/api/admin/listings/skippers/$pending_id/status?status=PENDING" > /dev/null
signin.sh "$pending_owner" /business/listings
pw.sh run-code "async page => {
  const card = page.getByRole('article');
  await card.getByText('Pending confirmation', { exact: true }).waitFor();
  if (await card.getByRole('switch').count()) throw new Error('a pending listing shows a switch');
}" > /dev/null

step "Open rejected listing" "A rejected listing shows a Rejected badge and no switch; its Edit link leads to the first wizard step."
api.sh --as "$admin" PUT "/api/admin/listings/skippers/$pending_id/status?status=REJECTED" > /dev/null
pw.sh run-code "async page => {
  await page.reload();
  const card = page.getByRole('article');
  await card.getByText('Rejected', { exact: true }).waitFor();
  if (await card.getByRole('switch').count()) throw new Error('a rejected listing shows a switch');
  const edit = await card.getByRole('link', { name: 'Edit', exact: true }).getAttribute('href');
  if (edit !== '/listing/crew/$pending_id/personal') throw new Error('Edit links to ' + edit);
}" > /dev/null

step "Open disabled listing" "A disabled listing shows no status badge and no switch."
api.sh --as "$admin" PUT "/api/admin/listings/skippers/$pending_id/status?status=DISABLED" > /dev/null
pw.sh run-code "async page => {
  await page.reload();
  const card = page.getByRole('article');
  await card.getByRole('link', { name: 'Edit', exact: true }).waitFor();
  if (await card.getByRole('switch').count()) throw new Error('a disabled listing shows a switch');
  const text = await card.innerText();
  if (/Draft|Pending|Active|Hidden|Rejected/.test(text)) throw new Error('a disabled listing shows a status: ' + text);
}" > /dev/null
