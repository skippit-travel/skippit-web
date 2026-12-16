# Open a skipper's public profile page, see what it shows, and from it start a booking request.
# touches: src/components/public/product/crew/business-profile.tsx src/components/public/product/product-aside.tsx src/components/public/product/product-container.tsx src/components/public/product/product-main.tsx src/components/public/product/product-section.tsx src/components/public/product/product-summary.tsx src/hooks/book/use-check-availability.ts src/hooks/me/use-skipper-me-info.ts src/pages/profiles/[id].tsx
# covers: /profiles/[id]
# expects: an unknown skipper id shows the Not Found image and no profile or booking widget ([id].tsx: SkipperPage) -> Open unknown profile
# expects: the profile shows the skipper's public name, type, New member and the member-since month (business-profile.tsx: BusinessProfile) -> Open profile
# expects: the avatar is the skipper's own photo (business-profile.tsx: BusinessProfile) -> Open profile
# expects: the bio shows under About me (business-profile.tsx: BusinessProfile) -> Open profile
# expects: the gallery photos show alongside the portrait (business-profile.tsx: BusinessProfile) -> Open profile
# expects: Speaks lists the skipper's languages (business-profile.tsx: BusinessProfile, DetailList) -> Open profile
# expects: Licences lists the skipper's licence types (business-profile.tsx: BusinessProfile, DetailList) -> Open profile
# expects: Qualifications lists each qualification by its title (business-profile.tsx: BusinessProfile) -> Open profile
# expects: a custom qualification without a catalogue title shows its own text (business-profile.tsx: BusinessProfile) -> Show custom qualification
# expects: a detail list with no items is not shown, such as Departs from and Cruises around for a draft without areas (business-profile.tsx: DetailList) -> Open draft as owner
# expects: Departs from lists the skipper's departure areas and Cruises around its cruising areas, each with the place above it, named in the page's language ([id].tsx: SkipperPage; business-profile.tsx: BusinessProfile, DetailList; location-helpers.ts: placeLabel) -> Open profile
# expects: no Download CV link shows without a CV (business-profile.tsx: BusinessProfile) -> Open profile
# expects: a skipper with a CV shows a Download CV link that opens the file in a new tab (business-profile.tsx: BusinessProfile) -> Show trips and CV
# expects: a skipper with completed trips shows how many instead of New member (business-profile.tsx: BusinessProfile) -> Show trips and CV
# expects: visitors who do not own the listing see no Edit profile link (business-profile.tsx: BusinessProfile) -> Open profile, Traveller starts a booking
# expects: the owner of a published listing sees Edit profile, which opens the listing management page (business-profile.tsx: BusinessProfile; use-skipper-me-info.ts: useSkipperMeInfo) -> Open published listing as owner
# expects: the owner of a draft listing sees Edit profile, which opens the first step of the listing wizard (business-profile.tsx: BusinessProfile) -> Open draft as owner
# expects: the owner of a draft listing can open it, and an account without a photo shows the placeholder avatar (business-profile.tsx: BusinessProfile) -> Open draft as owner
# expects: the About me section is hidden without a bio (business-profile.tsx: BusinessProfile) -> Open draft as owner
# expects: no gallery opens without gallery photos (business-profile.tsx: BusinessProfile) -> Open draft as owner
# expects: the qualifications section is hidden without qualifications and without a CV (business-profile.tsx: BusinessProfile) -> Open draft as owner
# expects: the main column has an introduction and two titled sections (product-main.tsx: ProductMain, product-section.tsx: ProductSection) -> Check layout
# expects: the booking widget sits in a side column to the right of the main column on a wide screen (product-container.tsx: ProductContainer, product-aside.tsx: ProductAside) -> Check layout
# expects: the offer of the chosen dates comes from the availability check and shows in euros, not cents (use-check-availability.ts: useCheckAvailability) -> Open priced dates
# expects: a signed-out visit does not ask for me-info (use-skipper-me-info.ts: useSkipperMeInfo) -> Open profile
# expects: a signed-in visit asks for me-info and a traveller who is not the owner is not flagged as owner (use-skipper-me-info.ts: useSkipperMeInfo) -> Traveller starts a booking
# expects: Request to book opens the booking page of the skipper with the dates, guests and departure of the profile address ([id].tsx: SkipperPage) -> Traveller starts a booking
# expects: the booking page summarises a new skipper with a link back to the profile (product-summary.tsx: ProductSummary) -> Traveller starts a booking
# shares: platform-settings: the platform high season dates, set when missing

marina=$(place.sh ref 'Olympic Marina')
skp=verify-profiles-skipper-profile
draft=verify-profiles-skipper-draft
traveller=$skp-user@example.com
owner=$skp-owner@example.com
draft_owner=$draft-owner@example.com
since=$(LC_ALL=C date +'%b %Y')

