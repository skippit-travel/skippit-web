# Start as a skipper from the home page band, the header or the footer: a visitor goes to registration, a traveller gets a draft listing, a business account sees no such entry.
# touches: src/components/layout/footer/footer.tsx src/components/layout/header/header.tsx src/components/public/home/become-skipper-band.tsx src/hooks/listings/use-create-draft-skipper.ts
# covers: /auth/register/skipper
# expects: a visitor sees the Skipper for hire band with its text and three selling points (become-skipper-band.tsx: BecomeSkipperBand) -> Visitor band
# expects: the band's button, for a visitor, is a link to the skipper registration page (become-skipper-band.tsx: BecomeSkipperBand) -> Band link to registration
# expects: the header's Become a skipper link, for a visitor, opens the skipper registration page (header.tsx: Header) -> Header link to registration
# expects: the footer's Become a skipper link, for a visitor, opens the skipper registration page (footer.tsx: Footer) -> Footer link to registration
# expects: the header register button (Sign up), for a visitor, opens the Join Skippit sign-up dialog (header.tsx: Header) -> Sign up dialog
# expects: closing the sign-up dialog hides it again and leaves the home page as it was (header.tsx: Header) -> Sign up dialog
# expects: the header's Become a skipper entry is hidden on a narrow screen while the band and the footer keep theirs (header.tsx: Header) -> Narrow screen
# expects: the band's button, for a signed-in traveller, creates a draft skipper listing and opens the first step of the crew listing wizard (become-skipper-band.tsx: BecomeSkipperBand, become-skipper-band.tsx: useCreateDraftSkipper, use-create-draft-skipper.ts: useCreateDraftSkipper) -> Band creates draft
# expects: the header's Become a skipper button, for a signed-in traveller, creates a draft skipper listing and opens the first step of the crew listing wizard (header.tsx: Header, header.tsx: useCreateDraftSkipper, use-create-draft-skipper.ts: useCreateDraftSkipper) -> Header creates draft
# expects: the footer's Become a skipper button, for a signed-in traveller, creates a draft skipper listing and opens the first step of the crew listing wizard (footer.tsx: Footer, footer.tsx: useCreateDraftSkipper, use-create-draft-skipper.ts: useCreateDraftSkipper) -> Footer creates draft
# expects: an account that already has a skipper listing cannot create another: the backend answers 400 and the page stays on the home page (use-create-draft-skipper.ts: useCreateDraftSkipper) -> Second draft refused
# expects: the band is left out for a business account (become-skipper-band.tsx: BecomeSkipperBand) -> Business account
# expects: the header has no Become a skipper entry for a business account (header.tsx: Header) -> Business account
# expects: the footer has no Become a skipper entry for a business account (footer.tsx: Footer) -> Business account

band=verify-home-become-skipper-b${EPOCHSECONDS: -7}@example.com
header=verify-home-become-skipper-h${EPOCHSECONDS: -7}@example.com
footer=verify-home-become-skipper-f${EPOCHSECONDS: -7}@example.com
twice=verify-home-become-skipper-t${EPOCHSECONDS: -7}@example.com
business=verify-home-become-skipper-business@example.com
admin=verify-fixture-admin@example.com

cleanup() {
  local user id
  for user in "$band" "$header" "$footer" "$twice"; do
    for id in $(api.sh --as "$user" GET '/api/business/listings/skippers?size=100' | jq -r '.content[].id'); do
      api.sh --as "$admin" PUT "/api/admin/listings/skippers/$id/status?status=DELETED" > /dev/null || true
    done
  done
}

draft_of() { api.sh --as "$1" GET '/api/business/listings/skippers?size=100' | tee "$EVIDENCE/listings-$2.json" | jq -er '.content | select(length == 1 and .[0].status == "DRAFT") | .[0].id'; }

step "Visitor band" "A visitor opens /; the Skipper for hire band shows its text and the points Your price, Your choice and Paid on time."
for user in "$band" "$header" "$footer" "$twice"; do account.sh create "$user" user Verify Traveller > /dev/null; done
account.sh create "$business" business Verify Business > /dev/null
cleanup
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  const band = page.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).locator('xpath=../..');
  await band.getByText('List yourself on Skippit and let guests find you. Skippers, hosts, deckhands and cooks are welcome.', { exact: true }).waitFor();
  const points = await band.getByRole('term').evaluateAll(terms => terms.map(term => term.textContent + ': ' + term.nextElementSibling.textContent));
  const wanted = ['Your price: Set your own day rate and change it anytime.', 'Your choice: Accept or decline every request you get.', 'Paid on time: Get paid on time, legally and with full transparency.'];
  if (JSON.stringify(points) !== JSON.stringify(wanted)) throw new Error('points are ' + JSON.stringify(points));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/visitor-band.png" > /dev/null

