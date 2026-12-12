# Walk a new skipper listing through its first wizard step: fill the personal details, save drafts with Next, Back, the side nav and Save & Exit.
# touches: src/components/business/profile/crew-listing-personal-details.tsx src/components/layout/listing/listing-buttons.tsx src/components/layout/listing/listing-nav.tsx src/hooks/listings/use-crew-listing.ts src/hooks/listings/use-listing.ts src/pages/listing/crew/[id]/[step].tsx src/components/general/fields/date-picker-field.tsx src/components/general/inputs/date-picker-input.tsx
# covers: /listing/crew/[id]/[step]
# expects: the tab title and the heading name the current step, which comes from the address (use-listing.ts: useListing; [step].tsx: SkipperListingPage) -> Open step one
# expects: a draft's saved values prefill the personal details form (use-crew-listing.ts: useCrewListing) -> Open step one
# expects: the side nav lists the four steps and marks the current one (listing-nav.tsx: ListingNav) -> Open step one
# expects: the first step has no Back button (listing-buttons.tsx: ListingButtons) -> Open step one
# expects: the display name preview shows the first name and the initial of the last name, and disappears when both are empty (crew-listing-personal-details.tsx: CrewListingPersonalDetails) -> Names and display name
# expects: a cleared required name shows its message when the field is left ([step].tsx: SkipperListingPage) -> Names and display name
# expects: the date of birth picker offers nobody younger than 18 (crew-listing-personal-details.tsx: CrewListingPersonalDetails) -> Date of birth limit
# expects: a click reaches the date of birth picker's month and year dropdowns, and choosing in them moves the calendar (date-picker-input.tsx: DatePickerInput) -> Date of birth dropdowns
# expects: Next saves the draft with its step and opens the next step ([step].tsx: draftSave, [step].tsx: onDraftSave, use-crew-listing.ts: draftSave, use-listing.ts: onDraftSave, listing-buttons.tsx: ListingButtons) -> Next with missing fields
# expects: a save reports the step's missing fields, and the nav marks that visited step with an error (use-crew-listing.ts: draftSave, listing-nav.tsx: ListingNav) -> Next with missing fields
# expects: a business account's save does not refresh its token (use-listing.ts: onDraftSave) -> Next with missing fields
# expects: Back saves the draft and returns to the previous step (listing-buttons.tsx: ListingButtons, use-listing.ts: onDraftSave) -> Back shows saved errors
# expects: the errors a save returned show on the step at once, before any field is touched ([step].tsx: SkipperListingPage) -> Back shows saved errors
# expects: the errors stored with the listing show again after a reload (use-crew-listing.ts: useCrewListing) -> Back shows saved errors
# expects: Next stores the names, phone and languages and clears the step's errors (crew-listing-personal-details.tsx: CrewListingPersonalDetails, use-crew-listing.ts: draftSave) -> Fill and save step one
# expects: saving an earlier step keeps the furthest step already visited (use-listing.ts: getLastVisitedStep) -> Fill and save step one
# expects: a visited step without errors shows a check in the nav (listing-nav.tsx: ListingNav) -> Reopen step one
# expects: a nav jump to a later step records the step before the target as the furthest visited (use-listing.ts: getLastVisitedStep, use-listing.ts: stepKeys) -> Jump forward
# expects: the last step shows Submit for Review instead of Next (listing-buttons.tsx: ListingButtons) -> Jump forward
# expects: a nav jump to a later step never lowers the furthest visited step (use-listing.ts: getLastVisitedStep) -> Keep furthest step
# expects: Back on the last step records that step as visited (use-listing.ts: getLastVisitedStep) -> Back from last step
# expects: a draft save the backend fails shows "Your listing could not be saved. Please try again." and stays on the step (use-listing.ts: onDraftSave) -> Save and exit
# expects: Save & Exit saves the draft and opens the business listings (use-listing.ts: onDraftSave, [step].tsx: SkipperListingPage) -> Save and exit
# expects: an address that is no step shows the generic title and no step heading ([step].tsx: SkipperListingPage) -> Unknown step
# expects: Next on an unknown step saves the draft and stays on the page (use-listing.ts: onDraftSave) -> Unknown step
# expects: a nav click on an unknown step saves the draft and opens the clicked step (use-listing.ts: onDraftSave) -> Unknown step
# expects: a listing id that is not a number sends no save (use-crew-listing.ts: draftSave) -> Invalid listing id
# expects: an account without business rights refreshes its token after a save (use-listing.ts: onDraftSave) -> Traveller refresh
# expects: a picked birthday is stored as that calendar day (crew-listing-personal-details.tsx: CrewListingPersonalDetails, date-picker-field.tsx: DatePickerField, date-picker-input.tsx: DatePickerInput, date.ts: formatDateOnly, parseDateOnly) -> Birthday stored as picked

