# Return from Google or Twitter to the callback page: refused callbacks show the failure screen, and a signed-in account links a Google account.
# touches: src/hooks/auth/use-social-landing.ts src/pages/auth/[context]/[provider].tsx src/auth/auth-actions.ts
# covers: /auth/[context]/[provider]
# shares: social-stub: the one Google, Facebook and X stub profile every social sign-in and link uses
# expects: an address with an unknown provider is a 404 page (auth/[context]/[provider].tsx: getServerSideProps) -> Unknown provider and context
# expects: an address with an unknown context is a 404 page (auth/[context]/[provider].tsx: getServerSideProps) -> Unknown provider and context
# expects: a Google answer with an error shows the failure screen naming Google and does not call the backend (use-social-landing.ts: useSocialLanding; auth/[context]/[provider].tsx: SocialLandingPage) -> Provider cancelled
# expects: a Twitter answer with denied shows the failure screen naming Twitter and does not call the backend (use-social-landing.ts: useSocialLanding; auth/[context]/[provider].tsx: SocialLandingPage) -> Provider cancelled
# expects: an attempt stored for another context is not accepted: a link callback finds no link attempt, so it fails without calling the backend and returns to the home page (test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation; use-social-landing.ts: fail) -> Other context
# expects: an attempt stored for another provider is not accepted and stays stored (test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation) -> Other provider
# expects: an answer whose state does not match the attempt is refused (test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation) -> Mismatched attempt
# expects: a refused answer still consumes the stored attempt (test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation) -> Mismatched attempt
# expects: an attempt older than ten minutes is refused (test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation) -> Expired attempt
# expects: an attempt stored as broken text is refused (test/auth-client.test.mjs: social attempts: match, consume once, expiry, context and provider isolation) -> Malformed attempt
# expects: when the backend refuses the exchange the callback page shows the failure screen and stays on the page (use-social-landing.ts: useSocialLanding; auth-actions.ts: googleLogin) -> Exchange fails
# expects: a link callback waits for the restored login, posts the code to the google link endpoint and opens the linked accounts page, and the account now holds the Google profile (use-social-landing.ts: useSocialLanding; auth-actions.ts: googleLogin) -> Link account
# expects: a link refused by the backend because another account holds the Google profile shows the link failure screen and returns to the page the attempt came from (use-social-landing.ts: useSocialLanding, fail) -> Link conflict
# expects: a link callback without a signed-in account fails without calling the backend, never falls back to login, and returns to the page the attempt came from (use-social-landing.ts: useSocialLanding, fail) -> Link signed out

user=verify-auth-social-callback-user@example.com
linker=verify-auth-social-callback-linker@example.com
holder=verify-auth-social-callback-holder@example.com
google_id=100000000000000000001

cleanup() {
  db.sh "update skp_user set google_id = null, google_email = null where lower(email) in ('$linker', '$holder')" > /dev/null || true
}

account.sh create "$user" user Verify Callback > /dev/null
account.sh create "$linker" user Verify Linker > /dev/null
account.sh create "$holder" user Verify Holder > /dev/null
cleanup

frames='const frames = () => page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));'
posts='const posts = []; page.on("request", request => { if (request.method() === "POST" && /\/authentication\/(google|twitter|facebook)\//.test(request.url())) posts.push(request.url()); });'
attempt='const attempt = extra => JSON.stringify({ provider: "google", context: "login", roles: ["role.user"], returnPath: null, createdAt: Date.now(), state: "verify-state", ...extra });'
seed="const seed = async (key, value) => { await page.goto('$WEB/legal/cookies'); await page.evaluate(([k, v]) => { sessionStorage.clear(); sessionStorage.setItem(k, v); }, [key, value]); };"
seed_in="const seed = async (key, value) => { await page.goto('$WEB/legal/cookies'); await page.getByRole('button', { name: 'Open account menu' }).waitFor(); await page.evaluate(([k, v]) => { sessionStorage.clear(); sessionStorage.setItem(k, v); }, [key, value]); };"

step "Unknown provider and context" "Open /auth/login/github and /auth/foo/google; each is a 404 page."
pw.sh open "$WEB/legal/cookies" > /dev/null
pw.sh run-code "async page => {
  for (const path of ['/auth/login/github', '/auth/foo/google']) {
    const response = await page.goto('$WEB' + path);
    if (response.status() !== 404) throw new Error(path + ' answered ' + response.status());
  }
}" > /dev/null

