# Choose "I am a skipper" in the sign-up modal, register on /auth/register/skipper and land in the new draft listing.
# touches: src/components/auth/register/sign-up-modal.tsx src/hooks/auth/use-register.ts src/pages/auth/register/skipper.tsx
# covers: /auth/register/skipper
# expects: the Sign up button opens a modal titled "Join Skippit" with its question, a traveller and a skipper choice with their texts, a Log in link and a Close button (sign-up-modal.tsx: SignUpModal) -> Open sign-up modal
# expects: the Close button closes the modal (sign-up-modal.tsx: SignUpModal) -> Close sign-up modal
# expects: Escape closes the modal (sign-up-modal.tsx: SignUpModal) -> Close sign-up modal
# expects: the traveller choice opens /auth/register/user and closes the modal (sign-up-modal.tsx: SignUpModal) -> Choose traveller
# expects: the Log in link opens /auth/login and closes the modal (sign-up-modal.tsx: SignUpModal) -> Choose log in
# expects: the skipper choice opens /auth/register/skipper and closes the modal (sign-up-modal.tsx: SignUpModal) -> Choose skipper
# expects: the skipper page shows the title "Become a skipper", a log-in link, the register form and the social buttons (skipper.tsx: BusinessRegisterPage) -> Choose skipper
# expects: a valid form registers the account with the traveller and business roles (skipper.tsx: BusinessRegisterPage, onSubmit) -> Register as skipper
# expects: a created business account gets a draft skipper listing named after it and opens its wizard (use-register.ts: doRegisterRedirect) -> Register as skipper

user=verify-auth-register-skipper-$((EPOCHSECONDS % 100000))@example.com
password=Verify-Pass-1234
admin=verify-fixture-admin@example.com

cleanup() {
  id=$(api.sh --as "$user" GET /api/business/listings/skippers 2> /dev/null | jq -r '.content[0].id // empty' 2> /dev/null) || id=
  [[ -z $id ]] || api.sh --as "$admin" PUT "/api/admin/listings/skippers/$id/status?status=DELETED" > /dev/null || true
}

open_modal="const dialog = page.getByRole('dialog'); const signUp = page.getByRole('button', { name: 'Sign up' }); for (let i = 0; i < 40 && !(await dialog.count()); i++) { await signUp.click(); await page.evaluate(() => new Promise(r => setTimeout(r, 250))); } await dialog.waitFor();"
closed="await page.getByRole('dialog').waitFor({ state: 'detached' });"

step "Open sign-up modal" "Open a public page and choose Sign up; the Join Skippit modal shows its question, both choices with their texts, the Log in link and the Close button."
pw.sh open "$WEB/legal/cookies" > /dev/null
pw.sh run-code "async page => {
  $open_modal
  await page.getByRole('heading', { name: 'Join Skippit' }).waitFor();
  await dialog.getByText('How will you use Skippit?').waitFor();
  const traveller = dialog.getByRole('link', { name: /I want to book a skipper/ });
  const skipper = dialog.getByRole('link', { name: /I am a skipper/ });
  await dialog.getByText('Find a skipper for your trip and book online.').waitFor();
  await dialog.getByText('Offer your services and get booked by travelers.').waitFor();
  if ((await traveller.getAttribute('href')) !== '/auth/register/user') throw new Error('traveller choice goes elsewhere');
  if ((await skipper.getAttribute('href')) !== '/auth/register/skipper') throw new Error('skipper choice goes elsewhere');
  if ((await dialog.getByRole('link', { name: 'Log in' }).getAttribute('href')) !== '/auth/login') throw new Error('log-in link goes elsewhere');
  await dialog.getByRole('button', { name: 'Close' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/sign-up-modal.png" > /dev/null

step "Close sign-up modal" "Choose Close, then reopen it and press Escape; the modal closes both times and the page behind stays."
pw.sh run-code "async page => {
  await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click();
  $closed
  await page.getByRole('link', { name: 'Skippit' }).first().waitFor();
  $open_modal
  await page.keyboard.press('Escape');
  $closed
  await page.getByRole('link', { name: 'Skippit' }).first().waitFor();
}" > /dev/null

step "Choose traveller" "Open the modal and choose I want to book a skipper; the traveller register page opens and the modal is closed."
pw.sh run-code "async page => {
  $open_modal
  await dialog.getByRole('link', { name: /I want to book a skipper/ }).click();
  await page.waitForURL('**/auth/register/user');
  await page.getByRole('heading', { name: 'Create your account' }).waitFor();
  $closed
}" > /dev/null

step "Choose log in" "Open the modal on a public page and choose Log in; the login page opens and the modal is closed."
pw.sh run-code "async page => {
  await page.goto('$WEB/legal/cookies');
  $open_modal
  await dialog.getByRole('link', { name: 'Log in' }).click();
  await page.waitForURL('**/auth/login');
  $closed
}" > /dev/null

step "Choose skipper" "Open the modal on a public page and choose I am a skipper; the skipper register page opens with its title, log-in link, form and social buttons, and the modal is closed."
pw.sh run-code "async page => {
  await page.goto('$WEB/legal/cookies');
  $open_modal
  await dialog.getByRole('link', { name: /I am a skipper/ }).click();
  await page.waitForURL('**/auth/register/skipper');
  await page.getByRole('heading', { name: 'Become a skipper' }).waitFor();
  $closed
  await page.getByText('Already have an account?').waitFor();
  const login = await page.getByRole('main').getByRole('link', { name: 'Log in' }).getAttribute('href');
  if (login !== '/auth/login') throw new Error('log-in link goes to ' + login);
  await page.locator('input[name=email]').waitFor();
  await page.getByRole('button', { name: 'Create account' }).waitFor();
  for (const name of ['Continue with Google', 'Continue with Facebook', 'Continue with Twitter']) await page.getByRole('button', { name }).waitFor();
}" > /dev/null

step "Register as skipper" "Fill the form and choose Create account; the account is stored with the traveller and business roles, a draft listing named after the account is created and its wizard opens."
cleanup
pw.sh run-code "async page => {
  const submit = page.getByRole('button', { name: 'Create account' });
  for (let i = 0; i < 40 && !(await page.getByText('Enter your email', { exact: true }).count()); i++) { await submit.click(); await page.evaluate(() => new Promise(r => setTimeout(r, 250))); }
  await page.locator('input[name=email]').fill('$user');
  await page.locator('input[name=firstName]').fill('Sam');
  await page.locator('input[name=lastName]').fill('Skipper');
  await page.locator('input[name=password]').fill('$password');
  await page.locator('input[name=passwordRepeat]').fill('$password');
  await page.getByRole('checkbox').check();
  await submit.click();
  await page.waitForURL('**/listing/crew/*/personal');
}" > /dev/null
roles=$(db.sh "select string_agg(r.code, ',' order by r.code) from skp_user_role_assoc a join skp_role r on r.id = a.role_fk join skp_user u on u.id = a.user_fk where u.email = '$user'")
test "$roles" = role.business,role.user
listings=$(api.sh --as "$user" GET /api/business/listings/skippers | tee "$EVIDENCE/listings.json")
jq -e '.content | length == 1 and .[0].status == "DRAFT" and .[0].name == "Sam Skipper"' <<< "$listings" > /dev/null
id=$(jq -r '.content[0].id' <<< "$listings")
pw.sh run-code "async page => { if (!page.url().endsWith('/listing/crew/$id/personal')) throw new Error('wizard is ' + page.url()); await page.getByText('Personal Details').first().waitFor(); }" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/draft-wizard.png" > /dev/null
