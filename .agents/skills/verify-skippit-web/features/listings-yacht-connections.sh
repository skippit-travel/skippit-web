# Bring yachts in from a provider as an owner: ask for access, let staff grant chosen boats, accept it, preview the boats, import one to keep in sync and one once, claim a boat Skippit already sells with a proof that staff approve, and lose the right to sell when staff revoke the access.
# touches: src/pages/business/yacht-connections.tsx src/components/business/yachts/import-preview.tsx src/components/business/yachts/owner-review-panel.tsx src/pages/admin/yacht-grants.tsx src/components/cms/yachts/grant-modal.tsx src/components/cms/yachts/reason-modal.tsx
# touches: src/components/business/yachts/yacht-overview.tsx src/components/business/yachts/yacht-details-form.tsx src/components/business/yachts/yacht-photos.tsx src/components/cms/yachts/admin-yacht-review.tsx src/pages/business/listings/index.tsx src/components/layout/modal/show-confirmation-modal.tsx
# covers: /business/yacht-connections, /admin/yacht-grants
# expects: an owner asks for access to a provider with the account that manages their boats and a note, and sees the request (yacht-connections.tsx: YachtConnectionsPage) -> Ask for access
# expects: staff open Owner access, choose Grant (the yachts grants grant button of yacht-grants.tsx), the Skippit connection and the provider's boats, Add boat (the yachts grants addBoat button of grant-modal.tsx) for boats the catalogue copy lacks, choose the allowed actions and grant them (yacht-grants.tsx: AdminYachtGrantsPage, act; grant-modal.tsx: GrantModal, toggle, save) -> Grant access
# expects: the owner accepts granted access (the yachts grant consent button of yacht-connections.tsx) and with Choose boats (the yachts grant preview button of yacht-connections.tsx) previews each granted boat as new or listed by Skippit (yacht-connections.tsx: YachtConnectionsPage, act; import-preview.tsx: ImportPreview) -> Accept and preview
# expects: chosen boats import to keep in sync or once, a boat Skippit sells becomes a claim of its listing, and the results say so (import-preview.tsx: ImportPreview, targets, toggle, commit) -> Import
# expects: a synced listing names its provider for every group and offers no edits, while a one-time import is managed here and paused until staff check its calendar (yacht-overview.tsx: YachtOverview; yacht-details-form.tsx: YachtDetailsForm; yacht-photos.tsx: YachtPhotos) -> Read the imported listings
# expects: a claim waits on the connections page until the owner adds a proof and submits it, and staff see the provider's boat next to the listing and approve it, which gives the owner the same listing (yacht-connections.tsx: YachtConnectionsPage; owner-review-panel.tsx: OwnerReviewPanel; admin-yacht-review.tsx: AdminYachtReview) -> Claim with proof, Approve the claim
# expects: staff Revoke (the yachts grants revoke button of yacht-grants.tsx) the access in a dialog (the yachts grants revokeTitle button of yacht-grants.tsx) with a reason the owner reads, and the synced listing's sales stop (yacht-grants.tsx: AdminYachtGrantsPage; reason-modal.tsx: ReasonModal; yacht-overview.tsx: YachtOverview) -> Revoke access
# expects: staff Reject (the yachts admin reject button of yacht-grants.tsx) a request in a dialog (the yachts grants rejectTitle button of yacht-grants.tsx) with a reason the owner reads, and the owner withdraws a request with Disconnect (the yachts grant disconnect button of yacht-connections.tsx) after confirming (yacht-grants.tsx: AdminYachtGrantsPage, act; yacht-connections.tsx: YachtConnectionsPage, act, disconnect) -> Reject and disconnect
# shares: nausys: the Nausys stub's owner fleet (Stub Harbour, Stub Lagoon and Stub Cove), its catalogue copy and the default connection's listings of those boats