step "Provider cancelled" "With a stored attempt, open the Google callback with error=access_denied and the Twitter callback with denied=...; each shows Something went wrong naming its provider and calls no backend endpoint."
signin.sh "$user" /settings
pw.sh run-code "async page => {
  $posts
  $attempt
  $seed
  await seed('skippit.social.google.login', attempt({}));
  await page.goto('$WEB/auth/login/google?error=access_denied&code=c&state=verify-state');
  await page.getByRole('heading', { name: 'Something went wrong' }).waitFor();
  await page.getByText('We could not log you in with Google. Please try again.').waitFor();
  await seed('skippit.social.twitter.login', attempt({ provider: 'twitter', state: undefined, token: 'verify-token', tokenSecret: 'verify-secret' }));
  await page.goto('$WEB/auth/login/twitter?denied=verify-token');
  await page.getByRole('heading', { name: 'Something went wrong' }).waitFor();
  await page.getByText('We could not log you in with Twitter. Please try again.').waitFor();
  if (posts.length) throw new Error('a cancelled callback called ' + posts.join(', '));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/provider-cancelled.png" > /dev/null

step "Other context" "Store a Google login attempt and open the Google link callback; the link finds no attempt of its own, calls no backend endpoint and returns to the home page, and the login attempt stays stored."
pw.sh run-code "async page => {
  $posts
  $attempt
  $seed
  await seed('skippit.social.google.login', attempt({}));
  await page.goto('$WEB/auth/link/google?code=c&state=verify-state');
  await page.waitForURL('$WEB/');
  if (posts.length) throw new Error('the link callback called ' + posts.join(', '));
  const kept = await page.evaluate(() => sessionStorage.getItem('skippit.social.google.login'));
  if (kept === null) throw new Error('the login attempt was consumed by the link callback');
}" > /dev/null

step "Other provider" "Store a Google login attempt and open the Twitter callback; the failure screen names Twitter, no backend endpoint is called, and the Google attempt stays stored."
pw.sh run-code "async page => {
  $posts
  $attempt
  $seed
  await seed('skippit.social.google.login', attempt({}));
  await page.goto('$WEB/auth/login/twitter?oauth_token=verify-token&oauth_verifier=verify-verifier');
  await page.getByRole('heading', { name: 'Something went wrong' }).waitFor();
  await page.getByText('We could not log you in with Twitter. Please try again.').waitFor();
  if (posts.length) throw new Error('the callback called ' + posts.join(', '));
  const kept = await page.evaluate(() => sessionStorage.getItem('skippit.social.google.login'));
  if (kept === null) throw new Error('the Google attempt was consumed by the Twitter callback');
}" > /dev/null

step "Mismatched attempt" "Store a Google attempt with one state and open the callback with another; the failure screen shows, no backend endpoint is called, and the stored attempt is gone."
pw.sh run-code "async page => {
  $posts
  $attempt
  $seed
  await seed('skippit.social.google.login', attempt({}));
  await page.goto('$WEB/auth/login/google?code=c&state=another-state');
  await page.getByRole('heading', { name: 'Something went wrong' }).waitFor();
  await page.getByText('We could not log you in with Google. Please try again.').waitFor();
  if (posts.length) throw new Error('the callback called ' + posts.join(', '));
  const kept = await page.evaluate(() => sessionStorage.getItem('skippit.social.google.login'));
  if (kept !== null) throw new Error('the refused attempt is still stored');
}" > /dev/null

step "Expired attempt" "Store a Google attempt made eleven minutes ago and open its callback; the failure screen shows and no backend endpoint is called."
pw.sh run-code "async page => {
  $posts
  $attempt
  $seed
  await seed('skippit.social.google.login', attempt({ createdAt: Date.now() - 10 * 60 * 1000 - 1000 }));
  await page.goto('$WEB/auth/login/google?code=c&state=verify-state');
  await page.getByRole('heading', { name: 'Something went wrong' }).waitFor();
  if (posts.length) throw new Error('the callback called ' + posts.join(', '));
}" > /dev/null

step "Malformed attempt" "Store broken text as the Google attempt and open its callback; the failure screen shows and no backend endpoint is called."
pw.sh run-code "async page => {
  $posts
  $seed
  await seed('skippit.social.google.login', '{broken');
  await page.goto('$WEB/auth/login/google?code=c&state=verify-state');
  await page.getByRole('heading', { name: 'Something went wrong' }).waitFor();
  if (posts.length) throw new Error('the callback called ' + posts.join(', '));
}" > /dev/null