prefix=verify-wizard-steps
owner=$prefix-owner@example.com
stamp=${EPOCHSECONDS: -5}
travellerprefix=$prefix-t$stamp
traveller=$travellerprefix-owner@example.com
first=Ann-$EPOCHSECONDS
last=Lee-$EPOCHSECONDS
exitname=Exit-$EPOCHSECONDS
maxyear=$(date -d '-18 years' +%Y)

cleanup() {
  wizard-draft.sh delete "$prefix" || true
  wizard-draft.sh delete "$travellerprefix" || true
  api.sh --as "$owner" PUT /api/settings/personal/name '{"firstName":"Verify","lastName":"Steps"}' > /dev/null || true
}
listing() { api.sh --as "$owner" GET "/api/business/listings/skippers/$id"; }
settle="await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));"
navstep="const navStep = n => page.getByRole('navigation', { name: 'Listing steps' }).locator('li').nth(n - 1).getByRole('button');"

step "Open step one" "A new draft opens at the personal step: tab title and heading say Personal Details, the nav marks step 1, there is no Back button, and the owner's names are prefilled."
account.sh create "$owner" business Verify Steps > /dev/null
cleanup
id=$(api.sh --as "$owner" POST /api/business/listings/skippers | jq -er .id)
signin.sh "$owner" /settings
pw.sh run-code "async page => {
  $navstep
  await page.goto('$WEB/listing/crew/$id/personal');
  await page.getByRole('heading', { name: 'Personal Details', level: 1 }).waitFor();
  await page.waitForFunction(() => document.querySelector('input[name=firstName]')?.value === 'Verify');
  await page.waitForFunction(() => document.title === 'Listing | Personal Details');
  if (await page.getByRole('textbox', { name: 'Last name' }).inputValue() !== 'Steps') throw new Error('the last name is not prefilled');
  await page.getByText('Verify S.', { exact: true }).waitFor();
  for (const [n, name] of [[1, 'Personal Details'], [2, 'Profile'], [3, 'Licence'], [4, 'Company Details']]) {
    await navStep(n).filter({ hasText: name }).waitFor();
  }
  if (await page.locator('nav[aria-label=\"Listing steps\"] [aria-current=step]').count() !== 1) throw new Error('the nav does not mark exactly one step');
  await navStep(1).and(page.locator('[aria-current=step]')).waitFor();
  if (await page.locator('nav[aria-label=\"Listing steps\"] svg').count()) throw new Error('a step is marked visited on a new draft');
  if (await page.getByRole('button', { name: 'Back', exact: true }).count()) throw new Error('the first step shows a Back button');
  await page.getByRole('button', { name: 'Next', exact: true }).waitFor();
}" > /dev/null
listing | jq -e '.values.step == "STEP_0" and .values.firstName == "Verify"' > /dev/null

step "Names and display name" "Typing names updates the public display name preview; clearing both removes it and leaving the empty fields shows both required messages."
pw.sh run-code "async page => {
  const firstName = page.getByRole('textbox', { name: 'First name' });
  const lastName = page.getByRole('textbox', { name: 'Last name' });
  const preview = page.locator('main strong');
  await firstName.fill('Ann');
  await lastName.fill('');
  await preview.filter({ hasText: /^Ann\$/ }).waitFor();
  await lastName.fill('Lee');
  await preview.filter({ hasText: /^Ann L\.\$/ }).waitFor();
  await firstName.fill('');
  await lastName.fill('');
  await preview.waitFor({ state: 'detached' });
  await firstName.blur();
  await page.getByText('First name is required').waitFor();
  await lastName.focus();
  await lastName.blur();
  await page.getByText('Last name is required').waitFor();
  await firstName.fill('Ann');
  await lastName.fill('Lee');
  await page.getByText('First name is required').waitFor({ state: 'detached' });
  await page.getByText('Last name is required').waitFor({ state: 'detached' });
}" > /dev/null

