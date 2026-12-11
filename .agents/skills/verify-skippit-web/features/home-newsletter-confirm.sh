# Open the confirmation link of a newsletter email and confirm the subscription.
# touches: src/pages/newsletter/confirm.tsx
# covers: /newsletter/confirm
# expects: the link of the confirmation email opens a page that confirms nothing by itself, so a mail scanner that opens links cannot confirm (confirm.tsx: ConfirmNewsletterPage) -> Emailed link
# expects: Confirm confirms the subscription with the token of the link's query and shows "You are subscribed" (confirm.tsx: confirm) -> Confirm
# expects: confirming the same link again shows "You are subscribed" (confirm.tsx: confirm) -> Confirm again
# expects: an unknown token, no token and a failing backend each show "We could not confirm your subscription" and keep the button (confirm.tsx: confirm) -> Refused, Server error

prefix=verify-home-newsletter-confirm-
email=${prefix}$$@example.com
cleanup() { db.sh "delete from skp_newsletter where email like '$prefix%'" > /dev/null; }
confirmed_at() { db.sh "select confirmed_at from skp_newsletter where email = '$email'"; }

cleanup
pw.sh open "$WEB/legal/cookies" > /dev/null

step "Emailed link" "Sign up on /newsletter/launch/client, then open the link of the confirmation email; the page shows the Confirm button, sends no request, and the subscription is not confirmed."
pw.sh run-code "async page => {
  await page.goto('$WEB/newsletter/launch/client');
  await page.waitForLoadState('networkidle');
  await page.getByRole('textbox', { name: 'Email' }).fill('$email');
  await page.getByRole('button', { name: 'Keep me updated' }).click();
  await page.getByRole('status').filter({ hasText: 'Check your email and open the link in it to confirm' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/check-your-email.png" > /dev/null
link=$(mail.sh link "$email" /newsletter/confirm)
echo "$link" > "$EVIDENCE/emailed-link.txt"
link=$WEB/${link#*://*/}
pw.sh run-code "async page => {
  const urls = [];
  const watch = request => { if (request.url().includes('/api/newsletter')) urls.push(request.url()); };
  page.on('request', watch);
  try {
    await page.goto('$link');
    await page.getByRole('heading', { level: 1, name: 'Confirm your subscription' }).waitFor();
    await page.getByRole('button', { name: 'Confirm', exact: true }).waitFor();
    await page.waitForLoadState('networkidle');
  } finally {
    page.off('request', watch);
  }
  if (urls.length) throw new Error('opening the page sent ' + urls.join(' '));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/confirm.png" > /dev/null
test -z "$(confirmed_at)"

step "Confirm" "Choose Confirm; You are subscribed shows, the button is gone and the backend stores the time."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Confirm', exact: true }).click();
  await page.getByRole('heading', { level: 1, name: 'You are subscribed' }).waitFor();
  if (await page.getByRole('button', { name: 'Confirm', exact: true }).count()) throw new Error('the button stays');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/subscribed.png" > /dev/null
first=$(confirmed_at)
test -n "$first"

step "Confirm again" "Open the same link and confirm again; You are subscribed shows and the stored time stays."
pw.sh run-code "async page => {
  await page.goto('$link');
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', { name: 'Confirm', exact: true }).click();
  await page.getByRole('heading', { level: 1, name: 'You are subscribed' }).waitFor();
}" > /dev/null
test "$(confirmed_at)" = "$first"

step "Refused" "Confirm with a made-up token and with none; each time the failure message shows and the button stays."
pw.sh run-code "async page => {
  for (const query of ['?token=${prefix}nope', '']) {
    await page.goto('$WEB/newsletter/confirm' + query);
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    await page.getByRole('alert').filter({ hasText: 'We could not confirm your subscription. Try again, or sign up once more to get a new link.' }).waitFor();
    await page.getByRole('button', { name: 'Confirm', exact: true }).waitFor();
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/failed.png" > /dev/null

step "Server error" "Confirm while the backend answers 500; the failure message shows and the button can be chosen again."
pw.sh run-code "async page => {
  const cors = { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  await page.route('**/api/newsletter?token=*', route => route.fulfill({ status: route.request().method() === 'OPTIONS' ? 204 : 500, headers: cors, body: '' }));
  try {
    await page.goto('$WEB/newsletter/confirm?token=${prefix}broken');
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    await page.getByRole('alert').filter({ hasText: 'We could not confirm your subscription' }).waitFor();
    if (!await page.getByRole('button', { name: 'Confirm', exact: true }).isEnabled()) throw new Error('the button stays disabled');
  } finally {
    await page.unroute('**/api/newsletter?token=*');
  }
}" > /dev/null
