# A traveller reviews the skipper on the page of a completed trip, and the review shows on the skipper's public profile.
# touches: src/components/bookings/details/review-form.tsx src/components/bookings/details/booking-details-content.tsx src/components/general/fields/rating-field.tsx src/components/general/review.tsx src/components/general/star-rating.tsx src/components/public/product/crew/skipper-reviews.tsx src/components/public/product/crew/business-profile.tsx src/hooks/review/use-create-review.ts src/pages/profiles/[id].tsx src/pages/trips/[id].tsx
# covers: /trips/[id], /profiles/[id]
# expects: a skipper without reviews has no Reviews section (business-profile.tsx: BusinessProfile) -> No review yet
# expects: a trip that has not ended offers no review form (booking-details-content.tsx: BookingDetailsContent) -> No review yet
# expects: the skipper's own view of a completed trip offers no review form (booking-details-content.tsx: BookingDetailsContent) -> Skipper's view
# expects: posting without a rating or with a blank text shows a message at each field and sends nothing (review-form.tsx: validate) -> Refuse empty review
# expects: the stars are radio buttons the keyboard can move between (rating-field.tsx: RatingField) -> Refuse empty review
# expects: the text takes at most 1000 characters (review-form.tsx: ReviewForm) -> Refuse empty review
# expects: when the backend refuses, a message says so and the trip no longer offers the form (use-create-review.ts: useCreateReview) -> Refused
# expects: a posted review is stored with its rating and text, and replaces the form on the trip page (use-create-review.ts: useCreateReview; review-form.tsx: ReviewForm) -> Post review
# expects: a review shows its stars, its text, the reviewer's first name and last initial, and the month (review.tsx: Review; star-rating.tsx: StarRating) -> Post review
# expects: the skipper sees the review on their view of the booking (booking-details-content.tsx: BookingDetailsContent) -> Skipper's view
# expects: the skipper's profile shows signed-out visitors every review, newest first, with the average rating (skipper-reviews.tsx: SkipperReviews) -> Public profile
# expects: the server sends the profile page with its reviews ([id].tsx: SkipperPage) -> Public profile

prefix=verify-trips-review-${EPOCHSECONDS: -5}
text="$prefix: a calm hand at the helm"
cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }
loaded='await page.locator("div.fixed.inset-0:has(> svg.animate-spin)").waitFor({ state: "detached" });'
complete() { db.sh "update skp_booking set book_status = 'APPROVED', payment_status = 'PAYMENT_CONFIRMED', date_from = current_date - $2, date_to = current_date - $2 + 1 where id = $1" > /dev/null; }

first=$(booking.sh create "$prefix")
id=$(jq -r .bookingId <<< "$first")
client=$(jq -r .clientEmail <<< "$first")
owner=$(jq -r .ownerEmail <<< "$first")
sid=$(jq -r .skipperId <<< "$first")
second=$(booking.sh create "$prefix" --offset 2 | jq -r .bookingId)
ahead=$(booking.sh create "$prefix" --offset 4 | jq -r .bookingId)
complete "$id" 20
complete "$second" 30
db.sh "update skp_booking set book_status = 'APPROVED', payment_status = 'PAYMENT_CONFIRMED' where id = $ahead" > /dev/null
month=$(LC_ALL=C date +'%b %Y')

step "No review yet" "The skipper's profile has no Reviews section, and a paid trip that has not started offers no review form."
pw.sh open "$WEB/profiles/$sid" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('heading', { level: 2, name: 'About me' }).waitFor();
  if (await page.getByRole('heading', { name: 'Reviews' }).count()) throw new Error('a skipper without reviews shows Reviews');
}" > /dev/null
signin.sh "$client" "/trips/$ahead"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Booking #$ahead', level: 1 }).waitFor();
  if (await page.getByRole('button', { name: 'Post review' }).count()) throw new Error('a trip that has not ended offers a review');
}" > /dev/null

