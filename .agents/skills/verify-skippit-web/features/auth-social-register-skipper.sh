# Sign up as a skipper with Google, Facebook or Twitter from /auth/register/skipper: the provider buttons and the return through the callback page.
# touches: src/hooks/auth/use-register.ts src/pages/auth/register/skipper.tsx
# covers: /auth/register/skipper
# shares: social-stub: the one Google, Facebook and X stub profile every social sign-in and link uses
# expects: choosing Facebook with an SDK answer that carries a token posts it with the traveller and business roles to the facebook login endpoint (skipper.tsx: onFacebook; use-register.ts: useRegister, onFacebook, onFacebookLogin) -> Facebook skipper sign-up
# expects: a failing Facebook login keeps the form and signs no one in (use-register.ts: onFacebookLogin) -> Facebook skipper sign-up
# expects: a failing Facebook login shows readable text, never its raw auth.register.<status> key (use-register.ts: onFacebookLogin) -> Show readable Facebook failure
# expects: a Facebook login that works signs the account in and lands on the page of the redirect in the address (use-register.ts: onFacebookLogin) -> Facebook skipper sign-up
# expects: choosing Google asks the backend for the Google address, returns through the callback page with the traveller and business roles and lands on the page of the redirect (skipper.tsx: onGoogle; use-register.ts: useRegister, onGoogle) -> Google skipper sign-up
# expects: choosing Twitter asks the backend for the Twitter address, returns through the callback page with the traveller and business roles and lands on the page of the redirect (skipper.tsx: onTwitter; use-register.ts: useRegister, onTwitter) -> Twitter skipper sign-up
# known failure: Show readable Facebook failure

pw.sh open "$WEB/legal/cookies" > /dev/null

fb_sdk='window.FB={init:o=>{window.__fbInit=o},login:(cb,o)=>{window.__fbLogin=o;cb(window.__fbAnswer)}};window.fbAsyncInit();'
retry='const clickSocial = async (name, part) => { const button = page.getByRole("button", { name }); await button.waitFor(); for (let i = 0; i < 8; i++) { const sent = page.waitForRequest(r => r.url().includes(part), { timeout: 2000 }).then(() => true, () => false); await button.click(); if (await sent) return; } throw new Error("no request to " + part + " after clicking " + name); };'
cors="{ 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' }"

