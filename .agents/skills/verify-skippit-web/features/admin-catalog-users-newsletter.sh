# Read the admin lists of registered users and newsletter subscribers.
# touches: src/components/cms/newsletter-table.tsx src/components/cms/users-table.tsx src/pages/admin/newsletter.tsx src/pages/admin/users.tsx
# covers: /admin/users, /admin/newsletter
# expects: the users page lists each registered user with ID, first name, last name, email and the descriptions of their roles (users-table.tsx: UsersTable) -> Open users
# expects: the users page is read-only, with no Add record button and no Actions column (users.tsx: UsersPage) -> Open users
# expects: a signed-in account that is not an admin is sent to the home page instead of the users page (users.tsx: UsersPage) -> Refuse non-admin
# expects: the newsletter page lists each subscriber with email, newsletter type, the time they subscribed and, once they confirm, the time they confirmed (newsletter-table.tsx: NewsletterTable) -> Open newsletter
# expects: the newsletter page is read-only, with no Add record button and no Actions column (newsletter.tsx: AdminNewsletterPage) -> Open newsletter
# expects: each subscriber's crew types are listed sorted in the Crew types column (newsletter-table.tsx: NewsletterTable) -> Newsletter crew types
# expects: a signed-in account that is not an admin is sent to the home page instead of the newsletter page (newsletter.tsx: AdminNewsletterPage) -> Refuse non-admin

admin=verify-admin-catalog-users-newsletter@example.com
traveller=verify-admin-catalog-users-nl-user@example.com
business=verify-admin-catalog-users-nl-biz@example.com
p=verify-admin-catalog-users-newsletter-
lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")
admin_api() { api.sh --as "$admin" "$@"; }

cleanup() { db.sh "delete from skp_newsletter where email like '$p%'" > /dev/null; }

step "Open users" "Sign in as an admin and open /admin/users; searching for two new accounts lists each with its ID, names, email and roles, and the page has no Add record button or Actions column."
account.sh create "$admin" admin Verify Admin > /dev/null
traveller_id=$(account.sh create "$traveller" user Verify Traveller)
business_id=$(account.sh create "$business" business Verify Business)
signin.sh "$admin" /admin/users
traveller_roles=$(admin_api GET /api/users | jq -er --arg e "$traveller" 'map(select(.email == $e)) | .[0].roles | map(.description) | sort | join(", ")')
business_roles=$(admin_api GET /api/users | jq -er --arg e "$business" 'map(select(.email == $e)) | .[0].roles | map(.description) | sort | join(", ")')
pw.sh run-code "async page => { $lib
  await page.getByRole('columnheader', { name: 'First name', exact: true }).waitFor();
  for (const header of ['ID', 'Last name', 'Email', 'Roles']) await page.getByRole('columnheader', { name: header, exact: true }).waitFor();
  const check = async (id, first, last, email, roles) => {
    await search(page, email);
    const row = rowById(page, id);
    await row.getByRole('cell', { name: email, exact: true }).waitFor();
    const cells = await texts(row);
    const shown = [cells[0], cells[1], cells[2], cells[3], cells[4].split(', ').sort().join(', ')];
    if (shown.join('|') !== [id, first, last, email, roles].join('|')) throw new Error('the row shows ' + shown.join('|'));
  };
  await check('$traveller_id', 'Verify', 'Traveller', '$traveller', '$traveller_roles');
  await check('$business_id', 'Verify', 'Business', '$business', '$business_roles');
  if (await page.getByRole('button', { name: 'Add record' }).count()) throw new Error('the users table offers Add record');
  if (await page.getByRole('columnheader', { name: 'Actions' }).count()) throw new Error('the users table has an Actions column');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/users.png" > /dev/null
test -n "$business_roles" -a "$business_roles" != "$traveller_roles"

