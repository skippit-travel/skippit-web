# Search for a trip and prepare its request in a browser west of UTC, and see the days searched for, not a day early.
# touches: src/utils/date.ts src/components/public/search/search-widget.tsx src/components/public/search/search-layout.tsx src/hooks/search-hooks.ts src/components/public/product/product-availability-form.tsx src/components/public/product/product-availability-widget-mobile.tsx src/hooks/book/use-check-availability.ts src/components/public/book/book-request.tsx src/components/public/book/offer-breakdown.tsx src/components/bookings/cancellation-policy.tsx
# expects: west of UTC the dates in the home address fill the search fields with the same days (search-widget.tsx: SearchWidget; date.ts: parseDateOnly) -> Search
# expects: west of UTC the filter bar shows the searched days and Show results keeps them in the address (search-layout.tsx: SearchLayout; search-hooks.ts: useSearch; date.ts: formatDateOnly) -> Search
# expects: west of UTC the profile shows the days in the address, the day before the first bookable day cannot be picked and the first one can (product-availability-form.tsx: ProductAvailabilityForm; use-check-availability.ts: useCheckAvailability) -> Open profile
# expects: west of UTC the days picked on a profile go into the address (product-availability-form.tsx: onRangeChange) -> Open profile
# expects: west of UTC the phone bar shows the days in the address (product-availability-widget-mobile.tsx: ProductAvailabilityWidgetMobile) -> Open profile on phone
# expects: west of UTC the request page shows the requested days and the refund dates (book-request.tsx: formatDay; cancellation-policy.tsx: CancellationPolicy) -> Open request
# shares: platform-settings: the high season dates, set when missing

marina=$(place.sh ref 'Olympic Marina')
prefix=verify-search-west-$((EPOCHSECONDS % 100000))

cleanup() { skipper.sh delete "$prefix" || true; }
text_day() { LC_ALL=C date -d "$1" '+%a, %-d %b %Y'; }
field_day() { LC_ALL=C date -d "$1" '+%-d %b %Y'; }
short_day() { LC_ALL=C date -d "$1" '+%-d %b'; }
refund_day() { LC_ALL=C date -d "$1" '+%-d %B'; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'

step "Search" "In a browser in Los Angeles open the home page with dates in the address; the fields show those days. The filter bar shows them too, and Show results keeps them in the address."
trips-settings.sh seasons > /dev/null
client=$prefix-client@example.com
account.sh create "$client" user Verify Traveller > /dev/null
listing=$(skipper.sh create "$prefix")
skipper=$(jq -r .skipperId <<< "$listing")
first=$(jq -r .from <<< "$listing")
before=$(date -d "$first -1 day" +%F)
a=$(date -d "$first +5 days" +%F)
b=$(date -d "$first +8 days" +%F)
signin.sh "$client" /settings
timezone.sh America/Los_Angeles
pw.sh run-code "async page => {
  await page.goto('$WEB/?from=$a&to=$b');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('button', { name: 'Check-in $(field_day "$a")' }).waitFor({ timeout: 5000 });
  await page.getByRole('button', { name: 'Check-out $(field_day "$b")' }).waitFor({ timeout: 5000 });
  await page.goto('$WEB/search?from=$a&to=$b');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('button', { name: '$(short_day "$a") – $(short_day "$b")' }).waitFor({ timeout: 5000 });
  await page.getByRole('button', { name: 'Filters', exact: true }).click();
  $loaded
  await page.getByRole('button', { name: 'Show results' }).click();
  await page.waitForURL(/sort=/);
  const params = await page.evaluate(() => Object.fromEntries(new URL(location.href).searchParams));
  if (params.from !== '$a' || params.to !== '$b') throw new Error('Show results searches ' + JSON.stringify(params));
}" > /dev/null

step "Open profile" "Open the skipper's profile with dates; the fields show those days, the day before the first bookable day cannot be picked, and picking two days puts them in the address."
pw.sh run-code "async page => {
  await page.goto('$WEB/profiles/$skipper?from=$a&to=$b&guests=2');
  const widget = page.getByRole('complementary');
  await widget.getByRole('button', { name: 'Check-in $(field_day "$a")' }).waitFor({ timeout: 5000 });
  await widget.getByRole('button', { name: 'Check-out $(field_day "$b")' }).waitFor({ timeout: 5000 });
  await widget.getByText('3 days trip').waitFor();
  $loaded
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/profile.png" > /dev/null
pw.sh run-code "async page => { await page.goto('$WEB/profiles/$skipper?guests=2'); await page.getByRole('button', { name: 'Check-in Add date' }).waitFor(); $loaded }" > /dev/null
pick-dates.sh check '^Check-in' "$before" "$first"
pick-dates.sh '^Check-in' "$a" "$b"

step "Open profile on phone" "On a phone-width screen the profile's bar shows the days in the address."
pw.sh run-code "async page => {
  const size = page.viewportSize() ?? { width: 1280, height: 720 };
  try {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('$WEB/profiles/$skipper?from=$a&to=$b&guests=2');
    await page.getByText('$(short_day "$a") – $(short_day "$b")', { exact: true }).waitFor({ timeout: 5000 });
  } finally {
    await page.setViewportSize(size);
  }
}" > /dev/null

step "Open request" "Open the booking request page; it shows the requested days and the refund dates."
overview=$(api.sh --as "$client" GET "/api/bookings/overview?product=$skipper&from=$a&to=$b&guests=2&departure=$marina")
full=$(refund_day "$(jq -r .cancellation.fullRefundDate <<< "$overview")")
partial=$(refund_day "$(jq -r .cancellation.partialRefundDate <<< "$overview")")
pw.sh run-code "async page => {
  await page.goto('$WEB/book/skippers/$skipper?from=$a&to=$b&guests=2&departure=$marina');
  await page.getByText('$(text_day "$a")', { exact: true }).waitFor({ timeout: 5000 });
  await page.getByText('$(text_day "$b")', { exact: true }).waitFor({ timeout: 5000 });
  await page.getByText('Full refund until $full', { exact: true }).waitFor({ timeout: 5000 });
  await page.getByText('No refund after $partial', { exact: true }).waitFor({ timeout: 5000 });
  $loaded
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/request.png" > /dev/null

