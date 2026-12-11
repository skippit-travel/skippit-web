# Leave an email on the client launch newsletter page to be kept updated.
# touches: src/components/public/newsletter/launch-newsletter-form-client.tsx src/pages/newsletter/launch/client.tsx
# covers: /newsletter/launch/client
# expects: the page shows the launch description, the form title, an Email field and the Keep me updated button (client.tsx: LaunchNewsletterClientPage; launch-newsletter-form-client.tsx: LaunchNewsletterFormClient) -> Open page
# expects: an empty email is refused with "Please enter your email" and nothing is sent (client.tsx: validate) -> Submit empty
# expects: a malformed email is refused with "Enter a valid email address", nothing is sent and the form stays (client.tsx: validate; launch-newsletter-form-client.tsx: LaunchNewsletterFormClient) -> Malformed email
# expects: a 409 answer shows "You have already registered your interest!" and keeps the form (client.tsx: onSubmit, LaunchNewsletterClientPage) -> Already registered
# expects: an error status shows an error alert and keeps the form (client.tsx: onSubmit, LaunchNewsletterClientPage) -> Server error
# expects: a request that gets no response shows no message and keeps the form (client.tsx: onSubmit) -> Network failure
# expects: a 400 answer shows "Something went wrong" and keeps the form (client.tsx: onSubmit, LaunchNewsletterClientPage) -> Bad request
# expects: a 429 answer shows "Too many attempts. Please try again later." and keeps the form (client.tsx: onSubmit, LaunchNewsletterClientPage) -> Too many sign-ups
# expects: an accepted signup posts the email with the CLIENT crew type and replaces the form with the success message (client.tsx: onSubmit, LaunchNewsletterClientPage; launch-newsletter-form-client.tsx: LaunchNewsletterFormClient) -> Show success
# expects: a valid email is stored by the backend as a launch newsletter signup (client.tsx: onSubmit) -> Submit signup
# expects: an error status shows a readable message, never its raw newsletter.launch.client.form.<status> key (client.tsx: LaunchNewsletterClientPage) -> Show readable server error

prefix=verify-home-newsletter-client
page_url=$WEB/newsletter/launch/client
ready="await page.waitForLoadState('networkidle');"
cors="const cors = { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  const answer = (status, body) => route => route.request().method() === 'OPTIONS' ? route.fulfill({ status: 204, headers: cors }) : route.fulfill({ status, headers: cors, contentType: 'application/json', body });"

cleanup() {
  local token
  for token in $(db.sh "select unsubscribe_token from skp_newsletter where email like '$prefix-%'"); do
    api.sh DELETE "/api/newsletter?token=$token" > /dev/null || true
  done
}

step "Open page" "Open /newsletter/launch/client; the launch description, the form title, an Email field and the Keep me updated button show."
cleanup
pw.sh open "$page_url" > /dev/null
pw.sh run-code "async page => {
  $ready
  await page.getByRole('heading', { name: 'Hire the best crew and create your own sailing adventure', level: 1 }).waitFor();
  await page.getByRole('heading', { name: 'Give us your email to stay updated of our progress!' }).waitFor();
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
  await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
  if (await page.getByRole('alert').filter({ hasText: /Something went wrong|already registered|Thanks/ }).count()) throw new Error('a message shows before any submit');
}" > /dev/null

step "Submit empty" "Choose Keep me updated with an empty email; Please enter your email shows and no request is sent."
pw.sh run-code "async page => {
  let sent = 0;
  page.on('request', r => { if (r.url().includes('/api/newsletter')) sent++; });
  await page.getByRole('button', { name: 'Keep me updated' }).click();
  await page.getByText('Please enter your email').waitFor();
  if (sent) throw new Error('an empty email sent ' + sent + ' requests');
}" > /dev/null

step "Already registered" "Submit an email while the backend answers 409; You have already registered your interest! shows and the form stays."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  $ready
  $cors
  await page.route('**/api/newsletter', answer(409, '{}'));
  try {
    await page.getByRole('textbox', { name: 'Email' }).fill('$prefix-1@example.com');
    await page.getByRole('button', { name: 'Keep me updated' }).click();
    await page.getByRole('alert').filter({ hasText: 'You have already registered your interest!' }).waitFor();
    await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
  } finally {
    await page.unroute('**/api/newsletter');
  }
}" > /dev/null

step "Server error" "Submit an email while the backend answers 500; an error alert shows and the form stays."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  $ready
  $cors
  await page.route('**/api/newsletter', answer(500, '{}'));
  try {
    await page.getByRole('textbox', { name: 'Email' }).fill('$prefix-1@example.com');
    await page.getByRole('button', { name: 'Keep me updated' }).click();
    await page.getByRole('alert').filter({ hasText: /\S/ }).waitFor();
    await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
    return await page.getByRole('alert').filter({ hasText: /\S/ }).innerText();
  } finally {
    await page.unroute('**/api/newsletter');
  }
}" | tee "$EVIDENCE/server-error-alert.txt"