step "Open newsletter" "Two people subscribe through the backend and the first confirms; open /admin/newsletter and search for them; each row shows the email, the newsletter type and the time they subscribed, only the first shows a time confirmed, and the page has no Add record button or Actions column."
cleanup
api.sh POST /api/newsletter "$(jq -nc --arg e "${p}1@example.com" '{email: $e, crewTypes: ["SKIPPER", "CLIENT"]}')" > /dev/null
api.sh POST /api/newsletter "$(jq -nc --arg e "${p}2@example.com" '{email: $e, crewTypes: ["COOK"]}')" > /dev/null
api.sh PUT "/api/newsletter?token=$(db.sh "select unsubscribe_token from skp_newsletter where email = '${p}1@example.com'")" > /dev/null
subscribers=$(admin_api GET /api/admin/newsletter | tee "$EVIDENCE/newsletter.json" | jq -c --arg p "$p" 'map(select(.email | startswith($p))) | sort_by(.email)')
test "$(jq length <<< "$subscribers")" = 2
inserted_1=$(LC_ALL=C date -d "$(jq -r '.[0].insertedAt' <<< "$subscribers")" '+%d %b %Y, %H:%M')
confirmed_1=$(LC_ALL=C date -d "$(jq -r '.[0].confirmedAt' <<< "$subscribers")" '+%d %b %Y, %H:%M')
inserted_2=$(LC_ALL=C date -d "$(jq -r '.[1].insertedAt' <<< "$subscribers")" '+%d %b %Y, %H:%M')
id_1=$(jq -r '.[0].id' <<< "$subscribers")
id_2=$(jq -r '.[1].id' <<< "$subscribers")
pw.sh run-code "async page => { $lib
  await page.goto('$WEB/admin/newsletter');
  await page.getByRole('columnheader', { name: 'Newsletter type', exact: true }).waitFor();
  for (const header of ['ID', 'Email', 'Crew types', 'Signed up', 'Confirmed']) await page.getByRole('columnheader', { name: header, exact: true }).waitFor();
  await search(page, '$p');
  const check = async (id, email, inserted, confirmed) => {
    const row = rowById(page, id);
    await row.getByRole('cell', { name: email, exact: true }).waitFor();
    const cells = await texts(row);
    const shown = [cells[0], cells[1], cells[3], cells[4], cells[5]];
    if (shown.join('|') !== [id, email, 'LAUNCH', inserted, confirmed].join('|')) throw new Error('the row shows ' + shown.join('|'));
  };
  await check('$id_1', '${p}1@example.com', '$inserted_1', '$confirmed_1');
  await check('$id_2', '${p}2@example.com', '$inserted_2', '');
  if (await page.getByRole('button', { name: 'Add record' }).count()) throw new Error('the newsletter table offers Add record');
  if (await page.getByRole('columnheader', { name: 'Actions' }).count()) throw new Error('the newsletter table has an Actions column');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/newsletter.png" > /dev/null

step "Refuse non-admin" "A traveller signs in and opens /admin/users and then /admin/newsletter; each time the browser ends on the home page."
VERIFY_SESSION=$VERIFY_FEATURE-traveller signin.sh "$traveller" /admin/users
VERIFY_SESSION=$VERIFY_FEATURE-traveller pw.sh run-code "async page => {
  const home = '$WEB/';
  await page.waitForURL(home);
  await page.getByRole('heading', { name: 'Find a skipper for your week at sea' }).waitFor();
  await page.goto('$WEB/admin/newsletter');
  await page.waitForURL(home);
  await page.getByRole('heading', { name: 'Find a skipper for your week at sea' }).waitFor();
  if (await page.getByRole('columnheader', { name: 'Email' }).count()) throw new Error('the traveller sees the newsletter table');
}" > /dev/null

step "Newsletter crew types" "Open /admin/newsletter as the admin; the Crew types cell of a subscriber with SKIPPER and CLIENT reads CLIENT, SKIPPER and the other one COOK."
pw.sh run-code "async page => { $lib
  await page.reload();
  await search(page, '$p');
  await rowById(page, '$id_1').getByRole('cell', { name: '${p}1@example.com', exact: true }).waitFor();
  const first = (await texts(rowById(page, '$id_1')))[2];
  const second = (await texts(rowById(page, '$id_2')))[2];
  if (first !== 'CLIENT, SKIPPER' || second !== 'COOK') throw new Error('Crew types show ' + JSON.stringify([first, second]));
}" > /dev/null
