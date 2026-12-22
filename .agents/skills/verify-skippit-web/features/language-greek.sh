# Read and use the website in Greek: switch language, get Greek dates, prices and emails, and let search engines find both languages.
# touches: src/i18n/use-i18n.ts src/i18n/lang/i18n.el.ts src/components/layout/language-switcher.tsx src/actions/save-language.ts src/pages/_app.tsx src/components/legal/terms-greek.tsx src/components/legal/privacy-greek.tsx src/components/legal/cookies-greek.tsx src/hooks/auth/use-login.ts src/hooks/auth/use-register.ts src/hooks/auth/use-social-landing.ts src/components/auth/social/social-attempts.ts next.config.js
# covers: src/components/layout/language-switcher.tsx onSwitch
# shares: social-stub: the one Google, Facebook and X stub profile every social sign-in and link uses
# expects: the English page links to the same page in Greek, and the Greek one back to English (language-switcher.tsx: LanguageSwitcher) -> Switch language
# expects: switching language loads the page anew, so maps, the payment form and fetched data never keep the old language (language-switcher.tsx: onSwitch) -> Switch language
# expects: a Greek page has Greek text, a Greek title, Greek letters in the Greek fonts, and lang="el" (use-i18n.ts: getI18n; _app.tsx: App) -> Switch language
# expects: the chosen language is remembered for the next visit to the home page (language-switcher.tsx: onSwitch) -> Remember language
# expects: a first visit with a Greek browser opens the Greek home page, any other browser the English one, and other pages never redirect (next.config.js: nextConfig) -> First visit
# expects: the server sends Greek pages in Greek: title, description, dates and featured places (use-i18n.ts: getI18n; server-render.ts: serverRender) -> Greek HTML
# expects: the terms, the privacy policy and the cookie policy are in Greek (terms.tsx: TermsAndConditionsPage; privacy.tsx: PrivacyPolicyPage; cookies.tsx: CookiesPage) -> Greek HTML
# expects: the Greek terms give the same payment, cancellation and refund rules as the English ones (terms-greek.tsx: TermsGreek) -> Greek HTML
# expects: prices and the date picker follow the language (use-i18n.ts: createI18n) -> Dates and prices
# expects: an account registered in Greek gets its confirmation email in Greek, linking to the Greek site (use-register.ts: onSubmit) -> Register in Greek
# expects: logging in saves the language of the site for emails (use-login.ts: useLogin) -> Log in saves language
# expects: switching language while signed in saves it for emails (language-switcher.tsx: onSwitch) -> Switch saves language
# expects: a Google login started in Greek ends on the Greek site and saves Greek (use-social-landing.ts: useSocialLanding; social-attempts.ts: startAttempt) -> Google login in Greek

skp=verify-language-greek
boat=verify-language-greek-yacht
user=verify-language-greek-user@example.com
fresh=verify-language-greek-$((EPOCHSECONDS % 100000))@example.com
title='Σκίπερ και ναύλωση σκαφών στην Ελλάδα | Skippit'
hero='Σαλπάρετε στα ελληνικά νησιά.'

cleanup() {
  skipper.sh delete "$skp" > /dev/null || true
  yacht.sh delete "$boat" > /dev/null || true
}
page() { curl -sS --max-time 30 -o "$EVIDENCE/$1.html" -w '%{http_code}' "${@:3}" "$WEB$2"; }
has() {
  sed 's/<script id="__NEXT_DATA__".*//' "$EVIDENCE/$1.html" | grep -qF -- "$2" || { echo "$1.html does not hold: $2" >&2; return 1; }
}
saved_language() { db.sh "select coalesce(locale, '-') from skp_user where email = '$1'"; }
has_google_language() { test "$(db.sh "select coalesce(locale, '-') from skp_user where google_id is not null order by last_login desc limit 1")" = "$1"; }
has_language() { test "$(saved_language "$1")" = "$2"; }