stamp=$EPOCHSECONDS
admin=verify-lyc-admin@example.com
owner=verify-lyc-$stamp@example.com
fixtures=$VERIFY_SKILL/.cache/fixtures
mkdir -p "$fixtures"
printf '%%PDF-1.4\nregistry entry of a verify yacht\n%%%%EOF\n' > "$fixtures/yacht-registry.pdf"
fleet_keys="'4008', '4009', '4010'"
listing_of() { db.sh "select y.id from skp_external_ref r join skp_yacht y on y.vessel_fk = r.vessel_fk and y.is_current where r.connection_fk = $connection and r.kind = 'VESSEL' and r.external_key = '$1' order by y.id limit 1"; }
state() { db.sh "select p.status || ' ' || y.manager || ' ' || coalesce(u.email, '-') || ' ' || coalesce(y.paused, '-') from skp_yacht y join skp_product p on p.id = y.id left join skp_user u on u.id = p.user_fk where y.id = $1"; }

cleanup() {
  db.sh "update skp_provider_grant set state = 'REVOKED', reason = 'verify cleanup', decided_at = now() where owner_fk = (select id from skp_user where email = '$owner') and state <> 'REVOKED'" > /dev/null || true
  [[ -n ${connection:-} ]] && db.sh "create temp table gone as select vessel_fk from skp_external_ref where connection_fk = $connection and kind = 'VESSEL' and external_key in ($fleet_keys);
      update skp_product set status = 'DELETED' where id in (select id from skp_yacht where vessel_fk in (select vessel_fk from gone));
      update skp_yacht set is_current = false, specs_connection_fk = null, presentation_connection_fk = null, booking_connection_fk = null where vessel_fk in (select vessel_fk from gone);
      update skp_vessel set status = 'DELETED' where id in (select vessel_fk from gone);
      delete from skp_vessel_occupancy where vessel_fk in (select vessel_fk from gone);
      delete from skp_external_ref where vessel_fk in (select vessel_fk from gone)" > /dev/null || true
  nausys-stub.sh post reset > /dev/null || true
}

account.sh create "$admin" admin Verify Admin > /dev/null
account.sh create "$owner" business Verify Owner > /dev/null
connection=$(api.sh --as "$admin" GET /api/admin/yacht-connections | jq -er 'first(.[] | select(.provider == "NAUSYS" and .owner == null)) | .id')
nausys-stub.sh post reset > /dev/null
nausys-stub.sh post show/4008 > /dev/null
api.sh --as "$admin" POST "/api/admin/yacht-connections/$connection/imports" '{"mode":"SYNC","manager":"SKIPPIT"}' > /dev/null
harbour=$(listing_of 4008)
test -n "$harbour"

step "Ask for access" "From Listings choose Import from a provider, enter the account Stub Fleet and a note and send the request; the page lists the NAUSYS request as Requested."
signin.sh "$owner" /business/listings
pw.sh run-code "async page => {
  await page.getByRole('link', { name: 'Import from a provider' }).click();
  await page.waitForURL(/\/business\/yacht-connections$/);
  const form = page.getByRole('form', { name: 'Ask for access' });
  await form.getByRole('textbox', { name: 'Account or company at the provider' }).fill('Stub Fleet, charter company 1002');
  await form.getByRole('textbox', { name: 'Note' }).fill('Stub Harbour, Stub Lagoon and Stub Cove are mine');
  await form.getByRole('button', { name: 'Send request' }).click();
  await page.getByRole('heading', { name: 'NAUSYS · Stub Fleet, charter company 1002' }).waitFor();
  await page.getByText('Requested', { exact: true }).waitFor();
}" > /dev/null
grant=$(api.sh --as "$owner" GET /api/business/yacht-connections | jq -er '.[] | select(.state == "REQUESTED" and .note == "Stub Harbour, Stub Lagoon and Stub Cove are mine") | .id')

