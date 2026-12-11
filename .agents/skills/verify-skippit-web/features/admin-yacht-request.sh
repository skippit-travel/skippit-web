# Read a customer's request for a Nausys yacht as an admin: what the customer wrote and which charter company to call.
# touches: src/components/cms/bookings-table.tsx src/utils/shapes/cms/admin-booking-def.ts src/components/public/book/book-request.tsx src/pages/admin/bookings.tsx
# covers: /admin/bookings, /book/yachts/[id]
# shares: nausys: the days of the Nausys yacht
# expects: the message a customer writes to the charter company goes with the request (book-request.tsx: BookRequest) -> Ask for a yacht
# expects: a request for a yacht from Nausys shows the customer's message and the charter company's name, with its phone and email as links, all in view on a 1280px wide screen (bookings-table.tsx: BookingsTable) -> Read the request
# expects: the search finds a request by its charter company (bookings-table.tsx: BookingsTable) -> Read the request

prefix=verify-adm-yacht-$((EPOCHSECONDS % 100000))
admin=verify-adm-yacht-admin@example.com
customer=$prefix@example.com
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")
message='Hello, we are four friends and would love to visit Paros and Naxos. We land late on Saturday.'

cleanup() {
  db.sh "delete from skp_booking where user_fk = (select id from skp_user where email = '$customer')" > /dev/null || true
}

step "Ask for a yacht" "The customer opens the request page of the yacht from Nausys, writes to the charter company and sends the request."
trips-settings.sh seasons
account.sh create "$admin" admin Verify Admin > /dev/null
account.sh create "$customer" user Verify Sailor > /dev/null
api.sh --as "$admin" POST /api/admin/nausys/sync/commons > /dev/null
api.sh --as "$admin" POST /api/admin/nausys/sync/yachts > /dev/null
yacht=$(db.sh "select min(id) from skp_yacht where name = 'Stub Breeze'")
signin.sh "$customer" "/book/yachts/$yacht?from=2027-06-19&to=2027-06-21&guests=4"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Message the charter company', exact: true }).waitFor();
  await page.getByRole('textbox').fill('$message');
  const answered = page.waitForResponse(r => r.request().method() === 'POST' && r.url().endsWith('/api/bookings'));
  await page.getByRole('main').getByRole('button', { name: 'Request to book', exact: true }).click();
  const response = await answered;
  if (!response.ok()) throw new Error('the request answered ' + response.status());
}" > /dev/null
booking=$(db.sh "select b.id from skp_booking b join skp_user u on u.id = b.user_fk where u.email = '$customer'")

step "Read the request" "The admin searches the bookings for the charter company; the request shows the customer's message and the charter company's name, with its phone and email as links."
VERIFY_SESSION=$VERIFY_FEATURE-admin signin.sh "$admin" /admin/bookings
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  $lib
  await search(page, 'Stub Charter');
  const row = rowById(page, $booking);
  await row.waitFor();
  const table = await page.locator('table').evaluate(el => ({ needs: el.scrollWidth, has: el.parentElement.clientWidth }));
  if (table.needs > table.has) throw new Error('the table is cut off: it needs ' + table.needs + 'px and has ' + table.has);
  return { row: await texts(row), links: await row.getByRole('link').evaluateAll(links => links.map(link => link.getAttribute('href'))) };
}" > "$EVIDENCE/request.json"
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh screenshot --filename="$EVIDENCE/request.png" > /dev/null
jq -e --arg message "“$message”" '(.row[1] | contains($message))
  and (.row[2] | split("\n") | map(select(. != "")))[1:] == ["Stub Charter", "+30 210 000 1001", "bookings-1001@example.test"]
  and .links == ["tel:+30 210 000 1001", "mailto:bookings-1001@example.test"]' "$EVIDENCE/request.json" > /dev/null
