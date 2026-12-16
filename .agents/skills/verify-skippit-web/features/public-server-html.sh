# Read the public pages as a search engine does: their content, titles and descriptions in the HTML, the sitemap and robots.txt.
# touches: src/actions/server-render.ts src/utils/server-config.ts src/components/layout/layout-default.tsx src/pages/sitemap.xml.tsx src/pages/robots.txt.tsx src/pages/index.tsx src/pages/search/index.tsx src/pages/search/yachts.tsx src/pages/profiles/[id].tsx src/pages/yachts/[id].tsx src/hooks/search/use-search-results.ts src/utils/meta.ts src/actions/swr-config.ts
# covers: /sitemap.xml, /robots.txt
# expects: the home page's HTML holds the featured places where skippers depart, a title and a description (index.tsx: Home) -> Read home
# expects: the skipper search's HTML holds the skippers free on the dates of its address (use-search-results.ts: serverRenderSearch) -> Read searches
# expects: the searches without dates, as the sitemap lists them, hold the skippers and yachts free today (use-search-results.ts: serverRenderSearch) -> Read searches
# expects: the yacht search's HTML holds the yachts free on the dates of its address (use-search-results.ts: serverRenderSearch) -> Read searches
# expects: a skipper's HTML holds the profile, titled with the skipper's name and described by the bio (profiles/[id].tsx: SkipperPage) -> Read product pages
# expects: a yacht's HTML holds the yacht, titled with its name and location (yachts/[id].tsx: BoatPage) -> Read product pages
# expects: a long description is cut at a word to at most 160 characters (meta.ts: toMetaDescription) -> Read product pages
# expects: each legal page has its own title and description (legal-page.tsx: LegalPage) -> Read legal pages
# expects: an unknown or malformed skipper or yacht id answers 404 (server-render.ts: serverRender) -> Read unknown pages
# expects: a signed-in owner's cookie never changes the HTML: the owner's draft profile still answers 404 without the owner's data (server-render.ts: fetchPublic) -> Read as a signed-in owner
# expects: content the server rendered is not covered by the loading overlay while the browser refreshes it (swr-config.ts: showLoadingUntilFirstData) -> Open in a browser
# expects: a product page keeps the server's content when the browser's refresh of it fails (profiles/[id].tsx: SkipperPage; yachts/[id].tsx: BoatPage) -> Open in a browser
# expects: a product page keeps its content when the visitor changes the guests after a failed refresh (profiles/[id].tsx: SkipperPage; yachts/[id].tsx: BoatPage) -> Open in a browser
# expects: a malformed skipper or yacht id shows the Not Found image (http.ts: isMissing) -> Open malformed ids
# expects: the browser takes over the server's HTML without rendering it again (server-render.ts: serverRender) -> Open in a browser
# expects: the sitemap lists the public pages and every active skipper and yacht, and no draft (sitemap.xml.tsx: getServerSideProps) -> Read sitemap
# expects: the sitemap lists every page in English and in Greek, and ties the two together for search engines (sitemap.xml.tsx: localizedUrls) -> Read sitemap
# expects: a skipper or yacht that stops being active leaves the sitemap (sitemap.xml.tsx: getServerSideProps) -> Read sitemap
# expects: robots.txt allows every page and names the sitemap (robots.txt.tsx: getServerSideProps) -> Read sitemap
# expects: with the backend down, home and search answer 200 with their own content, and product pages 503 (server-render.ts: serverRender) -> Backend down or slow
# expects: a profile whose reviews cannot be loaded is still sent whole, with 200 (server-render.ts: serverRender) -> Backend down or slow
# expects: with a backend that never answers, pages are sent within seconds (server-render.ts: fetchPublic) -> Backend down or slow
# expects: the sitemap answers 503 while the backend is down, and 404 without a site address (sitemap.xml.tsx: getServerSideProps) -> Backend down or slow

skp=verify-public-html
draft=verify-public-html-draft
yacht=verify-public-html-yacht
probe=verify-public-html-$$

cleanup() {
  docker rm -fv "$probe" > /dev/null 2>&1 || true
  skipper.sh delete "$skp" || true
  skipper.sh delete "$draft" || true
  yacht.sh delete "$yacht" || true
}

page() { curl -sS --max-time 30 -o "$EVIDENCE/$1.html" -w '%{http_code}' "${@:3}" "$WEB$2"; }
visible() { sed 's/<script id="__NEXT_DATA__".*//' "$EVIDENCE/$1.html"; }
has() {
  visible "$1" | grep -qF -- "$2" || { echo "$1.html does not hold: $2" >&2; return 1; }
}