step "Band link to registration" "A visitor chooses Become a skipper in the band; the skipper registration page opens."
pw.sh run-code "async page => {
  const band = page.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).locator('xpath=../..');
  const link = band.getByRole('link', { name: 'Become a skipper' });
  if ((await link.getAttribute('href')) !== '/auth/register/skipper') throw new Error('band link goes to ' + await link.getAttribute('href'));
  await link.click();
  await page.waitForURL('**/auth/register/skipper');
  await page.getByRole('heading', { name: 'Become a skipper', level: 1 }).waitFor();
}" > /dev/null

step "Header link to registration" "A visitor chooses Become a skipper in the header; the skipper registration page opens."
pw.sh run-code "async page => {
  await page.goto('$WEB/');
  await page.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).waitFor();
  await page.getByRole('banner').getByRole('link', { name: 'Become a skipper' }).click();
  await page.waitForURL('**/auth/register/skipper');
  await page.getByRole('heading', { name: 'Become a skipper', level: 1 }).waitFor();
}" > /dev/null

step "Footer link to registration" "A visitor chooses Become a skipper in the footer; the skipper registration page opens."
pw.sh run-code "async page => {
  await page.goto('$WEB/');
  await page.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).waitFor();
  await page.getByRole('contentinfo').getByRole('link', { name: 'Become a skipper' }).click();
  await page.waitForURL('**/auth/register/skipper');
  await page.getByRole('heading', { name: 'Become a skipper', level: 1 }).waitFor();
}" > /dev/null

step "Sign up dialog" "A visitor chooses Sign up in the header; the Join Skippit dialog opens, and Close hides it again."
pw.sh run-code "async page => {
  await page.goto('$WEB/');
  await page.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).waitFor();
  await page.getByRole('banner').getByRole('button', { name: 'Sign up' }).click();
  await page.getByRole('dialog').getByRole('heading', { name: 'Join Skippit', level: 2 }).waitFor();
  await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).waitFor();
}" > /dev/null

step "Narrow screen" "On an 800 px wide screen the header has no Become a skipper entry, while the band and the footer still have theirs."
pw.sh run-code "async page => {
  try {
    await page.setViewportSize({ width: 800, height: 900 });
    await page.goto('$WEB/');
    await page.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).waitFor();
    await page.getByRole('contentinfo').getByRole('link', { name: 'Become a skipper' }).waitFor();
    const band = page.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).locator('xpath=../..');
    await band.getByRole('link', { name: 'Become a skipper' }).waitFor();
    if (await page.getByRole('banner').getByRole('link', { name: 'Become a skipper' }).isVisible()) throw new Error('the header entry shows on a narrow screen');
  } finally {
    await page.setViewportSize({ width: 1280, height: 720 });
  }
}" > /dev/null

step "Band creates draft" "A signed-in traveller chooses Become a skipper in the band; a draft skipper listing is created and the first step of the crew listing wizard opens."
VERIFY_SESSION=$VERIFY_FEATURE-band signin.sh "$band" /
VERIFY_SESSION=$VERIFY_FEATURE-band pw.sh run-code "async page => {
  const band = page.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).locator('xpath=../..');
  await band.getByRole('button', { name: 'Become a skipper' }).click();
  await page.waitForURL(/\/listing\/crew\/\d+\/personal/);
  await page.getByRole('navigation', { name: 'Listing steps' }).waitFor();
}" > /dev/null
band_draft=$(draft_of "$band" band)
VERIFY_SESSION=$VERIFY_FEATURE-band pw.sh run-code "async page => {
  if (!page.url().endsWith('/listing/crew/$band_draft/personal')) throw new Error('wizard is at ' + page.url());
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-band pw.sh screenshot --filename="$EVIDENCE/band-draft.png" > /dev/null

