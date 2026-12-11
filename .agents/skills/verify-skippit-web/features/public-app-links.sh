# Open email and web links in the mobile app: the files that prove to iOS and Android that the site owns the app.
# touches: src/pages/.well-known/apple-app-site-association.tsx src/pages/.well-known/assetlinks.json.tsx src/utils/server-config.ts yeet/compose.yml
# covers: /.well-known/apple-app-site-association, /.well-known/assetlinks.json
# expects: with its setting empty, each file answers 404 (apple-app-site-association.tsx: getServerSideProps; assetlinks.json.tsx: getServerSideProps) -> Read without settings, Read with one setting
# expects: iOS reads the app's id and the paths it opens, in English and Greek, as JSON without a redirect (apple-app-site-association.tsx: getServerSideProps) -> Read with both settings
# expects: Android reads the app's package and every signing certificate, as JSON without a redirect (assetlinks.json.tsx: getServerSideProps) -> Read with both settings
# expects: several fingerprints are separated by commas, and spaces around a value do not matter (server-config.ts: getAppleTeamId, getAndroidFingerprints) -> Read with both settings

apple=/.well-known/apple-app-site-association
android=/.well-known/assetlinks.json
first=14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5
second=A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5:14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16
probe=verify-public-app-links-$$

cleanup() { docker rm -fv "$probe" > /dev/null 2>&1 || true; }

read_file() { curl -sS --max-time 30 -o "$EVIDENCE/$1.body" -D "$EVIDENCE/$1.headers" -w '%{http_code}' "$2"; }
start_site() {
  cleanup
  docker run -d --name "$probe" --label "VERIFY_SKIPPIT_WEB_RUN=$VERIFY_RUN_ID" --memory 256m -p 127.0.0.1::3000 -e HOSTNAME=0.0.0.0 \
    -e SKIPPIT_APPLE_TEAM_ID="$1" -e SKIPPIT_ANDROID_CERT_SHA256="$2" "$image" > /dev/null
  site=http://$(docker port "$probe" 3000)
  wait_for 30 curl -fsS -o /dev/null "$site/robots.txt"
}

step "Read without settings" "The site without the two settings answers 404 for both files."
test "$(read_file unset-apple "$WEB$apple")" = 404
test "$(read_file unset-android "$WEB$android")" = 404

step "Read with both settings" "A copy of the site with both settings, spaces around them, answers 200 with the JSON iOS and Android read."
app=$(docker ps -q --filter "label=com.docker.compose.project=$(cat "$VERIFY_RUN_DIR/web-project")" --filter 'label=com.docker.compose.service=app')
test -n "$app" || { echo "this step needs the frontend image: run with VERIFY_APP=build" >&2; exit 1; }
image=$(docker inspect "$app" --format '{{.Config.Image}}')
start_site ' ABCDE12345 ' " $first, $second ,"
for file in apple android; do
  status=$(read_file "$file" "$site${!file}")
  test "$status" = 200 || { echo "${!file} answered $status" >&2; exit 1; }
  tr -d '\r' < "$EVIDENCE/$file.headers" | grep -qix 'content-type: application/json'
done
jq -e '. == {
  applinks: {
    details: [{
      appIDs: ["ABCDE12345.gr.skippit.app"],
      components: ([
        "/auth/verify/*", "/auth/forgot/change", "/trips", "/trips/*", "/messages", "/messages/*",
        "/business/bookings/*", "/business/messages", "/business/messages/*", "/profiles/*", "/yachts/*"
      ] | map(., "/el" + .) | map({ "/": . }))
    }]
  }
}' "$EVIDENCE/apple.body" > /dev/null
jq -e --arg first "$first" --arg second "$second" '. == [{
  relation: ["delegate_permission/common.handle_all_urls"],
  target: { namespace: "android_app", package_name: "gr.skippit.app", sha256_cert_fingerprints: [$first, $second] }
}]' "$EVIDENCE/android.body" > /dev/null

step "Read with one setting" "With only one setting, the site serves that file and answers 404 for the other."
start_site ABCDE12345 ''
test "$(read_file only-apple "$site$apple")" = 200
test "$(read_file missing-android "$site$android")" = 404
start_site '' "$first"
test "$(read_file missing-apple "$site$apple")" = 404
test "$(read_file only-android "$site$android")" = 200
jq -e --arg first "$first" '.[0].target.sha256_cert_fingerprints == [$first]' "$EVIDENCE/only-android.body" > /dev/null