step "Read home" "The home page's HTML holds the hero, a featured skipper destination, its title and its description."
cleanup
trips-settings.sh seasons > /dev/null
info=$(skipper.sh create "$skp" --from "$(date -u +%F)" --to "$(date -d '+60 days' +%F)")
id=$(jq -r .skipperId <<< "$info")
from=$(jq -r .from <<< "$info")
yacht_id=$(yacht.sh create "$yacht" --images 1 | jq -er .yachtId)
name=$(api.sh GET "/api/product/crew/$id" | jq -er .name)
test "$(page home /)" = 200
has home '>Skippers and yacht charters in Greece | Skippit</title>'
has home '<meta name="description" content="Hire a licensed skipper'
has home 'aria-label="Skippers at '
has home 'href="/search?place='

step "Read searches" "The skipper and yacht searches with dates hold the skipper and the yacht in their HTML, each with its own title; without dates they hold the skipper and the yacht free today."
test "$(page search "/search?from=$from&to=$(date -d "$from +2 days" +%F)")" = 200
has search '>Find a skipper in Greece | Skippit</title>'
has search ">$name</h2>"
test "$(page search-no-dates /search)" = 200
has search-no-dates ">$name</h2>"
test "$(page search-yachts '/search/yachts?from=2027-06-10&to=2027-06-12')" = 200
has search-yachts '>Charter a yacht in Greece | Skippit</title>'
has search-yachts ">$yacht</h2>"
db.sh "update skp_availability_date set date = current_date where date = '2027-06-05' and availability_fk = (select id from skp_availability where product_fk = $yacht_id)" > /dev/null
test "$(page search-yachts-no-dates /search/yachts)" = 200
has search-yachts-no-dates ">$yacht</h2>"

step "Read product pages" "The skipper's and the yacht's HTML hold their name, title and description; a long bio is cut to 160 characters at a word."
test "$(page profile "/profiles/$id")" = 200
has profile ">$name, skipper | Skippit</title>"
has profile "<meta name=\"description\" content=\"$skp skipper bio"
has profile ">$name</h1>"
test "$(page yacht "/yachts/$yacht_id")" = 200
has yacht ">$yacht, Olympic Marina | Yacht charter on Skippit</title>"
has yacht "<meta name=\"description\" content=\"Charter $yacht, Olympic Marina:"
has yacht ">$yacht</h1>"
bio=$(db.sh "select bio from skp_crew where id = $id")
db.sh "update skp_crew set bio = repeat('Sailing the Cyclades. ', 20) where id = $id" > /dev/null
test "$(page profile-long "/profiles/$id")" = 200
visible profile-long | grep -oP '<meta name="description" content="\K[^"]*' | jq -Re 'length <= 160 and endswith("…") and startswith("Sailing the Cyclades. Sailing")' > /dev/null
db.sh "update skp_crew set bio = '$bio' where id = $id" > /dev/null

step "Read legal pages" "The three legal pages have their own titles and descriptions."
for legal in 'privacy:Privacy Policy' 'terms:Terms &amp; Conditions' 'cookies:Cookie Policy'; do
  test "$(page "legal-${legal%%:*}" "/legal/${legal%%:*}")" = 200
  has "legal-${legal%%:*}" ">${legal#*:} | Skippit</title>"
  has "legal-${legal%%:*}" '<meta name="description" content="'
done

step "Read unknown pages" "Unknown and malformed skipper and yacht ids answer 404."
for path in /profiles/999999999 /profiles/abc /profiles/..%2F..%2Fadmin%2Fusers /yachts/999999999 /yachts/abc; do
  status=$(page unknown "$path")
  test "$status" = 404 || { echo "$path answered $status" >&2; exit 1; }
done

step "Read as a signed-in owner" "The owner of a draft asks for the draft's page with the sign-in cookie; the HTML answers 404 without the owner's name, and the cookie still signs the owner in afterwards."
account.sh create "$draft-owner@example.com" business Draft Secretowner > /dev/null
draft_id=$(api.sh --as "$draft-owner@example.com" POST /api/business/listings/skippers | jq -er .id)
jar=$(mktemp "$EVIDENCE/cookies.XXXXXX")
curl -fsS -c "$jar" -H 'Content-Type: application/json' -H 'X-Skippit-Request: 1' -H "Origin: $WEB" -o /dev/null "$API/authentication/token" \
  --data "$(jq -nc --arg u "$draft-owner@example.com" --arg p "$PASSWORD" '{username: $u, password: $p, grant_type: "password", scope: "token idtoken"}')"
