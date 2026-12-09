# Open the unsubscribe link of a newsletter email and remove the email from the newsletter.
# touches: src/components/public/newsletter/unsubscribe-not-found.tsx src/components/public/newsletter/unsubscribe-success.tsx src/pages/newsletter/unsubscribe.tsx
# covers: /newsletter/unsubscribe
# expects: the page deletes the subscription with the token of the link's query (unsubscribe.tsx: unsubscribe) -> Valid token
# expects: a valid token shows the success title (unsubscribe.tsx: UnsubscribePage; unsubscribe-success.tsx: UnsubscribeSuccess) -> Valid token
# expects: an unknown or already used token shows the not found title (unsubscribe.tsx: UnsubscribePage; unsubscribe-not-found.tsx: UnsubscribeNotFound) -> Used token
# expects: a link without a token shows nothing and sends no request (unsubscribe.tsx: UnsubscribePage) -> No token
# expects: a link with the token twice shows nothing and sends no request (unsubscribe.tsx: UnsubscribePage) -> Repeated token
# expects: any error status other than 404 shows nothing (unsubscribe.tsx: UnsubscribePage) -> Server error

prefix=verify-home-newsletter-unsubscribe-
email=${prefix}1@example.com
settled="await page.waitForLoadState('networkidle'); await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));"

cleanup() {
  local token
  for token in $(db.sh "select unsubscribe_token from skp_newsletter where email like '$prefix%'"); do
    api.sh DELETE "/api/newsletter?token=$token" > /dev/null || true
  done
}

cleanup
api.sh POST /api/newsletter "{\"email\":\"$email\",\"crewTypes\":[\"COOK\"]}" > /dev/null
token=$(db.sh "select unsubscribe_token from skp_newsletter where email = '$email'")
test -n "$token"
pw.sh open "$WEB/legal/cookies" > /dev/null

step "Valid token" "Open the unsubscribe link with the subscription's token; the page deletes it and shows the success title."
pw.sh run-code "async page => {
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url().includes('/api/newsletter?token=$token') && r.request().method() === 'DELETE'),
    page.goto('$WEB/newsletter/unsubscribe?token=$token'),
  ]);
  if (response.status() !== 200) throw new Error('DELETE /api/newsletter answered ' + response.status());
  await page.getByRole('heading', { level: 2, name: 'Your email has been successfully deleted from our databases' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/unsubscribed.png" > /dev/null
test "$(db.sh "select count(*) from skp_newsletter where email = '$email'")" = 0

step "Used token" "Open the same link again; the token no longer exists, so the page shows the not found title and no success title."
pw.sh run-code "async page => {
  await page.goto('$WEB/newsletter/unsubscribe?token=$token');
  await page.getByRole('heading', { level: 2, name: 'Could not find anything to delete' }).waitFor();
  if (await page.getByText('successfully deleted').count()) throw new Error('the success title shows for a used token');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/not-found.png" > /dev/null

step "No token" "Open /newsletter/unsubscribe without a token; the page shows no title and sends no newsletter request."
pw.sh run-code "async page => {
  const urls = [];
  const watch = request => { if (request.url().includes('/api/newsletter')) urls.push(request.url()); };
  page.on('request', watch);
  try {
    await page.goto('$WEB/newsletter/unsubscribe');
    $settled
  } finally {
    page.off('request', watch);
  }
  if (urls.length) throw new Error('requests without a token: ' + urls.join(' '));
  if (await page.getByRole('heading', { level: 2 }).count()) throw new Error('a title shows without a token');
}" > /dev/null

step "Repeated token" "Open the link with token twice in its query; the token is not a single string, so the page shows no title and sends no newsletter request."
pw.sh run-code "async page => {
  const urls = [];
  const watch = request => { if (request.url().includes('/api/newsletter')) urls.push(request.url()); };
  page.on('request', watch);
  try {
    await page.goto('$WEB/newsletter/unsubscribe?token=a&token=b');
    $settled
  } finally {
    page.off('request', watch);
  }
  if (urls.length) throw new Error('requests with a repeated token: ' + urls.join(' '));
  if (await page.getByRole('heading', { level: 2 }).count()) throw new Error('a title shows for a repeated token');
}" > /dev/null

step "Server error" "Open a link whose delete request fails with a 500; the page shows neither the success nor the not found title."
pw.sh run-code "async page => {
  let release;
  const hit = new Promise(resolve => { release = resolve; });
  await page.route('**/api/newsletter?token=*', route => { release(); route.fulfill({ status: 500, contentType: 'application/json', body: '{}' }); });
  try {
    await page.goto('$WEB/newsletter/unsubscribe?token=${prefix}broken');
    await hit;
    $settled
    if (await page.getByRole('heading', { level: 2 }).count()) throw new Error('a title shows for a 500');
  } finally {
    await page.unroute('**/api/newsletter?token=*');
  }
}" > /dev/null
