# Leave an email and the crew account types you are interested in on the business launch newsletter page.
# touches: src/components/public/newsletter/launch-newsletter-description.tsx src/components/public/newsletter/launch-newsletter-form-business.tsx src/pages/newsletter/launch/business.tsx
# covers: /newsletter/launch/business
# expects: the page shows the hiring headline, the subtitle and the two intro paragraphs (launch-newsletter-description.tsx: LaunchNewsletterDescription) -> Open form
# expects: the form shows its title, an account type select, an Email field and the Keep me updated button (launch-newsletter-form-business.tsx: LaunchNewsletterFormBusiness) -> Open form
# expects: the page shows the description and the form with no message before a submit (business.tsx: LaunchNewsletterBusinessPage) -> Open form
# expects: a submit without an account type is refused with "Please choose at least one account type!" (business.tsx: validate) -> Empty submit
# expects: a submit without an email is refused with "Please type your email!" (business.tsx: validate) -> Empty submit
# expects: the select offers Skipper, Deckhand, Host/Hostess, Cook and Other, and several can be chosen (launch-newsletter-form-business.tsx: LaunchNewsletterFormBusiness) -> Choose account types
# expects: an error status from the backend shows an error alert and keeps the form (business.tsx: onSubmit, LaunchNewsletterBusinessPage) -> Duplicate email
# expects: a request that gets no response shows neither an alert nor the success message (business.tsx: onSubmit) -> No response
# expects: a valid submit posts the email and the chosen account types and stores the signup (business.tsx: onSubmit) -> Sign up
# expects: after a successful signup a success message replaces the form (business.tsx: LaunchNewsletterBusinessPage) -> Sign up
# known failure: Sign up

prefix=verify-home-newsletter-business-
existing=${prefix}existing@example.com
noresponse=${prefix}noresponse@example.com
signup=${prefix}signup@example.com
open_form="await page.goto('$WEB/newsletter/launch/business'); await page.waitForLoadState('networkidle');"
raf="await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));"

cleanup() {
  local token
  for token in $(db.sh "select unsubscribe_token from skp_newsletter where email like '$prefix%'"); do
    api.sh DELETE "/api/newsletter?token=$token" > /dev/null || true
  done
}

cleanup

step "Open form" "Open /newsletter/launch/business; the headline, intro texts and the form with the account type select, Email field and Keep me updated button show, with no message."
pw.sh open "$WEB/newsletter/launch/business" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('heading', { level: 1, name: 'Hire the best crew and create your own sailing adventure' }).waitFor();
  await page.getByRole('heading', { level: 2, name: 'Create your account and get hired! Let us do the work and find your customers' }).waitFor();
  await page.getByText('Our mission is to create an environment').waitFor();
  await page.getByText('If you are a Skipper, Host/Hostess, Deckhand or a Cook').waitFor();
  await page.getByRole('heading', { level: 5, name: 'Give us your email to stay updated of our progress!' }).waitFor();
  await page.getByRole('button', { name: 'Select the accounts your interested in' }).waitFor();
  await page.getByRole('textbox', { name: 'Email' }).waitFor();
  await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
  await page.waitForLoadState('networkidle');
  if (await page.getByRole('alert').filter({ hasText: /\S/ }).count()) throw new Error('a message shows before any submit');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/form.png" > /dev/null

