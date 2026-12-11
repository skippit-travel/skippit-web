# Read a booking as traveller and as owner in a browser west of UTC, and see the booked days, not a day early.
# touches: src/utils/date.ts src/components/bookings/list/user-booking-teaser.tsx src/components/bookings/list/business-booking-teaser.tsx src/components/bookings/details/booking-details-content.tsx src/components/bookings/cancellation-policy.tsx src/components/messaging/conversation-teaser.tsx src/components/messaging/booking-details.tsx src/components/settings/personal/change-password.tsx src/utils/transform/transform-availability.ts src/pages/business/listings/skippers/[id]/availability.tsx
# expects: west of UTC the trips list and the trip details show the booked days (user-booking-teaser.tsx: UserBookingTeaser; booking-details-content.tsx: BookingDetailsContent) -> Open trip
# expects: west of UTC the conversation list and the chat's booking panel show the booked days (conversation-teaser.tsx: ConversationTeaser; date.ts: formatBookDates; booking-details.tsx: BookingDetails) -> Open conversation
# expects: west of UTC the password's last change shows the stored day (change-password.tsx: ChangePassword) -> Open settings
# expects: west of UTC the owner's booking list shows the booked days (business-booking-teaser.tsx: BusinessBookingTeaser) -> Open owner's bookings
# expects: west of UTC the owner's calendar prices the stored days and stores the days picked (transform-availability.ts: transformAvailabilityDates; availability.tsx: onSubmitAvailabilityDates) -> Price days
# shares: platform-settings: the high season dates, set when missing

prefix=verify-trips-west-$((EPOCHSECONDS % 100000))
ownersession=$VERIFY_FEATURE-owner

cleanup() { skipper.sh delete "$prefix" || true; }
text_day() { LC_ALL=C date -d "$1" '+%a, %-d %b %Y'; }
field_day() { LC_ALL=C date -d "$1" '+%-d %b %Y'; }
short_day() { LC_ALL=C date -d "$1" '+%-d %b'; }
refund_day() { LC_ALL=C date -d "$1" '+%-d %B'; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'

step "Open trip" "Open the trips list and the trip; both show the booked days."
trips-settings.sh seasons > /dev/null
booking=$(booking.sh create "$prefix" --offset 3)
id=$(jq -r .bookingId <<< "$booking")
conversation=$(jq -r .conversationId <<< "$booking")
skipper=$(jq -r .skipperId <<< "$booking")
client=$(jq -r .clientEmail <<< "$booking")
owner=$(jq -r .ownerEmail <<< "$booking")
in=$(jq -r .from <<< "$booking")
out=$(jq -r .to <<< "$booking")
first=$(date -d "$in -3 days" +%F)
before=$(date -d "$first -1 day" +%F)
signin.sh "$client" /settings
timezone.sh America/Los_Angeles
trip=$(api.sh --as "$client" GET "/api/bookings/$id")
pw.sh run-code "async page => {
  await page.goto('$WEB/trips');
  await page.getByRole('link').filter({ hasText: '#$id' }).filter({ hasText: '$(short_day "$in") – $(field_day "$out")' }).waitFor({ timeout: 5000 });
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.goto('$WEB/trips/$id');
  await page.getByText('$(text_day "$in")', { exact: true }).waitFor({ timeout: 5000 });
  await page.getByText('$(text_day "$out")', { exact: true }).waitFor({ timeout: 5000 });
  await page.getByText('Full refund before $(refund_day "$(jq -r .cancellation.fullRefundDate <<< "$trip")")', { exact: true }).waitFor({ timeout: 5000 });
  const requested = (await page.locator('dt', { hasText: 'Requested on' }).locator('xpath=following-sibling::dd').first().textContent()).trim();
  if (requested !== '$(text_day "$(jq -r .insertedAt <<< "$trip")")') throw new Error('requested on ' + requested);
  $loaded
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/trip.png" > /dev/null

step "Open conversation" "Open the booking's conversation; its entry in the list and the booking panel show the booked days."
pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('$WEB/messages/$conversation');
  const teaser = '$(LC_ALL=C date -d "$in" +%m)' === '$(LC_ALL=C date -d "$out" +%m)' ? '$(LC_ALL=C date -d "$in" +%d)' : '$(LC_ALL=C date -d "$in" '+%d %b')';
  await page.getByText(teaser + ' - $(LC_ALL=C date -d "$out" '+%d %b, %Y')', { exact: true }).waitFor({ timeout: 5000 });
  const panel = page.locator('aside');
  await panel.getByText('$(text_day "$in")', { exact: true }).waitFor({ timeout: 5000 });
  await panel.getByText('$(text_day "$out")', { exact: true }).waitFor({ timeout: 5000 });
}" > /dev/null

step "Open settings" "Open the personal settings; the password's last change shows the stored day."
changed=$(api.sh --as "$client" GET /api/settings/personal | jq -er .passwordLastChanged)
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.goto('$WEB/settings/personal');
  await page.getByText('Last changed $(field_day "$changed")', { exact: true }).waitFor({ timeout: 5000 });
}" > /dev/null

step "Open owner's bookings" "The skipper's owner, also in Los Angeles, opens the booking requests; the request shows the booked days."
export VERIFY_SESSION=$ownersession
signin.sh "$owner" /settings
timezone.sh America/Los_Angeles
pw.sh run-code "async page => {
  await page.goto('$WEB/business/bookings');
  await page.getByText('$(short_day "$in") – $(field_day "$out")').waitFor({ timeout: 5000 });
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null

step "Price days" "The owner's calendar leaves the day before the first bookable day without a price, shows the first one's price, and pricing two days stores those two days."
price_month=$(date -d "$(date -d "$first" +%Y-%m-01) +1 month" +%Y-%m)
pw.sh run-code "async page => {
  await page.goto('$WEB/business/listings/skippers/$skipper/availability');
  const cell = day => page.getByRole('button', { name: new RegExp('^' + day + '( |\$)') });
  const show = async title => {
    const heading = page.getByRole('heading', { name: title, level: 2 });
    for (let i = 0; i < 4 && !(await heading.isVisible()); i++) await page.getByRole('button', { name: 'Next month' }).click();
    await heading.waitFor();
  };
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  $loaded
  await show('$(LC_ALL=C date -d "$before" '+%B %Y')');
  const unpriced = await cell($(date -d "$before" +%-d)).textContent();
  if (unpriced !== '$(date -d "$before" +%-d)') throw new Error('the day before shows ' + unpriced);
  await show('$(LC_ALL=C date -d "$first" '+%B %Y')');
  const priced = await cell($(date -d "$first" +%-d)).textContent();
  if (!priced.includes('€150')) throw new Error('the first bookable day shows ' + priced);
  await show('$(LC_ALL=C date -d "$price_month-01" '+%B %Y')');
  await cell(20).click();
  await cell(21).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('spinbutton', { name: /Amount/ }).fill('210');
  await dialog.getByRole('button', { name: 'Done' }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.querySelector('main').textContent.includes('€210'));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/calendar.png" > /dev/null
api.sh --as "$owner" GET "/api/business/listings/skippers/$skipper/availability" | tee "$EVIDENCE/availability.json" |
  jq -e --arg m "$price_month" '[.dates[] | select(.amount == 21000) | .date] | sort == [$m + "-20", $m + "-21"]' > /dev/null
