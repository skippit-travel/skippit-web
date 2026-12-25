# Check which public API origins the production frontend accepts and rejects.
# touches: src/utils/public-config.ts
# covers: /legal/cookies
# expects: an empty origin stays empty (public-config.ts: readServiceOrigin) -> Accept origins
# expects: an undefined origin stays empty (public-config.ts: readServiceOrigin) -> Accept origins
# expects: an HTTPS origin is kept (public-config.ts: readServiceOrigin) -> Accept origins
# expects: a trailing slash is dropped (public-config.ts: readServiceOrigin) -> Accept origins
# expects: an uppercase host is lowercased and the port kept (public-config.ts: readServiceOrigin) -> Accept origins
# expects: plain HTTP is accepted for localhost (public-config.ts: readServiceOrigin) -> Accept origins
# expects: an HTTP origin that is not localhost is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: an origin with a path is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: an origin with a query is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: an origin with an empty query is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: an origin with a fragment is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: an origin with credentials is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: a protocol-relative origin is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: a wss origin is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: a ws origin on localhost is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: a host without a scheme is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: a bare path is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: a scheme without slashes is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: a scheme with three slashes is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: an ftp origin is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins
# expects: an origin ending in two slashes is refused with the variable name (public-config.ts: readServiceOrigin) -> Refuse origins

step "Accept origins" "Start the frontend with each accepted API origin; the page embeds the origin without its trailing slash, lowercased, or empty."
out=$(origin-probe.sh '' --unset 'https://api.skippit.gr' 'https://api.skippit.gr/' 'https://API.skippit.gr:8443' 'http://localhost:8080')
echo "$out" > "$EVIDENCE/origins-accepted.txt"
accepted() { awk -v k="$1 -> ok $2" '$0 == k { found = 1 } END { exit !found }' <<< "$out" || { echo "origin $1 did not give $2: $out" >&2; return 1; }; }
accepted '' ''
accepted --unset ''
accepted 'https://api.skippit.gr' 'https://api.skippit.gr'
accepted 'https://api.skippit.gr/' 'https://api.skippit.gr'
accepted 'https://API.skippit.gr:8443' 'https://api.skippit.gr:8443'
accepted 'http://localhost:8080' 'http://localhost:8080'

step "Refuse origins" "Start the frontend with each malformed API origin; the page answers 500 and the server names SKIPPIT_PUBLIC_API_URL." # slow: starts a throwaway frontend for each malformed origin
bad=('http://api.skippit.gr' 'https://api.skippit.gr/api' 'https://api.skippit.gr?x=1' 'https://api.skippit.gr/?' 'https://api.skippit.gr#x' 'https://u:p@api.skippit.gr'
  '//api.skippit.gr' 'wss://api.skippit.gr' 'ws://localhost:8080' 'api.skippit.gr' '/api' 'https:api.skippit.gr' 'https:///api.skippit.gr' 'ftp://api.skippit.gr' 'https://api.skippit.gr//')
out=$(origin-probe.sh "${bad[@]}")
echo "$out" > "$EVIDENCE/origins-refused.txt"
for value in "${bad[@]}"; do
  awk -v k="$value -> refused 500 " 'index($0, k) == 1 && /SKIPPIT_PUBLIC_API_URL must be/ { found = 1 } END { exit !found }' <<< "$out" || { echo "origin $value was not refused: $out" >&2; exit 1; }
done