step "Refuse empty review" "On the completed trip, choose Post review with nothing filled, then with a blank text; the fields say what is missing. The arrow keys move between the stars, and the text stops at 1000 characters."
pw.sh run-code "async page => {
  await page.goto('$WEB/trips/$id');
  await page.getByRole('heading', { name: 'How was your trip?' }).waitFor();
  $loaded
  const posts = [];
  page.on('request', request => { if (request.method() === 'POST' && request.url().endsWith('/api/reviews')) posts.push(request); });
  await page.getByRole('button', { name: 'Post review' }).click();
  await page.getByText('Choose a rating', { exact: true }).waitFor();
  await page.getByText('Write a few words about your trip', { exact: true }).waitFor();
  await page.getByRole('radio', { name: '1 star', exact: true }).focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowRight');
  await page.getByRole('radio', { name: '2 stars', exact: true, checked: true }).waitFor();
  await page.getByText('Choose a rating', { exact: true }).waitFor({ state: 'detached' });
  const description = page.getByRole('textbox', { name: 'Your review' });
  if (await description.getAttribute('maxlength') !== '1000') throw new Error('the text has no limit of 1000 characters');
  await description.fill('   ');
  await page.getByRole('button', { name: 'Post review' }).click();
  await page.getByText('Write a few words about your trip', { exact: true }).waitFor();
  if (posts.length) throw new Error('an incomplete review was sent');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/form-errors.png" > /dev/null

step "Refused" "The trip is refunded while its page is open; posting the review shows that it failed, and the form goes."
db.sh "update skp_booking set payment_status = 'PAYMENT_PENDING' where id = $id" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('textbox', { name: 'Your review' }).fill('too late');
  await page.getByRole('button', { name: 'Post review' }).click();
  await page.getByText('Your review could not be posted. Please try again.').waitFor();
  await page.getByRole('button', { name: 'Post review' }).waitFor({ state: 'detached' });
}" > /dev/null
test "$(db.sh "select count(*) from skp_review where booking_fk = $id")" = 0
complete "$id" 20

step "Post review" "Choose four stars, write a text and choose Post review; the trip shows the review in place of the form, also after a reload, and it is stored."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('heading', { name: 'How was your trip?' }).waitFor();
  $loaded
  await page.getByRole('radio', { name: '4 stars', exact: true }).check({ force: true });
  await page.getByRole('textbox', { name: 'Your review' }).fill('  $text  ');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/form-filled.png" > /dev/null
pw.sh run-code "async page => {
  const shown = async () => {
    const review = page.getByRole('article').filter({ hasText: '$text' });
    await review.waitFor();
    await review.getByRole('img', { name: '4 out of 5 stars' }).waitFor();
    await review.getByText('Verify C. · $month', { exact: true }).waitFor();
    if (await page.getByRole('button', { name: 'Post review' }).count()) throw new Error('a reviewed trip still offers the form');
  };
  await page.getByRole('button', { name: 'Post review' }).click();
  await shown();
  await page.reload();
  await shown();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/trip-reviewed.png" > /dev/null
test "$(db.sh "select rating || ' ' || description from skp_review where booking_fk = $id")" = "4 $text"

step "Skipper's view" "The skipper opens the reviewed booking and sees the review; a completed booking without one shows them no form."
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" "/business/bookings/$id"
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.getByRole('article').filter({ hasText: '$text' }).waitFor();
  await page.goto('$WEB/business/bookings/$second');
  await page.getByRole('heading', { name: 'Booking #$second', level: 1 }).waitFor();
  if (await page.getByRole('button', { name: 'Post review' }).count()) throw new Error('the skipper can review their own trip');
}" > /dev/null

step "Public profile" "After a second review with five stars, a signed-out visitor sees both on the profile, newest first, with the average 4.5, and the server's HTML holds them."
api.sh --as "$client" POST /api/reviews "$(jq -nc --argjson s "$sid" --argjson b "$second" '{crew: {id: $s}, booking: {id: $b}, rating: 5, description: "Second trip, even better"}')" > /dev/null
curl -fsS --max-time 30 "$WEB/profiles/$sid" > "$EVIDENCE/profile.html"
grep -qF "$text" "$EVIDENCE/profile.html"
VERIFY_SESSION=$VERIFY_FEATURE-visitor pw.sh open "$WEB/profiles/$sid" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-visitor pw.sh run-code "async page => {
  const section = page.locator('section').filter({ has: page.getByRole('heading', { level: 2, name: 'Reviews' }) });
  await section.getByText('4.5 out of 5 · 2 reviews', { exact: true }).waitFor();
  const reviews = await section.getByRole('article').allInnerTexts();
  if (reviews.length !== 2 || !reviews[0].includes('Second trip, even better') || !reviews[1].includes('$text')) throw new Error('reviews are ' + JSON.stringify(reviews));
  await section.scrollIntoViewIfNeeded();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-visitor pw.sh screenshot --filename="$EVIDENCE/profile-reviews.png" > /dev/null