step "Date of birth limit" "The date of birth picker opens in the month 18 years ago, has no later month, and its last year is 18 years ago."
pw.sh run-code "async page => {
  await page.getByText('Select your date of birth').click();
  await page.getByRole('button', { name: 'Go to the Next Month' }).waitFor();
  if (!await page.getByRole('button', { name: 'Go to the Next Month' }).isDisabled()) throw new Error('the picker offers months after the 18 year limit');
  const years = await page.getByRole('combobox', { name: 'Choose the Year' }).locator('option').allTextContents();
  if (years[years.length - 1] !== '$maxyear') throw new Error('the last year is ' + years[years.length - 1] + ', not $maxyear');
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
}" > /dev/null

step "Date of birth dropdowns" "Open the date of birth picker, click the year and month dropdowns and choose 1985 and May; the calendar shows May 1985, and its previous and next buttons still move it."
pw.sh run-code "async page => {
  await page.getByText('Select your date of birth').click();
  for (const [name, option] of [['Choose the Year', '1985'], ['Choose the Month', 'May']]) {
    const dropdown = page.getByRole('combobox', { name });
    await dropdown.click({ trial: true });
    await dropdown.selectOption(option);
  }
  await page.getByRole('grid', { name: 'May 1985' }).waitFor();
  await page.screenshot({ path: '$EVIDENCE/date-of-birth-dropdowns.png' });
  await page.getByRole('button', { name: 'Go to the Previous Month' }).click();
  await page.getByRole('grid', { name: 'April 1985' }).waitFor();
  await page.getByRole('button', { name: 'Go to the Next Month' }).click();
  await page.getByRole('grid', { name: 'May 1985' }).waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
}" > /dev/null

step "Next with missing fields" "With names filled but no birthday, phone or language, choose Next; the profile step opens, the draft is stored with step STEP_1 and the three missing fields, the nav flags step 1, and no token refresh happens."
pw.sh run-code "async page => {
  $navstep
  const refreshes = [];
  page.on('request', r => { if (r.method() === 'POST' && r.url().includes('/authentication/refresh')) refreshes.push(r.url()); });
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/profile');
  await page.getByRole('heading', { name: 'Profile', level: 1, exact: true }).waitFor();
  await navStep(2).and(page.locator('[aria-current=step]')).waitFor();
  await navStep(1).getByText('This step has errors').waitFor();
  if (await page.getByText('This step has errors').count() !== 1) throw new Error('more than one step is flagged');
  $settle
  if (refreshes.length) throw new Error('a business account refreshed its token after saving');
}" > /dev/null
listing | jq -e '.values.step == "STEP_1" and .values.firstName == "Ann" and .values.lastName == "Lee" and (.errors.STEP_1 | has("birthday") and has("languages") and has("phone"))' > /dev/null

step "Back shows saved errors" "On the profile step choose Back; the personal step opens with the missing-field messages showing, step 2 is visited and flagged too, and the same messages show after a reload."
pw.sh run-code "async page => {
  $navstep
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/personal');
  for (const message of ['Date of birth is required', 'Phone is required', 'Language is required']) await page.getByText(message).waitFor();
  await navStep(2).getByText('This step has errors').waitFor();
  await page.reload();
  await page.getByRole('textbox', { name: 'First name' }).waitFor();
  for (const message of ['Date of birth is required', 'Phone is required', 'Language is required']) await page.getByText(message).waitFor();
}" > /dev/null
listing | jq -e '.values.step == "STEP_2"' > /dev/null