cleanup() { skipper.sh delete "$skp" || true; skipper.sh delete "$draft" || true; }

step "Open unknown profile" "Open /profiles/999999999; the Not Found image shows, with no profile heading and no Request to book button."
cleanup
trips-settings.sh seasons > /dev/null
info=$(skipper.sh create "$skp")
id=$(jq -r .skipperId <<< "$info")
from=$(jq -r .from <<< "$info")
name=$(api.sh GET "/api/product/crew/$id" | jq -er .name)
bio="$skp skipper bio: ten years sailing the Cyclades."
pw.sh open "$WEB/profiles/999999999" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('img', { name: 'Not Found' }).waitFor();
  if (await page.getByRole('heading', { level: 1 }).count()) throw new Error('a missing skipper shows a profile heading');
  if (await page.getByRole('button', { name: 'Request to book' }).count()) throw new Error('a missing skipper shows the booking widget');
}" > /dev/null

step "Open profile" "A signed-out visitor opens the profile; it shows the name, facts, bio, photo, languages, licences, departure and cruising areas and qualification, with no CV, no Edit profile and no me-info request; in Greek the areas are named in Greek."
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id');
  await page.getByRole('heading', { level: 1, name: '$name' }).waitFor();
  const intro = page.locator('section').filter({ has: page.locator('h1') });
  for (const fact of ['Professional Skipper', 'New member', 'Member since $since']) await intro.getByText(fact, { exact: true }).waitFor();
  await page.getByRole('heading', { level: 2, name: 'About me' }).waitFor();
  await page.getByText('$bio', { exact: true }).waitFor();
  if (await page.getByRole('button', { name: /^Open photo/ }).count() !== 1) throw new Error('expected one gallery photo');
  if (await page.getByRole('button', { name: /Show all/ }).count()) throw new Error('one photo offers Show all');
  const items = async title => (await page.getByRole('heading', { level: 3, name: title }).locator('xpath=..').getByRole('listitem').allTextContents()).sort().join();
  if (await items('Speaks') !== 'English,Greek') throw new Error('Speaks is ' + await items('Speaks'));
  if (await items('Licences') !== 'Motorboat,Sailboat') throw new Error('Licences is ' + await items('Licences'));
  if (await items('Departs from') !== 'Olympic Marina, Lavrio') throw new Error('Departs from is ' + await items('Departs from'));
  if (await items('Cruises around') !== 'Cyclades, Greece') throw new Error('Cruises around is ' + await items('Cruises around'));
  await page.getByRole('heading', { level: 3, name: 'Qualifications', exact: true }).waitFor();
  await page.getByRole('listitem').filter({ hasText: 'International Certificate of Competence' }).waitFor();
  if (await page.getByRole('link', { name: 'Download CV' }).count()) throw new Error('a skipper without a CV shows Download CV');
  if (await page.getByRole('link', { name: 'Edit profile' }).count()) throw new Error('a visitor sees Edit profile');
  const avatar = decodeURIComponent(await page.locator('main img').first().getAttribute('src'));
  if (!avatar.includes('--1440.jpg')) throw new Error('the avatar is not the skipper photo: ' + avatar);
  await page.waitForFunction(() => performance.getEntriesByType('resource').some(entry => entry.name.includes('/api/availability')));
  const meInfo = await page.evaluate(() => performance.getEntriesByType('resource').filter(entry => entry.name.includes('/me-info')).length);
  if (meInfo) throw new Error('a signed-out visit asked for me-info ' + meInfo + ' times');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/profile.png" > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/el/profiles/$id');
  const items = async title => (await page.getByRole('heading', { level: 3, name: title }).locator('xpath=..').getByRole('listitem').allTextContents()).join();
  await page.getByRole('heading', { level: 3, name: 'Αναχωρεί από' }).waitFor();
  if (await items('Αναχωρεί από') !== 'Ολυμπιακή Μαρίνα, Λαύριο') throw new Error('Greek Departs from is ' + await items('Αναχωρεί από'));
  if (await items('Ταξιδεύει σε') !== 'Κυκλάδες, Ελλάδα') throw new Error('Greek Cruises around is ' + await items('Ταξιδεύει σε'));
  await page.goto('$WEB/profiles/$id');
  await page.getByRole('heading', { level: 3, name: 'Departs from' }).waitFor();
}" > /dev/null