step "Grant access" "Open Owner access from the admin menu and choose Grant on the owner's request; while the provider's boats cannot be read, a boat added by hand still shows and can be unchecked; then pick Stub Harbour from the Nausys connection's boats, add boats 4009 and 4010 of company 1002, which Skippit has not downloaded yet, allow every action and grant: the row shows Granted and the backend holds the three boats. Once Nausys offers those two, Skippit's own sync leaves them to the owner."
VERIFY_SESSION=$VERIFY_FEATURE-admin signin.sh "$admin" /admin
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  await page.getByRole('navigation', { name: 'Admin' }).getByRole('link', { name: 'Owner access' }).click();
  await page.waitForURL(/\/admin\/yacht-grants$/);
  await page.getByRole('searchbox').fill('$owner');
  const row = page.getByRole('row').filter({ hasText: '$owner' });
  await page.route('**/yacht-grants/catalogue/**', route => route.abort());
  await row.getByRole('button', { name: 'Grant' }).click();
  const dialog = page.getByRole('dialog', { name: 'Grant access to Verify Owner' });
  await dialog.getByRole('textbox', { name: 'Company at the provider' }).fill('1002');
  await dialog.getByRole('textbox', { name: 'Boat at the provider' }).fill('4011');
  await dialog.getByRole('button', { name: 'Add boat' }).click();
  const handAdded = dialog.getByRole('checkbox', { name: 'Boat 4011, not in the downloaded catalogue' });
  await handAdded.click();
  await handAdded.waitFor({ state: 'detached' });
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.unroute('**/yacht-grants/catalogue/**');
  await row.getByRole('button', { name: 'Grant' }).click();
  await dialog.getByRole('checkbox', { name: /^Stub Harbour / }).check();
  for (const key of ['4009', '4010']) {
    await dialog.getByRole('textbox', { name: 'Company at the provider' }).fill('1002');
    await dialog.getByRole('textbox', { name: 'Boat at the provider' }).fill(key);
    await dialog.getByRole('button', { name: 'Add boat' }).click();
    await dialog.getByRole('checkbox', { name: 'Boat ' + key + ', not in the downloaded catalogue' }).waitFor();
  }
  for (const right of ['one-time import', 'continuous sync', 'sell through the provider', 'description and photos', 'calendar']) await dialog.getByRole('checkbox', { name: right, exact: true }).check();
  await dialog.getByRole('button', { name: 'Grant' }).click();
  await dialog.waitFor({ state: 'detached' });
  await row.getByRole('cell', { name: 'Granted', exact: true }).waitFor();
}" > /dev/null
api.sh --as "$admin" GET /api/admin/yacht-grants | jq -e --argjson g "$grant" '.[] | select(.id == $g) | .state == "GRANTED" and ([.vessels[].key] | sort) == ["4008", "4009", "4010"] and .canSync and .canImport and .canBook and .usable == false' > /dev/null
nausys-stub.sh post show/4009 > /dev/null
nausys-stub.sh post show/4010 > /dev/null
api.sh --as "$admin" POST "/api/admin/yacht-connections/$connection/imports" '{"mode":"SYNC","manager":"SKIPPIT"}' > /dev/null
test -z "$(listing_of 4009)$(listing_of 4010)"

step "Accept and preview" "Reload the connections page, accept the access and choose boats; the preview lists Stub Harbour as listed by Skippit and Stub Lagoon and Stub Cove as new."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('button', { name: 'Accept this access' }).click();
  await page.getByText('Ready to use', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Choose boats' }).click();
  await page.locator('[data-boat=\"Stub Harbour\"][data-outcome=KNOWN]').waitFor();
  await page.locator('[data-boat=\"Stub Lagoon\"][data-outcome=NEW]').waitFor();
  await page.locator('[data-boat=\"Stub Cove\"][data-outcome=NEW]').waitFor();
}" > /dev/null

step "Import" "Keep Stub Lagoon in sync as a new listing and claim Stub Harbour; then copy Stub Cove once. The results say each was imported or claimed, and the backend has an owner draft of each new boat and an open claim of Skippit's listing."
pw.sh run-code "async page => {
  await page.getByRole('checkbox', { name: 'Choose Stub Lagoon' }).check();
  await page.getByRole('checkbox', { name: 'Choose Stub Harbour' }).check();
  await page.locator('select[name=mode]').selectOption({ label: 'Keep in sync' });
  await page.getByRole('button', { name: 'Import chosen boats' }).click();
  const results = page.getByRole('list', { name: 'Import results' });
  await results.getByText('4009: imported as a draft').waitFor();
  await results.getByText('4008: claim started, add a proof below').waitFor();
  await page.getByRole('checkbox', { name: 'Choose Stub Cove' }).check();
  await page.locator('select[name=mode]').selectOption({ label: 'Copy once' });
  await page.getByRole('button', { name: 'Import chosen boats' }).click();
  await results.getByText('4010: imported as a draft').waitFor();
  await page.screenshot({ path: '$EVIDENCE/imported.png', fullPage: true });
}" > /dev/null
lagoon=$(listing_of 4009)
cove=$(listing_of 4010)
test "$(state "$lagoon")" = "DRAFT OWNER $owner -"
test "$(state "$cove")" = "DRAFT OWNER $owner SOURCE_SWITCH"
test "$(state "$harbour")" = "ACTIVE SKIPPIT - -"
api.sh --as "$owner" GET /api/business/yacht-reviews | jq -e --argjson h "$harbour" 'any(.[]; .kind == "CLAIM" and .listing == $h and .state == "DRAFT")' > /dev/null

