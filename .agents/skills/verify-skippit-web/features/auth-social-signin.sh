# Sign in with Google, Facebook or Twitter from the login page: the provider buttons, the redirect to the provider and the return through the callback page.
# touches: src/auth/auth-actions.ts src/components/auth/social/facebook/facebook-login.tsx src/components/auth/social/social-button.tsx src/components/auth/social/social-buttons.tsx src/components/auth/social/social-divider.tsx src/hooks/auth/use-load-facebook.ts src/hooks/auth/use-social-auth.ts src/hooks/auth/use-social-landing.ts src/pages/auth/[context]/[provider].tsx
# covers: /auth/[context]/[provider]
# shares: social-stub: the one Google, Facebook and X stub profile every social sign-in and link uses
# expects: the login page lists the Google, Facebook and Twitter buttons in that order, each with its icon and label (social-buttons.tsx: SocialButtons; social-button.tsx: SocialButton) -> Open login page
# expects: a divider reading "or" separates the login form from the provider buttons (social-divider.tsx: SocialDivider) -> Open login page
# expects: the page requests the Facebook SDK from connect.facebook.net in the configured language and starts it with the app id and API version, no cookie and no XFBML (use-load-facebook.ts: loadFacebookSdk, subscribe) -> Open login page
# expects: the Facebook button shows only after the SDK has loaded, and stays hidden when the SDK fails to load or defines no FB (facebook-login.tsx: SocialButtonFacebook; use-load-facebook.ts: useLoadFacebook, loadFacebookSdk) -> No Facebook SDK
# expects: choosing Facebook asks the SDK to log in with the email scope (facebook-login.tsx: onClick) -> Facebook cancelled
# expects: a Facebook answer without an access token sends nothing to the backend and keeps the login page (facebook-login.tsx: onClick) -> Facebook cancelled
# expects: a Facebook access token is posted with the user role to the facebook login endpoint, and the account lands on the page of the redirect in the address (use-social-auth.ts: facebookSuccess, useSocialAuth; auth-actions.ts: facebookLogin; facebook-login.tsx: SocialButtonFacebook) -> Facebook login
# expects: choosing Google asks the backend for the Google address with context login and a new 43-character state, stores the attempt and leaves for Google (use-social-auth.ts: googleRedirect; login.tsx: googleRedirect) -> Google login
# expects: Google returns to the callback page, which posts the code with the user role to the google login endpoint and sends the account to the page of the redirect in the address (use-social-landing.ts: useSocialLanding; auth-actions.ts: googleLogin; test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation) -> Google login
# expects: the callback page shows nothing while the code is being exchanged (auth/[context]/[provider].tsx: SocialLandingPage) -> Google login
# expects: the state is 43 URL-safe characters and differs from one attempt to the next (test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation) -> Google login, Unsafe return path
# expects: a redirect in the address that is not a local path is dropped, so the account lands on the home page (test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation) -> Unsafe return path
# expects: choosing Twitter asks the backend for the Twitter address with context login, stores the attempt with the request token and secret, and leaves for Twitter (use-social-auth.ts: twitterRedirect; login.tsx: twitterRedirect) -> Twitter login
# expects: Twitter returns to the callback page, which posts the roles, request token, secret, OAuth token and verifier to the twitter login endpoint and sends the account to the page of the redirect in the address (use-social-landing.ts: useSocialLanding; auth-actions.ts: twitterLogin) -> Twitter login
# expects: a callback that already ran is refused with the failure screen, and the exchange is not repeated (test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation) -> Replay refused

fb_sdk='window.FB={init:o=>{window.__fbInit=o},login:(cb,o)=>{window.__fbLogin=o;cb(window.__fbAnswer)}};window.fbAsyncInit();'
retry='const clickSocial = async (name, part) => { const button = page.getByRole("button", { name }); await button.waitFor(); for (let i = 0; i < 8; i++) { const sent = page.waitForRequest(r => r.url().includes(part), { timeout: 2000 }).then(() => true, () => false); await button.click(); if (await sent) return; } throw new Error("no request to " + part + " after clicking " + name); };'
frames='const frames = () => page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));'