step "Fill and save step one" "Fill both names, pick 20 May 1985, enter a Greek mobile number and choose Greek and French, then Next; the profile step opens, the stored values match and the furthest step stays STEP_2."
pw.sh run-code "async page => {
  $navstep
  await page.getByRole('textbox', { name: 'First name' }).fill('$first');
  await page.getByRole('textbox', { name: 'Last name' }).fill('$last');
  await page.getByText('Select your date of birth').click();
  await page.getByRole('combobox', { name: 'Choose the Year' }).selectOption('1985');
  await page.getByRole('combobox', { name: 'Choose the Month' }).selectOption('May');
  await page.getByRole('button', { name: /May 20th, 1985/ }).click();
  await page.getByText('20 May 1985').waitFor();
  const phoneInput = page.locator('input[name=phone]');
  await phoneInput.click();
  await page.keyboard.press('End');
  await phoneInput.pressSequentially('6912345678');
  await page.waitForFunction(() => document.querySelector('input[name=phone]')?.value.includes('691 234 5678'));
  await page.getByText('Select language').click();
  await page.getByRole('option', { name: 'Greek' }).click();
  await page.getByRole('option', { name: 'French' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/profile');
  await page.getByRole('heading', { name: 'Profile', level: 1, exact: true }).waitFor();
}" > /dev/null
listing | tee "$EVIDENCE/listing-step-one.json" | jq -e --arg f "$first" --arg l "$last" '.values.step == "STEP_2" and .values.firstName == $f and .values.lastName == $l and .values.phone.rawValue == "6912345678" and ([.values.languages[].description] | sort) == ["French", "Greek"] and (.errors.STEP_1 == null)' > /dev/null

step "Reopen step one" "Open step one again; the stored names, phone and languages show with no missing-field message, and from the profile step the nav shows a check on step 1."
pw.sh run-code "async page => {
  $navstep
  await page.goto('$WEB/listing/crew/$id/personal');
  await page.waitForFunction(() => document.querySelector('input[name=firstName]')?.value === '$first');
  if (await page.getByRole('textbox', { name: 'Last name' }).inputValue() !== '$last') throw new Error('the last name was not kept');
  const phone = await page.locator('input[name=phone]').inputValue();
  if (!phone.includes('691 234 5678')) throw new Error('the phone shows ' + phone);
  await page.getByText('Greek', { exact: true }).waitFor();
  await page.getByText('French', { exact: true }).waitFor();
  for (const message of ['Date of birth is required', 'Phone is required', 'Language is required']) {
    if (await page.getByText(message).count()) throw new Error(message + ' still shows');
  }
  await page.goto('$WEB/listing/crew/$id/profile');
  await page.getByRole('heading', { name: 'Profile', level: 1, exact: true }).waitFor();
  await navStep(1).locator('svg').waitFor();
  await navStep(1).getByText('This step has errors').waitFor({ state: 'detached' });
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/personal-saved.png" > /dev/null

step "Jump forward" "From step one choose Company Details in the side nav; the company step opens with Back and Submit for Review but no Next, and the draft's furthest step is STEP_3."
pw.sh run-code "async page => {
  $navstep
  await navStep(4).click();
  await page.waitForURL('**/listing/crew/$id/company');
  await page.getByRole('textbox', { name: 'Registered name' }).waitFor();
  await page.getByRole('button', { name: 'Submit for Review' }).waitFor();
  await page.getByRole('button', { name: 'Back', exact: true }).waitFor();
  if (await page.getByRole('button', { name: 'Next', exact: true }).count()) throw new Error('the last step shows Next');
  await navStep(4).and(page.locator('[aria-current=step]')).waitFor();
}" > /dev/null
listing | jq -e '.values.step == "STEP_3"' > /dev/null

step "Keep furthest step" "Open step one again and choose Profile in the side nav; the profile step opens and the furthest step is still STEP_3."
pw.sh run-code "async page => {
  $navstep
  await page.goto('$WEB/listing/crew/$id/personal');
  await page.waitForFunction(() => document.querySelector('input[name=firstName]')?.value === '$first');
  await navStep(2).click();
  await page.waitForURL('**/listing/crew/$id/profile');
  await page.getByRole('heading', { name: 'Profile', level: 1, exact: true }).waitFor();
}" > /dev/null
listing | jq -e '.values.step == "STEP_3"' > /dev/null

step "Back from last step" "On the company step choose Back; the licence step opens and the furthest step becomes STEP_4."
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$id/company');
  await page.getByRole('textbox', { name: 'Registered name' }).waitFor();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.waitForURL('**/listing/crew/$id/licence');
  await page.getByRole('heading', { name: 'Licence', level: 1, exact: true }).waitFor();
}" > /dev/null
listing | jq -e '.values.step == "STEP_4"' > /dev/null