step "Check layout" "On the open profile, three sections sit in the main column with a visible title on two of them, and the booking widget's side column is right of them."
pw.sh run-code "async page => {
  const layout = await page.evaluate(() => {
    const main = document.querySelector('main');
    const sections = [...main.querySelectorAll('section')];
    const aside = main.querySelector('aside');
    return {
      sections: sections.length,
      titled: sections.filter(section => section.firstElementChild?.tagName === 'H2').length,
      firstTitled: sections[0].firstElementChild?.tagName === 'H2',
      asideLeft: aside.getBoundingClientRect().left,
      sectionsRight: Math.max(...sections.map(section => section.getBoundingClientRect().right)),
      asideHasRequest: [...aside.querySelectorAll('button')].some(button => button.textContent === 'Request to book'),
    };
  });
  if (layout.sections !== 3 || layout.titled !== 2 || layout.firstTitled) throw new Error('sections: ' + JSON.stringify(layout));
  if (!(layout.asideLeft > layout.sectionsRight) || !layout.asideHasRequest) throw new Error('aside: ' + JSON.stringify(layout));
}" > /dev/null

step "Open priced dates" "Open the profile with dates in the address; the widget shows the amount, fees, VAT and total in euros as the availability check returns them in cents."
d1=$(date -d "$from +2 days" +%F)
d2=$(date -d "$from +5 days" +%F)
offer=$(api.sh GET "/api/availability/check/$id?from=$d1&to=$d2" | tee "$EVIDENCE/offer.json")
money() { LC_ALL=C printf '€%.2f' "$(jq -r ".offer.$1 / 100" <<< "$offer")"; }
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id?from=$d1&to=$d2');
  await page.getByText('Price for your dates').waitFor();
  const amount = async label => (await page.locator('dt', { hasText: label }).locator('xpath=following-sibling::dd').innerText()).trim();
  const expected = { '3 days trip': '$(money amount)', 'Skippit fees': '$(money commission)', 'VAT': '$(money vat)', 'Total': '$(money total)' };
  for (const [label, value] of Object.entries(expected)) {
    const shown = await amount(label);
    if (shown !== value) throw new Error(label + ' shows ' + shown + ', expected ' + value);
  }
}" > /dev/null

step "Traveller starts a booking" "A signed-in traveller opens the profile with dates, guests and departure, sees no Edit profile, and Request to book opens /book/skippers/<id> with the same dates, guests and departure and a summary of the new skipper."
account.sh create "$traveller" user Verify Traveller > /dev/null
signin.sh "$traveller" "/profiles/$id?from=$d1&to=$d2&guests=2&departure=$marina"
pw.sh run-code "async page => {
  await page.getByRole('heading', { level: 1, name: '$name' }).waitFor();
  await page.waitForFunction(() => performance.getEntriesByType('resource').some(entry => entry.name.includes('/me-info')));
  if (await page.getByRole('link', { name: 'Edit profile' }).count()) throw new Error('a traveller sees Edit profile');
  await page.getByRole('button', { name: 'Request to book' }).click();
  await page.waitForURL(/\/book\/skippers\/$id\?/);
  const query = await page.evaluate(() => JSON.stringify(Object.fromEntries([...new URL(location.href).searchParams].sort())));
  const expected = JSON.stringify({ departure: '$marina', from: '$d1', guests: '2', to: '$d2' });
  if (query !== expected) throw new Error('booking address query is ' + query + ', expected ' + expected);
  await page.getByRole('heading', { level: 1, name: 'Request to book' }).waitFor();
  const link = page.getByRole('link', { name: '$name Skipper · New member' });
  await link.waitFor();
  if (await link.getAttribute('href') !== '/profiles/$id?from=$d1&to=$d2') throw new Error('summary link is ' + await link.getAttribute('href'));
  if (await link.getAttribute('target') !== '_blank') throw new Error('summary link does not open a new tab');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/booking-page.png" > /dev/null

step "Show trips and CV" "After one completed trip and a CV are added, the profile shows 1 completed trip and a Download CV link."
booking=$(booking.sh create "$skp" --offset 3)
db.sh "update skp_booking set book_status = 'APPROVED', payment_status = 'PAYMENT_CONFIRMED', date_from = current_date - 3, date_to = current_date - 2 where id = $(jq -r .bookingId <<< "$booking")" > /dev/null
cv=$(mktemp "$EVIDENCE/cv.XXXXXX.pdf")
printf '%%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]>>endobj\ntrailer<</Root 1 0 R>>\n%%%%EOF\n' > "$cv"
owner_token=$(account.sh token "$owner")
curl -fsS --max-time 30 -H "Authorization: Bearer $owner_token" -H 'Accept: application/json' --form-string 'meta={}' -F uploadType=CV -F "owner=$id" -F "file=@$cv;type=application/pdf" "$API/api/media" > /dev/null
profile=$(api.sh GET "/api/product/crew/$id" | tee "$EVIDENCE/profile.json")
jq -e '.completedTrips == 1 and (.cv.url | length > 0)' <<< "$profile" > /dev/null
cv_url=$(jq -r .cv.url <<< "$profile")
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id');
  await page.getByRole('heading', { level: 1, name: '$name' }).waitFor();
  const intro = page.locator('section').filter({ has: page.locator('h1') });
  for (const fact of ['Professional Skipper', '1 completed trip', 'Member since $since']) await intro.getByText(fact, { exact: true }).waitFor();
  const cvLink = page.getByRole('link', { name: 'Download CV' });
  await cvLink.waitFor();
  if (await cvLink.getAttribute('href') !== '$cv_url') throw new Error('CV link is ' + await cvLink.getAttribute('href'));
  if (await cvLink.getAttribute('target') !== '_blank') throw new Error('the CV link does not open a new tab');
  const qualifications = (await page.getByRole('heading', { level: 3, name: 'Qualifications', exact: true }).locator('xpath=..').getByRole('listitem').allTextContents()).join();
  if (!qualifications.startsWith('International Certificate') || qualifications.includes(',')) throw new Error('qualifications are ' + qualifications);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/profile-complete.png" > /dev/null

