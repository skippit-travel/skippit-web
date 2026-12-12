# Fix a rejected skipper listing: read the reason in the wizard, change the listing and submit it for review again.
# touches: src/components/business/profile/crew-listing-company-preview.tsx src/components/business/listing/listing-rejection-notice.tsx src/pages/listing/crew/[id]/[step].tsx src/utils/helpers/listing/crew-helpers.ts src/utils/helpers/listing/availability-helpers.ts src/components/public/product/crew/business-profile.tsx src/hooks/listings/use-crew-listing.ts
# covers: /listing/crew/[id]/[step]
# expects: every wizard step of a rejected listing shows that it was rejected, the reason and what to do next ([step].tsx: SkipperListingPage; listing-rejection-notice.tsx: ListingRejectionNotice) -> Read reason
# expects: the owner's public preview and the availability page link to the wizard for a rejected listing (business-profile.tsx: BusinessProfile; availability-helpers.ts: getAvailabilityHrefGenerator; crew-helpers.ts: getSkipperEditUrl) -> Links lead to wizard
# expects: saving a rejected listing stores the change and keeps showing the reason (use-crew-listing.ts: draftSave) -> Save a change
# expects: the company of a rejected listing, which the first submit approved, links to its form in Settings, and the wizard then shows the new details (crew-listing-company-preview.tsx: CrewListingCompanyPreview; use-crew-listing.ts: useCrewListing) -> Correct the company
# expects: submitting a rejected listing again sends it for review and the wizard no longer shows a reason (use-crew-listing.ts: onUploadIdentityCard) -> Submit again
# expects: going Back in the browser after submitting again does not show the old reason, not even for a moment (use-crew-listing.ts: onUploadIdentityCard) -> Submit again
# expects: a listing rejected without a reason shows the notice without one (listing-rejection-notice.tsx: ListingRejectionNotice) -> Read notice without reason

prefix=verify-wiz-rej-${EPOCHSECONDS: -6}
owner=$prefix-owner@example.com
admin=verify-fixture-admin@example.com
front=$(png.sh wizard-id-front d9d9d9)
back=$(png.sh wizard-id-back a0a0a0)
cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }
id=$(skipper.sh create "$prefix" | jq -er .skipperId)
set_status() { api.sh --as "$admin" PUT "/api/admin/listings/skippers/$id/status?status=$1" > /dev/null; }
set_status PENDING
api.sh --as "$admin" PUT "/api/admin/listings/skippers/$id/reject" '{"reason":"The ID photo is blurred.\nPlease take a new one."}' > /dev/null