step "Save and exit" "Change the first name and choose Save & Exit while the save fails; an error toast shows and the step stays. Choose it again; the business listings page opens and the draft stores the new name."
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$id/personal');
  await page.waitForFunction(() => document.querySelector('input[name=firstName]')?.value === '$first');
  await page.getByRole('textbox', { name: 'First name' }).fill('$exitname');
  const listing = url => url.pathname.endsWith('/api/business/listings/skippers/$id');
  await page.route(listing, route => route.request().method() === 'PUT' ? (route => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }, body: '' }))(route) : route.continue());
  try {
    await page.getByRole('button', { name: 'Save & Exit' }).click();
    await page.getByRole('alert').filter({ hasText: 'Your listing could not be saved. Please try again.' }).waitFor();
    if (!page.url().endsWith('/listing/crew/$id/personal')) throw new Error('a failed save left the step: ' + page.url());
  } finally {
    await page.unroute(listing);
  }
  await page.getByRole('button', { name: 'Save & Exit' }).click();
  await page.waitForURL('**/business/listings');
}" > /dev/null
listing | jq -e --arg f "$exitname" '.values.firstName == $f and .values.step == "STEP_4"' > /dev/null

step "Unknown step" "Open an address that is no step; the title is just Listing and no step heading shows. Next saves and stays; choosing Licence in the nav saves and opens the licence step."
pw.sh run-code "async page => {
  $navstep
  const [loaded] = await Promise.all([
    page.waitForResponse(r => r.request().method() === 'GET' && r.url().split('?')[0].endsWith('/api/business/listings/skippers/$id')),
    page.goto('$WEB/listing/crew/$id/other'),
  ]);
  await navStep(1).waitFor();
  $settle
  await page.waitForFunction(() => document.title === 'Listing');
  if (await page.locator('main h1').count()) throw new Error('an unknown step shows a heading');
  if (await page.locator('nav[aria-label=\"Listing steps\"] [aria-current=step]').count()) throw new Error('an unknown step is marked current');
  const [saved] = await Promise.all([
    page.waitForResponse(r => r.request().method() === 'PUT' && r.url().split('?')[0].endsWith('/api/business/listings/skippers/$id')),
    page.getByRole('button', { name: 'Next', exact: true }).click(),
  ]);
  if (saved.status() !== 200) throw new Error('the save answered ' + saved.status());
  $settle
  if (!page.url().endsWith('/listing/crew/$id/other')) throw new Error('Next left the unknown step: ' + page.url());
  await navStep(3).click();
  await page.waitForURL('**/listing/crew/$id/licence');
}" > /dev/null
listing | jq -e '.values.step == "STEP_4"' > /dev/null

step "Invalid listing id" "Open the wizard with a listing id that is not a number and choose Next; no save request is sent and the page stays."
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/abc/personal');
  await page.getByRole('navigation', { name: 'Listing steps' }).waitFor();
  $settle
  await page.waitForFunction(() => document.title === 'Listing');
  const saves = [];
  page.on('request', r => { if (r.method() === 'PUT') saves.push(r.url()); });
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  $settle
  $settle
  if (saves.length) throw new Error('a save was sent: ' + saves[0]);
  if (!page.url().endsWith('/listing/crew/abc/personal')) throw new Error('the page moved to ' + page.url());
}" > /dev/null

step "Traveller refresh" "A traveller account without business rights starts a draft and chooses Next; the page asks the backend for a fresh token after the save."
account.sh create "$traveller" user Ula Traveller > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-refresh signin.sh "$traveller" /settings
travellerid=$(api.sh --as "$traveller" POST /api/business/listings/skippers | jq -er .id)
VERIFY_SESSION=$VERIFY_FEATURE-refresh pw.sh run-code "async page => {
  await page.evaluate(listingId => window.next.router.push('/listing/crew/' + listingId + '/personal'), $travellerid);
  await page.waitForFunction(() => document.querySelector('input[name=firstName]')?.value === 'Ula');
  $settle
  const [refresh] = await Promise.all([
    page.waitForRequest(r => r.method() === 'POST' && r.url().includes('/authentication/refresh')),
    page.getByRole('button', { name: 'Next', exact: true }).click(),
  ]);
  await page.waitForURL('**/listing/crew/$travellerid/profile');
}" > /dev/null
api.sh --as "$traveller" GET "/api/business/listings/skippers/$travellerid" | jq -e '.values.step == "STEP_1"' > /dev/null

step "Birthday stored as picked" "The birthday picked as 20 May 1985 is stored as 1985-05-20 and the form shows 20 May 1985 after a reload."
listing | tee "$EVIDENCE/listing-birthday.json" | jq -e '.values.birthday == "1985-05-20"' > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/listing/crew/$id/personal');
  await page.waitForFunction(() => document.querySelector('input[name=firstName]')?.value === '$exitname');
  await page.getByText('20 May 1985').waitFor();
}" > /dev/null