step "Network failure" "Submit an email while the request fails with no response; no message shows and the form stays."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  $ready
  await page.route('**/api/newsletter', route => route.abort());
  try {
    await page.getByRole('textbox', { name: 'Email' }).fill('$prefix-1@example.com');
    const failed = page.waitForEvent('requestfailed', r => r.url().includes('/api/newsletter'));
    await page.getByRole('button', { name: 'Keep me updated' }).click();
    await failed;
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    if (await page.getByRole('alert').filter({ hasText: /\S/ }).count()) throw new Error('a failed request shows an alert');
    await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
  } finally {
    await page.unroute('**/api/newsletter');
  }
}" > /dev/null

step "Bad request" "Submit an email while the backend answers 400; Something went wrong shows and the form stays."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  $ready
  $cors
  await page.route('**/api/newsletter', answer(400, '{}'));
  try {
    await page.getByRole('textbox', { name: 'Email' }).fill('$prefix-2@example.com');
    await page.getByRole('button', { name: 'Keep me updated' }).click();
    await page.getByRole('alert').filter({ hasText: 'Something went wrong' }).waitFor();
    await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
  } finally {
    await page.unroute('**/api/newsletter');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/bad-request.png" > /dev/null

step "Too many sign-ups" "Submit an email while the backend answers 429; Too many attempts shows and the form stays."
pw.sh run-code "async page => {
  $cors
  await page.route('**/api/newsletter', answer(429, '{}'));
  try {
    await page.getByRole('button', { name: 'Keep me updated' }).click();
    await page.getByRole('alert').filter({ hasText: 'Too many attempts. Please try again later.' }).waitFor();
    await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
  } finally {
    await page.unroute('**/api/newsletter');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/too-many.png" > /dev/null

step "Show success" "Submit an email while the backend answers 200; the request carries the email and the CLIENT crew type and the success message replaces the form."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  $ready
  $cors
  await page.route('**/api/newsletter', answer(200, '1'));
  try {
    await page.getByRole('textbox', { name: 'Email' }).fill('$prefix-3@example.com');
    const posted = page.waitForRequest(r => r.url().includes('/api/newsletter') && r.method() === 'POST');
    await page.getByRole('button', { name: 'Keep me updated' }).click();
    const body = (await posted).postDataJSON();
    if (body.email !== '$prefix-3@example.com' || JSON.stringify(body.crewTypes) !== '[\"CLIENT\"]') throw new Error('the request carried ' + JSON.stringify(body));
    await page.getByRole('status').filter({ hasText: 'Check your email and open the link in it to confirm' }).waitFor();
    await page.getByRole('button', { name: 'Keep me updated' }).waitFor({ state: 'detached' });
    await page.getByRole('heading', { name: 'Hire the best crew and create your own sailing adventure' }).waitFor();
  } finally {
    await page.unroute('**/api/newsletter');
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/signup-success.png" > /dev/null

step "Submit signup" "Submit a valid email to the real backend; it accepts the signup, the success message shows and the backend stores a launch newsletter row for the email."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  $ready
  await page.getByRole('textbox', { name: 'Email' }).fill('$prefix-4@example.com');
  const answered = page.waitForResponse(r => r.url().includes('/api/newsletter') && r.request().method() === 'POST');
  await page.getByRole('button', { name: 'Keep me updated' }).click();
  const response = await answered;
  if (response.status() !== 200) throw new Error('POST /api/newsletter answered ' + response.status() + ' ' + await response.text() + ' to the page signup');
  await page.getByRole('status').filter({ hasText: 'Check your email and open the link in it to confirm' }).waitFor();
}" > /dev/null
wait_for 10 test "$(db.sh "select count(*) from skp_newsletter where email = '$prefix-4@example.com' and type = 'LAUNCH'")" = 1

step "Malformed email" "Type text that is not an email and choose Keep me updated; Enter a valid email address shows, no request is sent and the form stays."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  $ready
  await page.getByRole('textbox', { name: 'Email' }).fill('$prefix-malformed');
  const sent = page.waitForRequest(r => r.url().includes('/api/newsletter') && r.method() === 'POST', { timeout: 3000 }).then(() => true, () => false);
  await page.getByRole('button', { name: 'Keep me updated' }).click();
  if (await sent) throw new Error('a malformed email was sent to the backend');
  await page.getByText('Enter a valid email address', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/malformed-email.png" > /dev/null

step "Show readable server error" "Submit an email while the backend answers 500; the error alert shows a readable message and not a raw newsletter.launch key."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  $ready
  $cors
  await page.route('**/api/newsletter', answer(500, '{}'));
  try {
    await page.getByRole('textbox', { name: 'Email' }).fill('$prefix-1@example.com');
    await page.getByRole('button', { name: 'Keep me updated' }).click();
    const alert = page.getByRole('alert').filter({ hasText: /\\S/ });
    await alert.waitFor();
    const text = await alert.innerText();
    if (/newsletter\\.launch\\./.test(text)) throw new Error('a 500 answer shows the raw key \"' + text + '\"');
  } finally {
    await page.unroute('**/api/newsletter');
  }
}" > /dev/null