step "Switch language" "Choose Ελληνικά in the footer of the skipper search; the same page loads anew in Greek. English goes back."
pw.sh open "$WEB/search?guests=3" > /dev/null
pw.sh run-code "async page => {
  await page.evaluate(() => { window.keptByPage = true; });
  await page.getByRole('contentinfo').getByRole('link', { name: 'Ελληνικά' }).click();
  await page.waitForURL('$WEB/el/search?guests=3');
  await page.waitForFunction(() => document.documentElement.lang === 'el' && document.title === 'Βρείτε σκίπερ στην Ελλάδα | Skippit');
  if (await page.evaluate(() => window.keptByPage)) throw new Error('the page did not load anew');
  await page.getByRole('contentinfo').getByRole('link', { name: 'English' }).click();
  await page.waitForURL('$WEB/search?guests=3');
  await page.waitForFunction(() => document.documentElement.lang === 'en' && document.title === 'Find a skipper in Greece | Skippit');
  await page.goto('$WEB/');
  await page.getByRole('banner').getByRole('link', { name: 'Ελληνικά' }).click();
  await page.waitForURL('$WEB/el');
  await page.getByRole('heading', { name: '$hero', level: 1 }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  const missing = await page.evaluate(() => ['Manrope', 'Open Sans'].filter(name => ![...document.fonts].some(font => font.family.replace(/\"/g, '') === name && font.status === 'loaded')));
  if (missing.length) throw new Error('Greek fonts not used: ' + missing.join(', '));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/home-greek.png" > /dev/null

step "Remember language" "With Greek chosen, opening the home page address opens the Greek home page; after choosing English it stays English."
pw.sh run-code "async page => {
  await page.goto('$WEB/');
  await page.waitForURL('$WEB/el');
  await page.getByRole('contentinfo').getByRole('link', { name: 'English' }).click();
  await page.waitForURL('$WEB/');
  await page.goto('$WEB/');
  await page.getByRole('heading', { name: 'Sail the Greek islands.', level: 1 }).waitFor();
  if (page.url() !== '$WEB/') throw new Error('the home page opened ' + page.url());
}" > /dev/null

step "First visit" "Without a choice, a Greek browser is sent from / to /el; a German one and one without a language stay on English; /search does not redirect."
curl -sS -o /dev/null -D "$EVIDENCE/first-visit-headers.txt" -H 'Accept-Language: el-GR,el;q=0.9,en;q=0.8' "$WEB/"
grep -qE '^HTTP/[0-9.]+ 307' "$EVIDENCE/first-visit-headers.txt"
grep -qiE '^location: ([a-z]+://[^/]+)?/el' "$EVIDENCE/first-visit-headers.txt"
test "$(page german / -H 'Accept-Language: de-DE,de;q=0.9')" = 200
test "$(page plain /)" = 200
test "$(page search /search -H 'Accept-Language: el')" = 200
has search 'Find a skipper in Greece | Skippit</title>'

step "Greek HTML" "The HTML of the Greek home page, both searches, a skipper, a yacht, the terms, the privacy policy and the cookie policy is Greek."
info=$(skipper.sh create "$skp" --from "$(date -u +%F)" --to "$(date -d '+60 days' +%F)" --amount 1250)
id=$(jq -r .skipperId <<< "$info")
boat_id=$(yacht.sh create "$boat" --images 5 | jq -er .yachtId)
name=$(api.sh GET "/api/product/crew/$id" | jq -er .name)
test "$(page home /el)" = 200
has home '<html lang="el"'
has home ">$title</title>"
has home '<meta name="description" content="Βρείτε διπλωματούχο σκίπερ'
has home ">$hero</h1>"
has home 'aria-label="Κυβερνήτες σε '
has home '>Όλοι οι προορισμοί'
test "$(page profile "/el/profiles/$id")" = 200
has profile ">$name, σκίπερ | Skippit</title>"
has profile "Μέλος από "
test "$(page search "/el/search?from=$(date -u +%F)&to=$(date -u -d "+2 days" +%F)")" = 200
has search '>Βρείτε σκίπερ στην Ελλάδα | Skippit</title>'
has search ">$name</h2>"
test "$(page search-yachts '/el/search/yachts?from=2027-06-10&to=2027-06-12')" = 200
has search-yachts '>Ναυλώστε σκάφος στην Ελλάδα | Skippit</title>'
has search-yachts ">$boat</h2>"
test "$(page yacht "/el/yachts/$boat_id")" = 200
has yacht '| Ναύλωση σκάφους στο Skippit</title>'
has yacht ">$boat</h1>"
has yacht '>Αναχώρηση και επιστροφή</h2>'
test "$(page terms /el/legal/terms)" = 200
has terms '>Όροι και προϋποθέσεις | Skippit</title>'
has terms '<h2>1. Κράτηση και πληρωμή:</h2>'
has terms 'κάνετε μία πληρωμή για όλο το ταξίδι'
has terms 'Έως και την πρώτη ημερομηνία, σας επιστρέφεται ολόκληρο το ποσό.'
has terms 'και ακυρώσετε πριν χρεωθεί η κάρτα σας, ακυρώνεται ολόκληρο το ταξίδι'
has terms 'Ξεκινούν αυτόματα'
has terms 'Ενοικιάζοντας σκάφος και σκίπερ από το Skippit, δηλώνετε'
test "$(grep -cE '\[X\]|Your Company Name|χωρίς επιστροφή χρημάτων' "$EVIDENCE/terms.html")" = 0
test "$(page privacy /el/legal/privacy)" = 200
has privacy '>Πολιτική απορρήτου | Skippit</title>'
has privacy '<h2>1. Συλλογή και χρήση δεδομένων</h2>'
test "$(page cookies /el/legal/cookies)" = 200
has cookies '>Πολιτική cookies | Skippit</title>'
has cookies '<h2>2. Cookies που χρειάζεται ο ιστότοπος</h2>'
test "$(grep -ci 'lorem ipsum' "$EVIDENCE/cookies.html")" = 0

step "Dates and prices" "On the skipper's Greek page with dates, the price reads 1.250,00 € and more, and the calendar names the month in Greek; a yacht's price reads 400,00 €."
from=$(date -d '+20 days' +%F) to=$(date -d '+22 days' +%F)
month=$(python3 -c "import sys; print(['Ιαν','Φεβ','Μαρ','Απρ','Μα','Ιουν','Ιουλ','Αυγ','Σεπ','Οκτ','Νοε','Δεκ'][int(sys.argv[1]) - 1])" "$(date -d '+20 days' +%m)")
pw.sh run-code "async page => {
  await page.goto('$WEB/el/profiles/$id?from=$from&to=$to&guests=2');
  await page.getByText(/^[0-9]{1,3}([.][0-9]{3})*,[0-9]{2}\s€$/).first().waitFor();
  const check = page.getByRole('button', { name: /^Επιβίβαση/ }).first();
  await check.filter({ hasText: '$month' }).waitFor();
  await check.click();
  await page.getByRole('grid').first().waitFor();
  const caption = await page.getByRole('grid').first().getAttribute('aria-label');
  if (!caption.startsWith('$month'.slice(0, 2))) throw new Error('the calendar shows ' + caption);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/skipper-greek.png" > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/el/yachts/$boat_id?from=2027-06-10&to=2027-06-12&guests=2');
  await page.getByRole('heading', { level: 1, name: '$boat' }).waitFor();
  await page.getByText(/^400,00\s€$/).first().waitFor();
}" > /dev/null
pw.sh screenshot --full-page --filename="$EVIDENCE/yacht-greek.png" > /dev/null

step "Register in Greek" "Register on the Greek site; the confirmation email is in Greek and its link opens the Greek site."
pw.sh run-code "async page => {
  await page.goto('$WEB/el/auth/register/user');
  await page.waitForLoadState('networkidle');
  await page.locator('input[name=email]').fill('$fresh');
  await page.locator('input[name=firstName]').fill('Ελένη');
  await page.locator('input[name=lastName]').fill('Δοκιμή');
  await page.locator('input[name=password]').fill('$PASSWORD');
  await page.locator('input[name=passwordRepeat]').fill('$PASSWORD');
  await page.locator('input[name=acceptTerms]').check();
  await page.getByRole('button', { name: 'Δημιουργία λογαριασμού', exact: true }).click();
  await page.waitForURL('$WEB/el/register/photo');
}" > /dev/null
mail.sh text "$fresh" > "$EVIDENCE/confirmation-email.txt"
grep -qxF 'Subject: Επιβεβαιώστε το email σας' "$EVIDENCE/confirmation-email.txt"
grep -qF 'Γεια σας Ελένη' "$EVIDENCE/confirmation-email.txt"
mail.sh link "$fresh" /auth/verify/ | grep -qE '^https?://[^/]+/el/auth/verify/'
test "$(saved_language "$fresh")" = el

step "Log in saves language" "An account that never chose a language logs in on the Greek site; its emails are then in Greek."
account.sh create "$user" user Verify Language > /dev/null
db.sh "update skp_user set locale = null where email = '$user'" > /dev/null
pw-close > /dev/null 2>&1 || true
pw.sh open "$WEB/el/auth/login" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('textbox', { name: 'Email' }).fill('$user');
  await page.getByRole('textbox', { name: 'Κωδικός πρόσβασης' }).fill('$PASSWORD');
  await page.getByRole('main').getByRole('button', { name: 'Σύνδεση' }).click();
  await page.waitForURL('$WEB/el');
  await page.getByRole('button', { name: 'Άνοιγμα μενού λογαριασμού' }).waitFor();
}" > /dev/null
wait_for 10 has_language "$user" el

step "Switch saves language" "Signed in, choose English in the header; the account's emails are then in English."
pw.sh run-code "async page => {
  await page.getByRole('banner').getByRole('link', { name: 'English' }).click();
  await page.waitForURL('$WEB/');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null
wait_for 10 has_language "$user" en

step "Google login in Greek" "Choose Google on the Greek login page; after Google's stub sends the browser back, the account is on the Greek site and its emails are in Greek."
db.sh "update skp_user set locale = null where google_id is not null" > /dev/null
pw.sh run-code "async page => {
  await page.context().clearCookies();
  await page.goto('$WEB/el/auth/login?redirect=/legal/terms');
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', { name: 'Συνέχεια με Google' }).press('Enter');
  await page.waitForURL(/[/]el[/](legal[/]terms|register[/]photo)/);
  await page.getByRole('button', { name: 'Άνοιγμα μενού λογαριασμού' }).waitFor();
}" > /dev/null
wait_for 10 has_google_language el
pw.sh screenshot --filename="$EVIDENCE/google-greek.png" > /dev/null