step "Header creates draft" "A signed-in traveller chooses Become a skipper in the header; a draft skipper listing is created and the first step of the crew listing wizard opens."
VERIFY_SESSION=$VERIFY_FEATURE-header signin.sh "$header" /
VERIFY_SESSION=$VERIFY_FEATURE-header pw.sh run-code "async page => {
  await page.getByRole('banner').getByRole('button', { name: 'Become a skipper' }).click();
  await page.waitForURL(/\/listing\/crew\/\d+\/personal/);
  await page.getByRole('navigation', { name: 'Listing steps' }).waitFor();
}" > /dev/null
header_draft=$(draft_of "$header" header)
VERIFY_SESSION=$VERIFY_FEATURE-header pw.sh run-code "async page => {
  if (!page.url().endsWith('/listing/crew/$header_draft/personal')) throw new Error('wizard is at ' + page.url());
}" > /dev/null

step "Footer creates draft" "A signed-in traveller chooses Become a skipper in the footer; a draft skipper listing is created and the first step of the crew listing wizard opens."
VERIFY_SESSION=$VERIFY_FEATURE-footer signin.sh "$footer" /
VERIFY_SESSION=$VERIFY_FEATURE-footer pw.sh run-code "async page => {
  await page.getByRole('contentinfo').getByRole('button', { name: 'Become a skipper' }).click();
  await page.waitForURL(/\/listing\/crew\/\d+\/personal/);
  await page.getByRole('navigation', { name: 'Listing steps' }).waitFor();
}" > /dev/null
footer_draft=$(draft_of "$footer" footer)
VERIFY_SESSION=$VERIFY_FEATURE-footer pw.sh run-code "async page => {
  if (!page.url().endsWith('/listing/crew/$footer_draft/personal')) throw new Error('wizard is at ' + page.url());
}" > /dev/null

step "Second draft refused" "A traveller has the home page open in two tabs and creates a draft from the first; choosing Become a skipper in the header of the second tab, which still shows it, is answered 400, the tab stays on the home page and the account still has one listing."
VERIFY_SESSION=$VERIFY_FEATURE-twice signin.sh "$twice" /
VERIFY_SESSION=$VERIFY_FEATURE-twice pw.sh run-code "async page => {
  const second = await page.context().newPage();
  try {
    await second.goto('$WEB/');
    await second.getByRole('heading', { name: 'Skipper for hire?', level: 2 }).waitFor();
    await second.getByRole('banner').getByRole('button', { name: 'Become a skipper' }).waitFor();
    await page.getByRole('banner').getByRole('button', { name: 'Become a skipper' }).click();
    await page.waitForURL(/\/listing\/crew\/\d+\/personal/);
    const answered = second.waitForResponse(response => response.url().includes('/api/business/listings/skippers') && response.request().method() === 'POST');
    await second.getByRole('banner').getByRole('button', { name: 'Become a skipper' }).click();
    const status = (await answered).status();
    if (status !== 400) throw new Error('the second draft answered ' + status);
    await second.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    const path = await second.evaluate(() => location.pathname);
    if (path !== '/') throw new Error('the second tab moved to ' + path);
    await second.screenshot({ path: '$EVIDENCE/second-draft.png' });
  } finally {
    await second.close();
  }
}" > /dev/null
draft_of "$twice" twice > /dev/null

step "Business account" "A business account opens /; the band, the header and the footer have no Become a skipper entry."
VERIFY_SESSION=$VERIFY_FEATURE-business signin.sh "$business" /
VERIFY_SESSION=$VERIFY_FEATURE-business pw.sh run-code "async page => {
  await page.getByRole('contentinfo').getByRole('link', { name: 'Privacy policy' }).waitFor();
  await page.getByRole('heading', { name: 'How booking works', level: 2 }).waitFor();
  if (await page.getByRole('heading', { name: 'Skipper for hire?' }).count()) throw new Error('the band shows for a business account');
  if (await page.getByRole('banner').getByRole('button', { name: 'Become a skipper' }).count()) throw new Error('the header entry shows for a business account');
  if (await page.getByRole('banner').getByRole('link', { name: 'Become a skipper' }).count()) throw new Error('the header link shows for a business account');
  if (await page.getByRole('contentinfo').getByText('Become a skipper').count()) throw new Error('the footer entry shows for a business account');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-business pw.sh screenshot --filename="$EVIDENCE/business-home.png" > /dev/null