step "Open login page" "A signed-out visitor opens /auth/login; the form is followed by a divider reading or and the Google, Facebook and Twitter buttons in that order, and the Facebook SDK is loaded and started."
pw.sh open "$WEB/legal/cookies" > /dev/null
pw.sh run-code "async page => {
  await page.route('**/connect.facebook.net/**', route => route.fulfill({ contentType: 'application/javascript', body: \"$fb_sdk\" }));
  await page.context().clearCookies();
  await page.goto('$WEB/auth/login');
  await page.getByRole('button', { name: 'Continue with Facebook' }).waitFor();
  const seen = await page.evaluate(() => ({
    labels: [...document.querySelectorAll('main button')].map(b => b.textContent),
    icons: [...document.querySelectorAll('main button img')].map(i => decodeURIComponent(i.getAttribute('src'))),
    init: window.__fbInit,
    script: document.getElementById('facebook-jssdk')?.src,
  }));
  const labels = seen.labels.slice(1).join('|');
  if (labels !== 'Continue with Google|Continue with Facebook|Continue with Twitter') throw new Error('buttons: ' + labels);
  if (!/google\.svg.*facebook\.svg.*twitter\.svg/.test(seen.icons.join(' '))) throw new Error('icons: ' + seen.icons.join(' '));
  await page.getByText('or', { exact: true }).waitFor();
  if (!/^https:\/\/connect\.facebook\.net\/[a-z]{2}_[A-Z]{2}\/sdk\.js$/.test(seen.script)) throw new Error('SDK script: ' + seen.script);
  if (seen.init.xfbml !== false || seen.init.cookie !== false || typeof seen.init.appId !== 'string' || !/^v[0-9.]+\$/.test(seen.init.version)) throw new Error('FB.init options: ' + JSON.stringify(seen.init));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/login-buttons.png" > /dev/null

step "No Facebook SDK" "Open the login page when the Facebook SDK cannot load, and when its script defines no FB; the Facebook button stays hidden while Google and Twitter show."
pw.sh run-code "async page => {
  $frames
  await page.route('**/connect.facebook.net/**', route => route.abort());
  const failed = page.waitForEvent('requestfailed', request => request.url().includes('connect.facebook.net'));
  await page.goto('$WEB/auth/login');
  await failed;
  await page.getByRole('button', { name: 'Continue with Google' }).waitFor();
  await page.getByRole('button', { name: 'Continue with Twitter' }).waitFor();
  await frames();
  if (await page.getByRole('button', { name: 'Continue with Facebook' }).count()) throw new Error('Facebook button shows although the SDK did not load');
  await page.route('**/connect.facebook.net/**', route => route.fulfill({ contentType: 'application/javascript', body: 'window.fbAsyncInit();window.__fbCalled=true;' }));
  await page.goto('$WEB/auth/login');
  await page.waitForFunction(() => window.__fbCalled === true);
  await page.getByRole('button', { name: 'Continue with Twitter' }).waitFor();
  await frames();
  if (await page.getByRole('button', { name: 'Continue with Facebook' }).count()) throw new Error('Facebook button shows although the SDK defines no FB');
}" > /dev/null

step "Facebook cancelled" "With a working SDK, choose Facebook and close its popup; the SDK is asked to log in with the email scope, nothing is sent to the backend and the login page stays."
pw.sh run-code "async page => {
  $frames
  await page.route('**/connect.facebook.net/**', route => route.fulfill({ contentType: 'application/javascript', body: \"$fb_sdk\" }));
  const posts = [];
  page.on('request', request => { if (request.method() === 'POST' && request.url().includes('/authentication/facebook/')) posts.push(request.url()); });
  await page.goto('$WEB/auth/login?redirect=%2Flegal%2Fterms');
  const facebook = page.getByRole('button', { name: 'Continue with Facebook' });
  await facebook.waitFor();
  await page.evaluate(() => { window.__fbAnswer = {}; });
  for (let i = 0; i < 8 && !(await page.evaluate(() => !!window.__fbLogin)); i++) {
    await facebook.click();
    await page.waitForFunction(() => !!window.__fbLogin, null, { timeout: 2000 }).catch(() => {});
  }
  if (!(await page.evaluate(() => !!window.__fbLogin))) throw new Error('FB.login was never called');
  const options = await page.evaluate(() => window.__fbLogin);
  if (options.scope !== 'email') throw new Error('FB.login options: ' + JSON.stringify(options));
  await frames();
  if (posts.length) throw new Error('the page called the backend: ' + posts.join(', '));
  if (!page.url().includes('/auth/login')) throw new Error('left the login page: ' + page.url());
}" > /dev/null

step "Facebook login" "Choose Facebook and accept; the access token is posted with the user role, the account is signed in and lands on /legal/terms."
pw.sh run-code "async page => {
  $retry
  const bodies = [];
  page.on('request', request => { if (request.method() === 'POST' && request.url().includes('/authentication/facebook/login')) bodies.push(request.postData()); });
  await page.evaluate(() => { window.__fbAnswer = { authResponse: { accessToken: 'stub-fb-token' } }; });
  await clickSocial('Continue with Facebook', '/authentication/facebook/login');
  await page.waitForURL('$WEB/legal/terms');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  return { body: bodies[0] };
}" | tee "$EVIDENCE/facebook-login.json" | jq -e '.body | fromjson | .fbAccessToken == "stub-fb-token" and .roles == ["role.user"]' > /dev/null
test -n "$(db.sh "select id from skp_user where facebook_id is not null limit 1")"

step "Google login" "Choose Google on /auth/login?redirect=/legal/terms; the backend is asked for the Google address with a 43-character state, the stub sends the browser back to the callback page, which stays empty while the code is exchanged, then the account is signed in on /legal/terms."
google_one=$(pw.sh run-code "async page => {
  $retry
  const urls = [], bodies = [];
  page.on('request', request => {
    if (request.method() !== 'POST') return;
    if (request.url().includes('/authentication/google/url')) urls.push(request.url());
    if (request.url().includes('/authentication/google/login')) bodies.push(request.postData());
  });
  let held;
  const reached = new Promise(resolve => { held = resolve; });
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route('**/authentication/google/login*', async route => { held(); await gate; await route.continue(); });
  await page.context().clearCookies();
  await page.goto('$WEB/auth/login?redirect=%2Flegal%2Fterms');
  await clickSocial('Continue with Google', '/authentication/google/url');
  await page.waitForURL('**/auth/login/google?**');
  await reached;
  const landing = page.url();
  if (await page.getByRole('heading').count()) throw new Error('the callback page shows content while the code is exchanged');
  release();
  await page.waitForURL('$WEB/legal/terms');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  const left = await page.evaluate(() => sessionStorage.getItem('skippit.social.google.login'));
  await page.unrouteAll({ behavior: 'ignoreErrors' });
  return { url: urls[0], landing, body: bodies[0], left };
}")
echo "$google_one" > "$EVIDENCE/google-login.json"
pw.sh screenshot --filename="$EVIDENCE/google-signed-in.png" > /dev/null
jq -e '(.url | test("context=login")) and (.url | test("state=[A-Za-z0-9_-]{43}(&|$)")) and (.landing | test("/auth/login/google\\?code=stub-google-code&state=[A-Za-z0-9_-]{43}$")) and (.body | fromjson | .roles == ["role.user"] and .authenticationCode == "stub-google-code") and .left == null' <<< "$google_one" > /dev/null
state_one=$(jq -r '.url | capture("state=(?<s>[^&]+)").s' <<< "$google_one")
test "$(db.sh "select count(*) from skp_user where google_id = '100000000000000000001'")" = 1

step "Unsafe return path" "Sign out and choose Google on /auth/login?redirect=https://evil.test; the redirect is dropped, the account lands on the home page of this site, and the new state differs from the first."
google_two=$(pw.sh run-code "async page => {
  $retry
  const urls = [];
  page.on('request', request => { if (request.method() === 'POST' && request.url().includes('/authentication/google/url')) urls.push(request.url()); });
  await page.context().clearCookies();
  await page.goto('$WEB/auth/login?redirect=https%3A%2F%2Fevil.test');
  await clickSocial('Continue with Google', '/authentication/google/url');
  await page.waitForURL('$WEB/');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  return { url: urls[0] };
}")
state_two=$(jq -r '.url | capture("state=(?<s>[^&]+)").s' <<< "$google_two")
test -n "$state_two"
test "$state_two" != "$state_one"

step "Twitter login" "Choose Twitter on /auth/login?redirect=/legal/terms; the backend is asked for the Twitter address, the stub sends the browser back to the callback page, and the exchange posts the roles, request token, secret, OAuth token and verifier; the account lands on /legal/terms."
twitter=$(pw.sh run-code "async page => {
  $retry
  const urls = [], bodies = [], callbacks = [];
  page.on('request', request => {
    if (request.isNavigationRequest() && request.url().includes('/auth/login/twitter')) callbacks.push(request.url());
    if (request.method() !== 'POST') return;
    if (request.url().includes('/authentication/twitter/url')) urls.push(request.url());
    if (request.url().includes('/authentication/twitter/login')) bodies.push(request.postData());
  });
  await page.context().clearCookies();
  await page.goto('$WEB/auth/login?redirect=%2Flegal%2Fterms');
  await clickSocial('Continue with Twitter', '/authentication/twitter/url');
  await page.waitForURL('$WEB/legal/terms');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  return { url: urls[0], callback: callbacks[0], body: bodies[0] };
}")
echo "$twitter" > "$EVIDENCE/twitter-login.json"
jq -e '(.url | test("context=login")) and (.callback | test("/auth/login/twitter\\?oauth_token=.+&oauth_verifier=stub-x-verifier$")) and (.body | fromjson | .roles == ["role.user"] and .tokenSecret == "stub-x-request-secret" and .oauthVerifier == "stub-x-verifier" and .token == .oauthToken and (.token | length) > 0)' <<< "$twitter" > /dev/null
test "$(db.sh "select count(*) from skp_user where twitter_id is not null")" -ge 1

step "Replay refused" "Open the Twitter callback address again; the failure screen says We could not log you in with Twitter and the exchange is not repeated."
callback=$(jq -r .callback <<< "$twitter")
pw.sh run-code "async page => {
  const posts = [];
  page.on('request', request => { if (request.method() === 'POST' && request.url().includes('/authentication/twitter/login')) posts.push(request.url()); });
  await page.goto('$callback');
  await page.getByRole('heading', { name: 'Something went wrong' }).waitFor();
  await page.getByText('We could not log you in with Twitter. Please try again.').waitFor();
  if (posts.length) throw new Error('the replayed callback called the backend again');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/replay-refused.png" > /dev/null
