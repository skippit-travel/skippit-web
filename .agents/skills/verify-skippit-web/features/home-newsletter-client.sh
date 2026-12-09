# Leave an email on the client launch newsletter page to be kept updated.
# touches: src/components/public/newsletter/launch-newsletter-form-client.tsx src/pages/newsletter/launch/client.tsx
# covers: /newsletter/launch/client
# expects: the page shows the launch description, the form title, an Email field and the Keep me updated button (client.tsx: LaunchNewsletterClientPage; launch-newsletter-form-client.tsx: LaunchNewsletterFormClient) -> Open page
# expects: an empty email is refused with "Please type your email!" and nothing is sent (client.tsx: validate) -> Submit empty
# expects: a malformed email is stopped by the browser's email check and nothing is sent (launch-newsletter-form-client.tsx: LaunchNewsletterFormClient) -> Malformed email
# expects: a 409 answer shows "You have already registered your interest!" and keeps the form (client.tsx: onSubmit, LaunchNewsletterClientPage) -> Already registered
# expects: an error status shows an error alert and keeps the form (client.tsx: onSubmit, LaunchNewsletterClientPage) -> Server error
# expects: a request that gets no response shows no message and keeps the form (client.tsx: onSubmit) -> Network failure
# expects: a 400 answer shows "Something went wrong" and keeps the form (client.tsx: onSubmit, LaunchNewsletterClientPage) -> Backend rejects
# expects: an accepted signup posts the email with the CLIENT account type and replaces the form with the success message (client.tsx: onSubmit, LaunchNewsletterClientPage; launch-newsletter-form-client.tsx: LaunchNewsletterFormClient) -> Show success
# expects: a valid email is stored by the backend as a launch newsletter signup (client.tsx: onSubmit) -> Submit signup
# known failure: Submit signup

prefix=verify-home-newsletter-client
page_url=$WEB/newsletter/launch/client
ready="await page.locator('[class*=loading_loading]').waitFor({ state: 'detached' });"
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

step "Submit empty" "Choose Keep me updated with an empty email; Please type your email! shows and no request is sent."
pw.sh run-code "async page => {
  let sent = 0;
  page.on('request', r => { if (r.url().includes('/api/newsletter')) sent++; });
  await page.getByRole('button', { name: 'Keep me updated' }).click();
  await page.getByText('Please type your email!').waitFor();
  if (sent) throw new Error('an empty email sent ' + sent + ' requests');
}" > /dev/null

step "Malformed email" "Type text that is not an email and choose Keep me updated; the browser flags the field invalid and no request is sent."
pw.sh run-code "async page => {
  let sent = 0;
  page.on('request', r => { if (r.url().includes('/api/newsletter')) sent++; });
  const email = page.getByRole('textbox', { name: 'Email' });
  await email.fill('not-an-email');
  await page.getByRole('button', { name: 'Keep me updated' }).click();
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  if (!(await email.evaluate(el => el.validity.typeMismatch))) throw new Error('the email field accepted a malformed email');
  if (sent) throw new Error('a malformed email sent ' + sent + ' requests');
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
    await page.locator('.MuiAlert-standardError').waitFor();
    await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
    return await page.locator('.MuiAlert-standardError').innerText();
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
    if (await page.locator('.MuiAlert-root').count()) throw new Error('a failed request shows an alert');
    await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
  } finally {
    await page.unroute('**/api/newsletter');
  }
}" > /dev/null

step "Backend rejects" "Submit a valid email to the real backend; it answers 400 and Something went wrong shows with the form kept."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  $ready
  await page.getByRole('textbox', { name: 'Email' }).fill('$prefix-2@example.com');
  const answered = page.waitForResponse(r => r.url().includes('/api/newsletter') && r.request().method() === 'POST');
  await page.getByRole('button', { name: 'Keep me updated' }).click();
  const response = await answered;
  if (response.status() !== 400) throw new Error('the backend answered ' + response.status() + ' to a signup');
  await page.getByRole('alert').filter({ hasText: 'Something went wrong' }).waitFor();
  await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/backend-rejects.png" > /dev/null

step "Show success" "Submit an email while the backend answers 200; the request carries the email and the CLIENT account type and the success message replaces the form."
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
    if (body.email !== '$prefix-3@example.com' || JSON.stringify(body.accountTypes) !== '[\"CLIENT\"]') throw new Error('the request carried ' + JSON.stringify(body));
    await page.getByRole('alert').filter({ hasText: 'Thanks for registering your interest to Skippit' }).waitFor();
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
  await page.getByRole('alert').filter({ hasText: 'Thanks for registering your interest to Skippit' }).waitFor();
}" > /dev/null
wait_for 10 test "$(db.sh "select count(*) from skp_newsletter where email = '$prefix-4@example.com' and type = 'LAUNCH'")" = 1