step "Facebook skipper sign-up" "On /auth/register/skipper?redirect=/legal/terms choose Facebook while the backend answers 500, then let it through; the failure keeps the form, the access token is posted with the traveller and business roles and the account lands on /legal/terms."
facebook=$(pw.sh run-code "async page => {
  $retry
  const bodies = [];
  page.on('request', r => { if (r.method() === 'POST' && r.url().includes('/authentication/facebook/login')) bodies.push(r.postData()); });
  await page.route('**/connect.facebook.net/**', route => route.fulfill({ contentType: 'application/javascript', body: \"$fb_sdk\" }));
  await page.context().clearCookies();
  await page.goto('$WEB/auth/register/skipper?redirect=%2Flegal%2Fterms');
  await page.getByRole('button', { name: 'Continue with Facebook' }).waitFor();
  await page.evaluate(() => { window.__fbAnswer = { authResponse: { accessToken: 'stub-fb-token' } }; });
  await page.route('**/authentication/facebook/login', route => route.fulfill({ status: 500, contentType: 'application/json', headers: $cors, body: '{}' }));
  try {
    const answered = page.waitForResponse(r => r.url().includes('/authentication/facebook/login'));
    answered.catch(() => {});
    await clickSocial('Continue with Facebook', '/authentication/facebook/login');
    await answered;
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.locator('input[name=email]').waitFor();
    if (!page.url().includes('/auth/register/skipper')) throw new Error('left the form: ' + page.url());
  } finally {
    await page.unroute('**/authentication/facebook/login');
  }
  await clickSocial('Continue with Facebook', '/authentication/facebook/login');
  await page.waitForURL('$WEB/legal/terms');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  return { body: bodies[bodies.length - 1] };
}")
echo "$facebook" > "$EVIDENCE/skipper-facebook.json"
jq -e '.body | fromjson | .fbAccessToken == "stub-fb-token" and .roles == ["role.user","role.business"]' <<< "$facebook" > /dev/null

step "Google skipper sign-up" "Sign out and choose Google on /auth/register/skipper?redirect=/legal/terms; the backend is asked for the Google address, the stub returns the browser to the callback page, which posts the code with the traveller and business roles, and the account lands on /legal/terms."
google=$(pw.sh run-code "async page => {
  $retry
  const urls = [], bodies = [];
  page.on('request', r => {
    if (r.method() !== 'POST') return;
    if (r.url().includes('/authentication/google/url')) urls.push(r.url());
    if (r.url().includes('/authentication/google/login')) bodies.push(r.postData());
  });
  await page.context().clearCookies();
  await page.goto('$WEB/auth/register/skipper?redirect=%2Flegal%2Fterms');
  await clickSocial('Continue with Google', '/authentication/google/url');
  await page.waitForURL('$WEB/legal/terms');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  return { url: urls[0], body: bodies[0] };
}")
echo "$google" > "$EVIDENCE/skipper-google.json"
jq -e '(.url | test("context=login")) and (.body | fromjson | .roles == ["role.user","role.business"] and .authenticationCode == "stub-google-code")' <<< "$google" > /dev/null

step "Twitter skipper sign-up" "Sign out and choose Twitter on /auth/register/skipper?redirect=/legal/terms; the backend is asked for the Twitter address, the stub returns the browser to the callback page, which posts the traveller and business roles with the request token, secret and verifier, and the account lands on /legal/terms."
twitter=$(pw.sh run-code "async page => {
  $retry
  const urls = [], bodies = [];
  page.on('request', r => {
    if (r.method() !== 'POST') return;
    if (r.url().includes('/authentication/twitter/url')) urls.push(r.url());
    if (r.url().includes('/authentication/twitter/login')) bodies.push(r.postData());
  });
  await page.context().clearCookies();
  await page.goto('$WEB/auth/register/skipper?redirect=%2Flegal%2Fterms');
  await clickSocial('Continue with Twitter', '/authentication/twitter/url');
  await page.waitForURL('$WEB/legal/terms');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  return { url: urls[0], body: bodies[0] };
}")
echo "$twitter" > "$EVIDENCE/skipper-twitter.json"
jq -e '(.url | test("context=login")) and (.body | fromjson | .roles == ["role.user","role.business"] and .tokenSecret == "stub-x-request-secret" and .oauthVerifier == "stub-x-verifier")' <<< "$twitter" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/skipper-twitter-signed-in.png" > /dev/null

step "Show readable Facebook failure" "On /auth/register/skipper choose Facebook while the backend answers 500; the alert shows a readable message and not a raw auth.register key."
pw.sh run-code "async page => {
  $retry
  const alertText = () => page.getByRole('alert').filter({ hasText: /\\S/ }).first().innerText({ timeout: 3000 }).catch(() => '');
  await page.route('**/connect.facebook.net/**', route => route.fulfill({ contentType: 'application/javascript', body: \"$fb_sdk\" }));
  await page.route('**/authentication/facebook/login', route => route.fulfill({ status: 500, contentType: 'application/json', headers: $cors, body: '{}' }));
  try {
    await page.context().clearCookies();
    await page.goto('$WEB/auth/register/skipper');
    await page.getByRole('button', { name: 'Continue with Facebook' }).waitFor();
    await page.evaluate(() => { window.__fbAnswer = { authResponse: { accessToken: 'stub-fb-token' } }; });
    const answered = page.waitForResponse(r => r.url().includes('/authentication/facebook/login'));
    answered.catch(() => {});
    await clickSocial('Continue with Facebook', '/authentication/facebook/login');
    await answered;
    const text = await alertText();
    await page.screenshot({ path: '$EVIDENCE/skipper-facebook-failure.png' });
    if (text === '' || /^auth\\.register\\./.test(text)) throw new Error('a Facebook login 500 shows \"' + text + '\"');
  } finally {
    await page.unroute('**/authentication/facebook/login');
    await page.unroute('**/connect.facebook.net/**');
  }
}" > /dev/null