step "Open published listing as owner" "The listing's owner opens the profile; Edit profile shows and opens /business/listings/skippers/<id>."
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" "/profiles/$id"
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const link = page.getByRole('link', { name: 'Edit profile' });
  await link.waitFor();
  if (await link.getAttribute('href') !== '/business/listings/skippers/$id') throw new Error('Edit profile links to ' + await link.getAttribute('href'));
  await link.click();
  await page.waitForURL('**/business/listings/skippers/$id');
}" > /dev/null

step "Open draft as owner" "The owner of a draft listing with no photo, bio, languages or qualifications opens its profile; it shows the placeholder avatar and no empty sections, and Edit profile opens the first wizard step."
draft_owner_session=$VERIFY_FEATURE-draft
account.sh create "$draft_owner" business Draft Owner > /dev/null
draft_id=$(api.sh --as "$draft_owner" POST /api/business/listings/skippers | jq -er .id)
draft_name=$(api.sh --as "$draft_owner" GET "/api/product/crew/$draft_id" | jq -er .name)
VERIFY_SESSION=$draft_owner_session signin.sh "$draft_owner" "/profiles/$draft_id"
VERIFY_SESSION=$draft_owner_session pw.sh run-code "async page => {
  await page.getByRole('heading', { level: 1, name: '$draft_name' }).waitFor();
  const intro = page.locator('section').filter({ has: page.locator('h1') });
  for (const fact of ['New member', 'Member since $since']) await intro.getByText(fact, { exact: true }).waitFor();
  if (await page.getByRole('button', { name: /^Open photo/ }).count()) throw new Error('empty profile has a gallery');
  for (const title of ['About me', 'Speaks', 'Licences', 'Departs from', 'Cruises around', 'Qualifications']) {
    if (await page.getByRole('heading', { name: title }).count()) throw new Error('an empty profile shows ' + title);
  }
  if (await page.getByRole('link', { name: 'Download CV' }).count()) throw new Error('an empty profile shows Download CV');
  const avatar = decodeURIComponent(await page.locator('main img').first().getAttribute('src'));
  if (!avatar.includes('/img/user-placeholder')) throw new Error('the avatar is not the placeholder: ' + avatar);
  const link = page.getByRole('link', { name: 'Edit profile' });
  await link.waitFor();
  if (await link.getAttribute('href') !== '/listing/crew/$draft_id/personal') throw new Error('Edit profile links to ' + await link.getAttribute('href'));
}" > /dev/null
VERIFY_SESSION=$draft_owner_session pw.sh screenshot --filename="$EVIDENCE/draft-profile.png" > /dev/null

step "Show custom qualification" "A custom qualification without a catalogue entry is added to the skipper; the profile opens and lists its text next to the catalogue qualification."
db.sh "insert into skp_crew_qualification_assoc (id, crew_fk, photo_fk, qualification_fk, other) values (nextval('skp_crew_qualification_assoc_seq'), $id, null, null, '$skp-sea-rescue')" > /dev/null
api.sh GET "/api/product/crew/$id" | jq -e --arg other "$skp-sea-rescue" '.qualifications | map(.other) | index($other) != null' > /dev/null
pw.sh run-code "async page => {
  page.setDefaultTimeout(10000);
  await page.goto('$WEB/profiles/$id');
  await page.getByRole('heading', { level: 1, name: '$name' }).waitFor();
  const qualifications = (await page.getByRole('heading', { level: 3, name: 'Qualifications', exact: true }).locator('xpath=..').getByRole('listitem').allTextContents()).sort();
  if (qualifications.length !== 2 || !qualifications.includes('$skp-sea-rescue')) throw new Error('qualifications are ' + qualifications.join(' | '));
}" > /dev/null