step "Empty submit" "Choose Keep me updated with nothing filled in; both 'Please choose at least one account type!' and 'Please type your email!' show."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Keep me updated' }).click();
  await page.getByText('Please choose at least one account type!', { exact: true }).waitFor();
  await page.getByText('Please type your email!', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/errors.png" > /dev/null

step "Choose account types" "Open the select; it offers Skipper, Deckhand, Host/Hostess, Cook and Other. Choose Cook and Other; both show on the select and the account type error goes away."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: /Select the accounts/ }).click();
  await page.getByRole('option', { name: 'Cook' }).waitFor();
  const options = (await page.getByRole('option').allTextContents()).join('|');
  if (options !== 'Skipper|Deckhand|Host/Hostess|Cook|Other') throw new Error('the select offers ' + options);
  await page.getByRole('option', { name: 'Cook' }).click();
  await page.getByRole('option', { name: 'Other' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByText('Please choose at least one account type!', { exact: true }).waitFor({ state: 'detached' });
  const shown = await page.getByRole('button', { name: /Select the accounts/ }).textContent();
  if (!shown.includes('Cook') || !shown.includes('Other') || shown.includes('Skipper')) throw new Error('the select shows ' + shown);
}" > /dev/null

step "Duplicate email" "Submit an email that is already registered; the backend answers 409, an error alert shows and the form stays."
api.sh POST /api/newsletter "{\"email\":\"$existing\",\"crewTypes\":[\"DECKHAND\"]}" > /dev/null
pw.sh run-code "async page => {
  $open_form
  await page.getByRole('button', { name: /Select the accounts/ }).click();
  await page.getByRole('option', { name: 'Deckhand' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('textbox', { name: 'Email' }).fill('$existing');
  await page.route('**/api/newsletter', route => route.continue({ postData: route.request().postData().replace('accountTypes', 'crewTypes') }));
  try {
    const [response] = await Promise.all([
      page.waitForResponse(r => r.url().includes('/api/newsletter') && r.request().method() === 'POST'),
      page.getByRole('button', { name: 'Keep me updated' }).click(),
    ]);
    if (response.status() !== 409) throw new Error('POST /api/newsletter answered ' + response.status());
  } finally {
    await page.unroute('**/api/newsletter');
  }
  const alert = page.getByRole('alert').filter({ hasText: /\S/ });
  await alert.first().waitFor();
  if (await alert.count() !== 1) throw new Error('expected one alert');
  const classes = await alert.first().evaluate(element => element.className);
  if (!classes.includes('Error')) throw new Error('the alert is not an error alert: ' + classes);
  await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/duplicate.png" > /dev/null
test "$(db.sh "select count(*) from skp_newsletter where email = '$existing'")" = 1

step "No response" "Submit while the request fails without any response; no alert shows, the form stays and nothing is stored."
pw.sh run-code "async page => {
  $open_form
  await page.getByRole('button', { name: /Select the accounts/ }).click();
  await page.getByRole('option', { name: 'Other' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('textbox', { name: 'Email' }).fill('$noresponse');
  await page.route('**/api/newsletter', route => route.abort());
  try {
    await Promise.all([
      page.waitForEvent('requestfailed', r => r.url().includes('/api/newsletter')),
      page.getByRole('button', { name: 'Keep me updated' }).click(),
    ]);
  } finally {
    await page.unroute('**/api/newsletter');
  }
  $raf
  if (await page.getByRole('alert').filter({ hasText: /\S/ }).count()) throw new Error('an alert shows without a response');
  await page.getByRole('button', { name: 'Keep me updated' }).waitFor();
}" > /dev/null
test "$(db.sh "select count(*) from skp_newsletter where email = '$noresponse'")" = 0

step "Sign up" "Choose Cook and Other, type an email and choose Keep me updated; the signup is stored with both types and a success message replaces the form."
pw.sh run-code "async page => {
  $open_form
  await page.getByRole('button', { name: /Select the accounts/ }).click();
  await page.getByRole('option', { name: 'Cook' }).click();
  await page.getByRole('option', { name: 'Other' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('textbox', { name: 'Email' }).fill('$signup');
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url().includes('/api/newsletter') && r.request().method() === 'POST'),
    page.getByRole('button', { name: 'Keep me updated' }).click(),
  ]);
  if (response.status() !== 200) throw new Error('POST /api/newsletter answered ' + response.status() + ' to ' + response.request().postData());
  await page.getByRole('button', { name: 'Keep me updated' }).waitFor({ state: 'detached' });
  await page.getByRole('alert').filter({ hasText: 'Thanks for registering your interest to Skippit' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/signed-up.png" > /dev/null
db.sh "select email, type, crew_types from skp_newsletter where email = '$signup'" | tee "$EVIDENCE/signup-row.tsv" | grep -q "$signup.*LAUNCH.*\[\"COOK\", \"OTHER\"\]"