grep -q refresh_token "$jar"
test "$(page draft-owner "/profiles/$draft_id" -b "$jar")" = 404
test "$(grep -cE 'Secretowner|refresh_token|access_token|Draft S' "$EVIDENCE/draft-owner.html")" = 0
test "$(page home-signed-in / -b "$jar" -D "$EVIDENCE/home-headers.txt")" = 200
test "$(visible home-signed-in | grep -c 'Open account menu')" = 0
grep -qiE '^cache-control:.*(private|no-store)' "$EVIDENCE/home-headers.txt"
if grep -qi '^set-cookie' "$EVIDENCE/home-headers.txt"; then exit 1; fi
curl -fsS -b "$jar" -H 'Content-Type: application/json' -H 'X-Skippit-Request: 1' -H "Origin: $WEB" --data '{"grant_type":"refresh_token","scope":"token"}' "$API/authentication/refresh" | jq -e .access_token > /dev/null

step "Open in a browser" "A browser opens the skipper, the yacht, the search and home with every backend answer held back, and the backend then refuses them, and the number of guests changes on the product pages; the content shows with no loading overlay, stays, and no page reports a hydration error."
pw.sh open "$WEB/legal/cookies" > /dev/null
pw.sh run-code "async page => {
  const errors = [];
  page.on('console', message => { if (message.type() === 'error' && /hydrat|did not match|#4(18|2[0-9])/i.test(message.text())) errors.push(message.text().slice(0, 300)); });
  page.on('pageerror', error => errors.push(String(error).slice(0, 300)));
  const held = [];
  let holding = true;
  await page.route('$PAGE_API/api/**', route => holding ? held.push(route) : route.continue());
  try {
    for (const [path, heading] of [['/profiles/$id', '$name'], ['/yachts/$yacht_id', '$yacht'], ['/search?from=$from&to=$(date -d "$from +2 days" +%F)', '$name'], ['/', 'Sail the Greek islands.']]) {
      holding = true;
      const asked = page.waitForRequest('$PAGE_API/api/**');
      await page.goto('$WEB' + path);
      await asked;
      await page.getByRole('heading', { name: heading }).first().waitFor();
      if (path === '/') await page.getByRole('link', { name: /^Skippers at / }).first().waitFor();
      await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').waitFor({ state: 'detached', timeout: 15000 });
      if (path.startsWith('/profiles')) await page.screenshot({ path: '$EVIDENCE/profile-first-view.png' });
      holding = false;
      const refused = page.waitForResponse(response => response.status() === 503);
      for (const route of held.splice(0)) await route.fulfill({ status: 503, headers: { 'access-control-allow-origin': '$WEB', 'access-control-allow-credentials': 'true' } });
      await refused;
      if (/^.(profiles|yachts)/.test(path)) {
        await page.evaluate(() => window.next.router.push({ query: { ...window.next.router.query, guests: 3 } }));
        await page.waitForURL(/guests=3/);
      }
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
      if (!await page.getByRole('heading', { name: heading }).first().isVisible()) throw new Error(path + ' lost its content after its refresh failed');
    }
  } finally {
    await page.unrouteAll({ behavior: 'ignoreErrors' });
  }
  if (errors.length) throw new Error(errors.join(' | '));
}" > /dev/null

step "Open malformed ids" "A browser opens /profiles/abc and /yachts/abc; both show the Not Found image."
pw.sh run-code "async page => {
  for (const path of ['/profiles/abc', '/yachts/abc']) {
    await page.goto('$WEB' + path);
    await page.getByRole('img', { name: 'Not Found' }).waitFor();
  }
}" > /dev/null

step "Read sitemap" "The sitemap lists the public pages, the active skipper and the yacht, not the draft; a skipper and a yacht that become hidden leave it; robots.txt names it."
test "$(curl -sS -o "$EVIDENCE/robots.txt" -w '%{http_code} %{content_type}' "$WEB/robots.txt")" = '200 text/plain; charset=utf-8'
test "$(cat "$EVIDENCE/robots.txt")" = "User-agent: *
Allow: /

Sitemap: $WEB/sitemap.xml"
sitemap() { curl -fsS "$WEB/sitemap.xml" > "$EVIDENCE/$1.xml" && python3 -c 'import sys, xml.etree.ElementTree as x; [print(e.text) for e in x.parse(sys.argv[1]).iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]' "$EVIDENCE/$1.xml" > "$EVIDENCE/$1.txt"; }
sitemap sitemap
for path in / /search /search/yachts /legal/terms /legal/privacy /legal/cookies "/profiles/$id" "/yachts/$yacht_id" /el /el/search /el/search/yachts /el/legal/terms /el/legal/privacy /el/legal/cookies "/el/profiles/$id" "/el/yachts/$yacht_id"; do
  grep -qxF "$WEB$path" "$EVIDENCE/sitemap.txt" || { echo "the sitemap leaves out $path" >&2; exit 1; }
done
test "$(grep -cxF "$WEB/profiles/$draft_id" "$EVIDENCE/sitemap.txt")" = 0
alternates="<xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"$WEB/profiles/$id\"/><xhtml:link rel=\"alternate\" hreflang=\"el\" href=\"$WEB/el/profiles/$id\"/><xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"$WEB/profiles/$id\"/>"
for path in "/profiles/$id" "/el/profiles/$id"; do
  grep -qxF "<url><loc>$WEB$path</loc>$alternates</url>" "$EVIDENCE/sitemap.xml"
done
db.sh "update skp_product set status = 'HIDDEN' where id in ($id, $yacht_id)" > /dev/null
sitemap sitemap-hidden
for path in "/profiles/$id" "/yachts/$yacht_id" "/el/profiles/$id" "/el/yachts/$yacht_id"; do
  test "$(grep -cxF "$WEB$path" "$EVIDENCE/sitemap-hidden.txt")" = 0
done
db.sh "update skp_product set status = 'ACTIVE' where id in ($id, $yacht_id)" > /dev/null

step "Backend down or slow" "Copies of the frontend image whose backend refuses or never answers send home and search with status 200 and product pages with 503, within seconds; the sitemap answers 503, and 404 without a site address. A copy whose backend fails only for reviews sends the profile with 200."
app=$(docker ps -q --filter "label=com.docker.compose.project=$(cat "$VERIFY_RUN_DIR/web-project")" --filter 'label=com.docker.compose.service=app')
test -n "$app" || { echo "this step needs the frontend image: run with VERIFY_APP=build" >&2; exit 1; }
docker run --rm --name "$probe" --env PROFILE="$(api.sh GET "/api/product/crew/$id")" --network none --memory 768m --entrypoint sh "$(docker inspect "$app" --format '{{.Config.Image}}')" -c '
  node -e "require(\"net\").createServer(() => {}).listen(9001)" &
  node -e "require(\"http\").createServer((request, response) => { if (!request.url.startsWith(\"/api/product/crew/\")) response.statusCode = 500; response.end(process.env.PROFILE); }).listen(9002)" &
  HOSTNAME=127.0.0.1 PORT=4001 SKIPPIT_PUBLIC_SITE_URL=https://example.com BACKEND_SKIPPIT_API_URL=http://127.0.0.1:9 node server.js > /dev/null 2>&1 &
  HOSTNAME=127.0.0.1 PORT=4002 SKIPPIT_PUBLIC_SITE_URL=https://example.com BACKEND_SKIPPIT_API_URL=http://127.0.0.1:9001 node server.js > /dev/null 2>&1 &
  HOSTNAME=127.0.0.1 PORT=4003 BACKEND_SKIPPIT_API_URL=http://127.0.0.1:9 node server.js > /dev/null 2>&1 &
  HOSTNAME=127.0.0.1 PORT=4004 BACKEND_SKIPPIT_API_URL=http://127.0.0.1:9002 node server.js > /dev/null 2>&1 &
  node -e "
    (async () => {
      const pages = [\"/\", \"/search\", \"/search/yachts\", \"/legal/terms\", \"/profiles/1\", \"/yachts/1\", \"/sitemap.xml\", \"/robots.txt\"];
      for (const [kind, port, paths] of [[\"down\", 4001, pages], [\"slow\", 4002, pages], [\"no-site\", 4003, [\"/sitemap.xml\", \"/robots.txt\"]], [\"no-reviews\", 4004, [\"/profiles/1\"]]]) {
        for (let tries = 0; tries < 100; tries++) {
          try { await fetch(\"http://127.0.0.1:\" + port + \"/favicon.ico\"); break; } catch { await new Promise(done => setTimeout(done, 200)); }
        }
        for (const path of paths) {
          const began = Date.now();
          const response = await fetch(\"http://127.0.0.1:\" + port + path);
          const body = await response.text();
          console.log(kind, path, response.status, kind === \"no-reviews\" && !body.includes(\">\" + JSON.parse(process.env.PROFILE).name + \"</h1>\") ? \"no-profile\" : body.includes(\"<header\") ? \"page\" : \"-\", Date.now() - began);
        }
      }
    })();
  "
  kill $(jobs -p) 2> /dev/null; exit 0' | tee "$EVIDENCE/backend-outage.txt" > /dev/null
test "$(cut -d' ' -f1-4 "$EVIDENCE/backend-outage.txt")" = "down / 200 page
down /search 200 page
down /search/yachts 200 page
down /legal/terms 200 page
down /profiles/1 503 page
down /yachts/1 503 page
down /sitemap.xml 503 -
down /robots.txt 200 -
slow / 200 page
slow /search 200 page
slow /search/yachts 200 page
slow /legal/terms 200 page
slow /profiles/1 503 page
slow /yachts/1 503 page
slow /sitemap.xml 503 -
slow /robots.txt 200 -
no-site /sitemap.xml 404 -
no-site /robots.txt 200 -
no-reviews /profiles/1 200 page"
awk '$5 > 8000 { print "too slow: " $0; slow = 1 } END { exit slow }' "$EVIDENCE/backend-outage.txt"
