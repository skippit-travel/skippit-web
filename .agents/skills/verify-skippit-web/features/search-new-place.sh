# A skipper who departs from a whole region is found at a marina an admin adds to that region later, and can be booked there.
# touches: src/components/public/search/search-widget.tsx src/components/general/places/place-picker.tsx src/pages/profiles/[id].tsx src/components/public/product/product-availability-form.tsx
# covers: /, /search, /profiles/[id]
# expects: a marina added under a region a skipper departs from is offered by the place search at once, and searching it lists that skipper (search-widget.tsx: SearchWidget; place-picker.tsx: PlacePicker) -> Find at the new marina
# expects: the profile opened from that search has the new marina chosen as its only departure inside the searched place (profiles/[id].tsx: SkipperPage; product-availability-form.tsx: ProductAvailabilityForm) -> Find at the new marina
# expects: a profile opened with the region as place offers every marina the skipper covers inside it, the new one among them (profiles/[id].tsx: SkipperPage; product-availability-form.tsx: ProductAvailabilityForm) -> Choose from the region

s=verify-search-new-place
admin=$s-admin@example.com
marina=$s-marina-$((EPOCHSECONDS % 100000))
from=$(date -d '+40 days' +%F)
to=$(date -d '+43 days' +%F)
attica=$(place.sh ref Attica)
admin_api() { api.sh --as "$admin" "$@"; }

cleanup() {
  skipper.sh delete "$s" > /dev/null || true
  db.sh "delete from skp_place where kind = 'DEPARTURE_POINT' and name->>'textEN' like '$s-marina-%'" > /dev/null || true
}

step "Add a marina to a covered region" "A skipper departs from Attica as a whole; an admin then adds a new marina directly under Attica; the skipper's departures include it at once."
cleanup
account.sh create "$admin" admin Verify Admin > /dev/null
id=$(skipper.sh create "$s" --area Attica | jq -er .skipperId)
point=$(admin_api POST /api/admin/places "$(jq -nc --arg n "$marina" --arg p "$attica" '{status: "ACTIVE", kind: "DEPARTURE_POINT", parent: $p, nameTranslations: {textEN: $n}, aliases: []}')" | jq -er .ref)
api.sh GET "/api/product/crew/$id/departures" | tee "$EVIDENCE/departures.json" | jq -e --arg r "$point" 'any(.ref == $r)' > /dev/null

step "Find at the new marina" "On the home page with dates, search Where for the new marina and choose it, then Search; the skipper results list the skipper, and its profile has the new marina chosen as departure."
pw.sh open "$WEB/?from=$from&to=$to" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: /^Where/ }).click();
  await page.getByRole('dialog').getByRole('combobox').fill('$marina');
  const option = page.getByRole('listbox').getByRole('option', { name: /^$marina/ });
  await option.waitFor();
  if ((await option.innerText()) !== '$marina\nAttica, Greece') throw new Error('the new marina shows as ' + await option.innerText());
  await option.click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.waitForFunction(expected => location.pathname + decodeURIComponent(location.search) === expected, '/search?from=$from&to=$to&place=$point');
  await page.getByRole('link', { name: /$s v[.]/ }).first().waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/results.png" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('link', { name: /$s v[.]/ }).first().click();
  await page.waitForURL(url => url.pathname === '/profiles/$id');
  const departure = page.getByRole('complementary').getByRole('combobox', { name: 'Departure' });
  await departure.waitFor();
  await page.waitForFunction(select => select.value === '$point', await departure.elementHandle());
  const options = (await departure.locator('option').allTextContents()).slice(1);
  if (options.length !== 1 || !options[0].startsWith('$marina')) throw new Error('departures inside the marina are ' + options.join('|'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/profile-new-marina.png" > /dev/null

step "Choose from the region" "Open the profile with Attica as place; the Departure field offers Alimos Marina, Olympic Marina and the new marina, only marinas inside Attica, and none is chosen yet."
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$id?from=$from&to=$to&place=$attica');
  const departure = page.getByRole('complementary').getByRole('combobox', { name: 'Departure' });
  await departure.locator('option', { hasText: '$marina' }).waitFor({ state: 'attached' });
  const options = (await departure.locator('option').allTextContents()).slice(1);
  const names = options.map(text => text.split(' · ')[0]);
  for (const name of ['Alimos Marina', 'Olympic Marina', '$marina']) if (!names.includes(name)) throw new Error(name + ' is not offered: ' + options.join('|'));
  if (!options.every(text => text.includes('Attica'))) throw new Error('a departure outside Attica is offered: ' + options.join('|'));
  if (await departure.inputValue() !== '') throw new Error('a departure is chosen: ' + await departure.inputValue());
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/profile-region.png" > /dev/null