step "Read the imported listings" "Stub Lagoon's editor names Nausys as the source of its specs, description and calendar, shows its Nausys rate of 205 EUR a night and offers no Save; Stub Cove's editor is managed here, offers Save and its provider photos can be deleted, and says sales wait for a calendar check."
pw.sh run-code "async page => {
  await page.goto('$WEB/business/listings/yachts/$lagoon');
  await page.getByRole('heading', { name: 'Stub Lagoon', level: 1 }).waitFor();
  for (const group of ['SPECS', 'PRESENTATION', 'BOOKING']) await page.locator('[data-source=' + group + ']').getByText(/^Synced from NAUSYS/).waitFor();
  if (await page.getByRole('button', { name: 'Save' }).count()) throw new Error('a synced listing offers Save');
  if (await page.getByRole('button', { name: /^Delete photo/ }).count()) throw new Error('a synced listing offers photo deletes');
  await page.getByText(/: €205\.00$/).waitFor();
  await page.screenshot({ path: '$EVIDENCE/synced-editor.png', fullPage: true });
  await page.goto('$WEB/business/listings/yachts/$cove');
  await page.getByRole('heading', { name: 'Stub Cove', level: 1 }).waitFor();
  await page.getByText('Sales are paused until staff reconcile the calendar.').waitFor();
  for (const group of ['SPECS', 'PRESENTATION', 'BOOKING']) await page.locator('[data-source=' + group + ']').getByText('Managed here').waitFor();
  await page.getByRole('form', { name: 'Details' }).getByRole('button', { name: 'Save' }).waitFor();
  await page.getByRole('button', { name: 'Delete photo 1' }).waitFor();
}" > /dev/null

step "Claim with proof" "On the connections page the claim of Stub Harbour waits for a proof; add the registry entry and submit it: it waits for staff."
pw.sh run-code "async page => {
  await page.goto('$WEB/business/yacht-connections');
  const claim = page.locator('[data-claim=\"Stub Harbour\"]');
  await claim.getByText('Stub Harbour (provider boat 4008)').waitFor();
  await claim.locator('input[name=proof]').setInputFiles('$fixtures/yacht-registry.pdf');
  await claim.getByText('yacht-registry.pdf', { exact: true }).waitFor();
  await claim.getByRole('button', { name: 'Submit for review' }).click();
  await claim.getByText('Waiting for staff', { exact: true }).waitFor();
}" > /dev/null
claim=$(api.sh --as "$owner" GET /api/business/yacht-reviews | jq -er --argjson h "$harbour" '.[] | select(.kind == "CLAIM" and .listing == $h) | .id')
test "$(state "$harbour")" = "ACTIVE SKIPPIT - -"

step "Approve the claim" "The admin opens the Ownership claim from the queue; it shows the Nausys boat 4008 already linked to the listing, and Approve gives the owner the same Stub Harbour listing, which their Listings page shows."
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  await page.goto('$WEB/admin/yacht-reviews');
  await page.getByRole('searchbox').fill('Stub Harbour');
  const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: '$claim', exact: true }) });
  await row.getByRole('cell', { name: 'Ownership claim', exact: true }).waitFor();
  await row.getByRole('link', { name: 'Stub Harbour' }).click();
  await page.waitForURL(/\/admin\/yacht-reviews\/$claim$/);
  await page.getByText('1002 / 4008', { exact: true }).waitFor();
  await page.getByText('Stub Harbour · Stub 40', { exact: true }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/claim-review.png', fullPage: true });
  await page.getByRole('button', { name: 'Approve' }).click();
  await page.getByText(/^Approved by Verify Admin on /).waitFor();
}" > /dev/null
test "$(state "$harbour")" = "ACTIVE OWNER $owner -"
pw.sh run-code "async page => {
  await page.goto('$WEB/business/listings');
  await page.getByRole('heading', { name: 'Stub Harbour' }).waitFor();
}" > /dev/null

