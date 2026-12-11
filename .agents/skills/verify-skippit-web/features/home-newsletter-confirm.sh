# Open the confirmation link of a newsletter email and confirm the subscription.
# touches: src/pages/newsletter/confirm.tsx
# covers: /newsletter/confirm
# expects: the link of the confirmation email confirms the subscription with the token of its query (confirm.tsx: confirm) -> Emailed link
# expects: a confirmed subscription shows "You are subscribed", also when the link is opened again (confirm.tsx: ConfirmNewsletterPage) -> Emailed link, Open again
# expects: an unknown token shows "We could not confirm your subscription" and how to get a new link (confirm.tsx: ConfirmNewsletterPage) -> Unknown token
# expects: a link without a token, or with the token twice, shows "We could not confirm your subscription" and sends no request (confirm.tsx: ConfirmNewsletterPage) -> No token
# expects: the page says it is confirming until the backend answers (confirm.tsx: ConfirmNewsletterPage) -> Pending

prefix=verify-home-newsletter-confirm-
email=${prefix}$$@example.com
cleanup() { db.sh "delete from skp_newsletter where email like '$prefix%'" > /dev/null; }
confirmed_at() { db.sh "select confirmed_at from skp_newsletter where email = '$email'"; }

cleanup
pw.sh open "$WEB/legal/cookies" > /dev/null

step "Emailed link" "Sign up on /newsletter/launch/client, then open the link of the confirmation email; the page shows You are subscribed and the backend stores the time."
pw.sh run-code "async page => {
  await page.goto('$WEB/newsletter/launch/client');
  await page.waitForLoadState('networkidle');
  await page.getByRole('textbox', { name: 'Email' }).fill('$email');
  await page.getByRole('button', { name: 'Keep me updated' }).click();
  await page.getByRole('status').filter({ hasText: 'Check your email and open the link in it to confirm' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/check-your-email.png" > /dev/null
test -z "$(confirmed_at)"
link=$(mail.sh link "$email" /newsletter/confirm)
echo "$link" > "$EVIDENCE/emailed-link.txt"
link=$WEB/${link#*://*/}
pw.sh run-code "async page => {
  await page.goto('$link');
  await page.getByRole('heading', { level: 1, name: 'You are subscribed' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/subscribed.png" > /dev/null
first=$(confirmed_at)
test -n "$first"

step "Open again" "Open the same link again; the page shows You are subscribed and the stored time stays."
pw.sh run-code "async page => {
  await page.goto('$link');
  await page.getByRole('heading', { level: 1, name: 'You are subscribed' }).waitFor();
}" > /dev/null
test "$(confirmed_at)" = "$first"

step "Unknown token" "Open the link with a made-up token; the page says it could not confirm and how to get a new link."
pw.sh run-code "async page => {
  await page.goto('$WEB/newsletter/confirm?token=${prefix}nope');
  await page.getByRole('heading', { level: 1, name: 'We could not confirm your subscription' }).waitFor();
  await page.getByText('Open the link in the email again, or sign up once more to get a new one.', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/failed.png" > /dev/null

step "No token" "Open /newsletter/confirm without a token and with two; both say it could not confirm and send no request."
pw.sh run-code "async page => {
  const urls = [];
  const watch = request => { if (request.url().includes('/api/newsletter')) urls.push(request.url()); };
  page.on('request', watch);
  try {
    for (const query of ['', '?token=a&token=b']) {
      await page.goto('$WEB/newsletter/confirm' + query);
      await page.getByRole('heading', { level: 1, name: 'We could not confirm your subscription' }).waitFor();
      await page.waitForLoadState('networkidle');
    }
  } finally {
    page.off('request', watch);
  }
  if (urls.length) throw new Error('requests without one token: ' + urls.join(' '));
}" > /dev/null

step "Pending" "Open a link whose request stays unanswered; the page says it is confirming."
pw.sh run-code "async page => {
  await page.route('**/api/newsletter?token=*', () => {});
  try {
    await page.goto('$WEB/newsletter/confirm?token=${prefix}pending');
    await page.getByRole('heading', { level: 1, name: 'Confirming your subscription' }).waitFor();
  } finally {
    await page.unroute('**/api/newsletter?token=*');
  }
}" > /dev/null