step "Exchange fails" "With a valid attempt, open the Google callback while the backend answers 500 to the login call; the failure screen shows and the browser stays on the callback page."
pw.sh run-code "async page => {
  $attempt
  $seed
  await seed('skippit.social.google.login', attempt({}));
  await page.route('**/authentication/google/login*', route => route.fulfill({ status: 500, contentType: 'application/json', body: '{}' }));
  try {
    await page.goto('$WEB/auth/login/google?code=c&state=verify-state');
    await page.getByRole('heading', { name: 'Something went wrong' }).waitFor();
    await page.getByText('We could not log you in with Google. Please try again.').waitFor();
    if (!page.url().includes('/auth/login/google')) throw new Error('left the callback page: ' + page.url());
  } finally {
    await page.unrouteAll({ behavior: 'ignoreErrors' });
  }
}" > /dev/null

step "Link account" "Signed in as an account without a Google profile, open the Google link callback with a stored link attempt; the code is posted to the google link endpoint, the linked accounts page opens, and the backend stores the Google profile on the account."
link_once() {
  db.sh "update skp_user set google_id = null, google_email = null where google_id = '$google_id' or lower(google_email) = 'google.user@example.test'" > /dev/null
  VERIFY_SESSION=$VERIFY_FEATURE-linker pw.sh run-code "async page => {
    $posts
    $attempt
    $seed_in
    await seed('skippit.social.google.link', attempt({ context: 'link', returnPath: '/legal/terms' }));
    await page.goto('$WEB/auth/link/google?code=stub-google-code&state=verify-state');
    await page.waitForURL(url => ['/settings/accounts', '/legal/terms'].includes(url.pathname));
    if (!page.url().endsWith('/settings/accounts')) throw new Error('the link failed and returned to ' + page.url() + '; calls: ' + posts.join(', '));
    if (!posts.some(url => url.includes('/authentication/google/link'))) throw new Error('no call to the google link endpoint: ' + posts.join(', '));
    if (posts.some(url => url.includes('/google/login'))) throw new Error('the link fell back to login');
  }" > /dev/null
}
VERIFY_SESSION=$VERIFY_FEATURE-linker signin.sh "$linker" /settings
linked=
for try in 1 2 3; do
  if link_once; then linked=yes; break; fi
done
test -n "$linked"
db.sh "select google_id || ' ' || google_email from skp_user where lower(email) = '$linker'" | tee "$EVIDENCE/linked.txt" | grep -qx "$google_id google.user@example.test"

step "Link conflict" "Signed in as another account, open the Google link callback with a stored link attempt while the first account holds the profile; the backend answers 409, the link failure screen shows, and the browser returns to /legal/cookies."
VERIFY_SESSION=$VERIFY_FEATURE-holder signin.sh "$holder" /settings
VERIFY_SESSION=$VERIFY_FEATURE-holder pw.sh run-code "async page => {
  $attempt
  $seed_in
  await page.addInitScript(() => {
    new MutationObserver(() => { if (document.body && document.body.innerText.includes('We could not connect your Google account. Please try again.')) window.__linkFailureSeen = true; }).observe(document, { childList: true, subtree: true, characterData: true });
  });
  await seed('skippit.social.google.link', attempt({ context: 'link', returnPath: '/legal/cookies' }));
  const conflict = page.waitForResponse(response => response.url().includes('/authentication/google/link'));
  await page.goto('$WEB/auth/link/google?code=stub-google-code&state=verify-state');
  const status = (await conflict).status();
  if (status !== 409) throw new Error('the link answered ' + status);
  await page.waitForURL('$WEB/legal/cookies');
  if (!(await page.evaluate(() => window.__linkFailureSeen === true))) throw new Error('the link failure screen never showed');
}" > /dev/null
test "$(db.sh "select count(*) from skp_user where lower(email) = '$holder' and google_id is not null")" = 0

step "Link signed out" "With no signed-in account, open the Google link callback with a stored link attempt; the link failure screen shows, no backend endpoint is called, and the browser returns to /legal/cookies."
pw.sh run-code "async page => {
  $posts
  $attempt
  $seed
  await page.context().clearCookies();
  await page.addInitScript(() => {
    new MutationObserver(() => { if (document.body && document.body.innerText.includes('We could not connect your Google account. Please try again.')) window.__linkFailureSeen = true; }).observe(document, { childList: true, subtree: true, characterData: true });
  });
  await seed('skippit.social.google.link', attempt({ context: 'link', returnPath: '/legal/cookies' }));
  await page.goto('$WEB/auth/link/google?code=stub-google-code&state=verify-state');
  await page.waitForURL('$WEB/legal/cookies');
  if (!(await page.evaluate(() => window.__linkFailureSeen === true))) throw new Error('the link failure screen never showed');
  if (posts.length) throw new Error('the link callback called ' + posts.join(', '));
}" > /dev/null