step "Revoke access" "Staff revoke the access with a reason; the owner's connections page shows it Ended with the reason, and Stub Lagoon's editor says its sales are paused because the access ended."
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  await page.goto('$WEB/admin/yacht-grants');
  await page.getByRole('searchbox').fill('$owner');
  const row = page.getByRole('row').filter({ hasText: '$owner' });
  await row.getByRole('button', { name: 'Revoke' }).click();
  const dialog = page.getByRole('dialog', { name: 'Revoke this access?' });
  await dialog.getByRole('textbox', { name: 'Reason' }).fill('Stub Fleet ended the mandate');
  await dialog.getByRole('button', { name: 'Revoke' }).click();
  await dialog.waitFor({ state: 'detached' });
  await row.getByRole('cell', { name: 'Ended', exact: true }).waitFor();
}" > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/business/yacht-connections');
  await page.locator('[data-grant=\"$grant\"][data-state=REVOKED]').getByText('Stub Fleet ended the mandate').waitFor();
  await page.goto('$WEB/business/listings/yachts/$lagoon');
  await page.getByText('Sales are paused: your booking access through the provider ended. Ask for access again.').waitFor();
  await page.screenshot({ path: '$EVIDENCE/access-lost.png', fullPage: true });
}" > /dev/null
test "$(state "$lagoon")" = "DRAFT OWNER $owner ACCESS_LOST"

step "Reject and disconnect" "The owner asks for access again and staff reject the request with a reason, which the owner reads; the owner asks once more and disconnects the request themselves after confirming."
pw.sh run-code "async page => {
  await page.goto('$WEB/business/yacht-connections');
  const form = page.getByRole('form', { name: 'Ask for access' });
  await form.getByRole('textbox', { name: 'Account or company at the provider' }).fill('Stub Fleet, second mandate');
  await form.getByRole('button', { name: 'Send request' }).click();
  await page.getByRole('heading', { name: 'NAUSYS · Stub Fleet, second mandate' }).waitFor();
}" > /dev/null
second=$(api.sh --as "$owner" GET /api/business/yacht-connections | jq -er '.[] | select(.account == "Stub Fleet, second mandate") | .id')
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  await page.goto('$WEB/admin/yacht-grants');
  await page.getByRole('searchbox').fill('second mandate');
  const row = page.getByRole('row').filter({ hasText: 'second mandate' });
  await row.getByRole('button', { name: 'Reject' }).click();
  const dialog = page.getByRole('dialog', { name: 'Reject this request?' });
  await dialog.getByRole('textbox', { name: 'Reason' }).fill('No contract with Stub Fleet');
  await dialog.getByRole('button', { name: 'Reject' }).click();
  await dialog.waitFor({ state: 'detached' });
  await row.getByRole('cell', { name: 'Rejected', exact: true }).waitFor();
}" > /dev/null
pw.sh run-code "async page => {
  await page.reload();
  await page.locator('[data-grant=\"$second\"][data-state=REJECTED]').getByText('No contract with Stub Fleet').waitFor();
  const form = page.getByRole('form', { name: 'Ask for access' });
  await form.getByRole('textbox', { name: 'Account or company at the provider' }).fill('Stub Fleet, third mandate');
  await form.getByRole('button', { name: 'Send request' }).click();
  const card = page.locator('article').filter({ has: page.getByRole('heading', { name: 'NAUSYS · Stub Fleet, third mandate' }) });
  await card.getByRole('button', { name: 'Disconnect' }).click();
  await page.getByText('Disconnect this access? Listings that sell through it stop selling until staff grant it again.').waitFor();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await card.getByText('Disconnected by the owner').waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/business/yacht-connections | jq -e '.[] | select(.account == "Stub Fleet, third mandate") | .state == "REJECTED" and .reason == "Disconnected by the owner"' > /dev/null