step "Read reason" "The owner opens each wizard step of the rejected listing; each shows that it was rejected, the two lines of the reason and what to do next."
signin.sh "$owner" /business/listings
pw.sh screenshot --filename="$EVIDENCE/listings-rejected.png" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('article').getByRole('link', { name: 'Edit', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/personal');
  const steps = ['company', 'licence', 'profile', 'personal'];
  for (const step of steps) {
    await page.goto('$WEB/listing/crew/$id/' + step);
    const notice = page.getByRole('alert').filter({ hasText: 'Your listing was rejected' });
    await notice.waitFor();
    const text = await notice.innerText();
    for (const part of ['The ID photo is blurred.\nPlease take a new one.', 'Change what is needed, then submit it for review again.']) {
      if (!text.includes(part)) throw new Error(step + ' shows ' + text);
    }
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/wizard-rejected.png" > /dev/null

step "Save a change" "On the personal step the owner changes the first name and chooses Next; the profile step opens with the reason still there, and the backend holds the new name, REJECTED and the reason."
pw.sh run-code "async page => {
  await page.locator('input[name=firstName]').fill('Changed');
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/profile');
  await page.getByRole('alert').filter({ hasText: 'The ID photo is blurred.' }).waitFor();
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '.values.firstName == "Changed" and .values.status == "REJECTED" and (.values.rejectionReason | startswith("The ID photo"))' > /dev/null

step "Links lead to wizard" "The owner's preview of the rejected listing has an Edit link to the wizard, and so does the listing's crumb on the availability page."
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id');
  await page.locator('main a[href=\"/listing/crew/$id/personal\"]').waitFor();
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.goto('$WEB/business/listings/skippers/$id/availability');
  await page.getByRole('navigation').locator('a[href=\"/listing/crew/$id/personal\"]').waitFor();
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null

step "Correct the company" "On the company step the owner follows Edit in Settings, which opens the company form in a new tab, changes the city and saves; the wizard shows the new city once its tab has the focus again."
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$id/company');
  const [settings] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link', { name: 'Edit in Settings' }).click()]);
  await settings.waitForFunction(() => document.querySelector('input[name=\"company.city\"]')?.value === 'Athens');
  await settings.locator('input[name=\"company.city\"]').fill('Piraeus');
  const saved = settings.waitForResponse(response => response.request().method() === 'PUT' && response.url().includes('/api/companies'));
  await settings.getByRole('button', { name: 'Save', exact: true }).click();
  if (!(await saved).ok()) throw new Error('saving the company answered ' + (await saved).status());
  await settings.close();
  // SWR ignores a focus within five seconds of the page's load
  for (let i = 0; i < 10; i++) {
    await page.evaluate(() => window.dispatchEvent(new Event('focus')));
    if (await page.getByRole('main').getByText('Piraeus', { exact: true }).waitFor({ timeout: 1000 }).then(() => true, () => false)) return;
  }
  throw new Error('the wizard kept the old city');
}" > /dev/null

step "Submit again" "On the last step the owner chooses Submit for Review and uploads both sides of the identity card; the availability page opens, and neither going Back while the listing is still being fetched nor reloading the wizard shows the rejection; the listing is PENDING with no reason."
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$id/company');
  await page.getByRole('alert').filter({ hasText: 'Your listing was rejected' }).waitFor();
  await page.getByRole('button', { name: 'Submit for Review' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('heading', { name: 'Upload Identity Card image' }).waitFor();
  await dialog.locator('input[type=file]').nth(0).setInputFiles('$front');
  await dialog.locator('input[type=file]').nth(1).setInputFiles('$back');
  let release;
  const held = new Promise(resolve => { release = resolve; });
  const listing = '**/api/business/listings/skippers/$id';
  await page.route(listing, async route => {
    if (route.request().method() === 'GET') await held;
    await route.continue();
  });
  await dialog.getByRole('button', { name: 'Submit', exact: true }).click();
  await page.waitForURL('**/business/listings/skippers/$id/availability', { timeout: 30000 });
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.evaluate(() => {
    const look = () => { if (document.body.innerText.includes('Your listing was rejected')) window.sawRejection = true; };
    new MutationObserver(look).observe(document.body, { childList: true, subtree: true });
  });
  await page.goBack();
  await page.waitForURL('**/listing/crew/$id/company');
  await page.getByRole('button', { name: 'Submit for Review' }).waitFor();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await page.evaluate(() => window.sawRejection)) throw new Error('Back shows the old rejection');
  release();
  await page.unroute(listing, { behavior: 'wait' });
  const loaded = page.waitForResponse(response => response.url().split('?')[0].endsWith('/api/business/listings/skippers/$id'));
  await page.goto('$WEB/listing/crew/$id/company');
  await loaded;
  await page.getByRole('button', { name: 'Submit for Review' }).waitFor();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await page.getByText('Your listing was rejected').count()) throw new Error('a submitted listing still shows the rejection');
}" > /dev/null
api.sh --as "$owner" GET /api/business/listings/skippers/$id | jq -e '.values.status == "PENDING" and (.values | has("rejectionReason") | not)' > /dev/null

step "Read notice without reason" "The listing is rejected without a reason; the wizard shows that it was rejected and what to do next, and no empty line."
set_status REJECTED
pw.sh run-code "async page => {
  await page.reload();
  const notice = page.getByRole('alert').filter({ hasText: 'Your listing was rejected' });
  await notice.waitFor();
  if (await notice.locator('p').count() !== 2) throw new Error('the notice shows ' + await notice.innerText());
}" > /dev/null
