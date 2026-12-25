# skippit-web: project facts for verify-skippit-web

The frontend of Skippit (Next.js 15 pages router). Every screen calls the Spring backend of
`skippit-travel/skippit-backend`, which the run starts from its clone next to this repo.

## Drivers

Playwright CLI (`bin/pw.sh`) for every screen, and curl (`bin/api.sh`) for the backend calls a
step checks or sets up. The product is a web UI; its data lives behind the backend's REST API.

## Isolation

Isolation level: full. `local-stack/stack` gives each run its own named, disposable stack.

- `launch.sh` runs `local-stack/stack up --stubs --name <run id>` (plus `--app` with
  `VERIFY_APP=build`). That stack starts the backend's own stack under a derived name, from the
  `skippit-backend` clone next to this repo's main clone (the stack's own lookup finds it).
- A change that needs an unmerged backend branch: push that branch, then set
  `VERIFY_BACKEND_REF=<branch>` on the first `verify up` (and on `verify all`, which can start a
  new run). The backend then runs from a detached worktree of `origin/<branch>` in
  `.cache/backend/<run id>`, which `verify down` removes, and the clone keeps its branch and files.
  Later `up`s of that run keep the same commit: to take newer pushes or another branch, run
  `verify down`, then `verify up` with the variable again.
- The run owns the Compose projects `skippit-web-<run id>` (frontend) and
  `skippit-skippit-web-<run id>` (backend: Spring, PostgreSQL, MinIO, Mailpit, and the stubs of
  Nausys, Braintree, Google, Facebook and X), their volumes and images, the stack files
  `local-stack/.stack-<run id>.*` here and in the backend clone, and with `VERIFY_APP=dev` the
  `next dev` process group, marked with `VERIFY_SKIPPIT_WEB_RUN=<run id>` in its environment.
- Ports are spare ports the stack picks; recipes read them from `env.sh`, never a fixed port.
- `--stubs` turns off Google Maps, Analytics and the Facebook SDK app id (all empty) and uses
  every backend stub. Unreachable success paths: a real Braintree payment (the stub's client
  token does not work in the browser drop-in), Facebook login through the SDK popup, Google
  Maps rendering, Analytics tracking, and real Nausys catalogue data.

## Environment

- `bin/launch.sh`: `stack up` (see Isolation), then with `VERIFY_APP=dev` starts `next dev`
  on the stack's `WEB_PORT` with the stack's values (it forwards `/api`, `/authentication`,
  `/oauth`, `/chat` to the backend). It waits until the home page and the backend's
  `/api/commons/languages` answer, then runs `bin/seed.sh` and checks the account menu on the signed-in admin settings page.
- A first `VERIFY_APP=build bin/verify up` took 89 s (Docker build cache warm; a cold build of
  both images takes several minutes). With no changes, a second `up` reused all 13 containers in 5 s. A second
  `up` after a change runs `stack up` again: Compose rebuilds and recreates the frontend
  container when a file of this repo changed (`.dockerignore` keeps `.agents/`, `.scratch/`, `.claude/`
  and `local-stack/` out of the build context, so recipe edits never rebuild), and the backend
  container when a file of the backend clone changed. With `VERIFY_APP=dev`, a second `up`
  restarts `next dev` unless every changed file is a recipe or under `src/` or `public/` (the
  `reloads` file): `next dev` reloads those by itself.
- `verify all` from no run (images cached) takes about 170 s: about 25 s to bring the run up
  and 145 s to drive the 57 features. At that load the backend used about 1.0 GB of its 1.75 GB
  limit, PostgreSQL 194 MB of its 256 MB and the frontend 118 MB of its 256 MB.
- `bin/cleanup.sh`: closes the run's browser sessions, stops `next dev`, stops both Compose
  projects (`down -t 1`), runs `stack destroy` (containers, volumes, built images, stack files
  of both stacks) and checks that none remains. The backend's log is kept in
  `.cache/logs/<run id>/backend-app.log`.
- `bin/doctor.sh`: the run's record, the frontend container (or `next dev` of this run from
  this checkout), every backend service running, the home page, the backend API and Mailpit
  answering.
- `bin/server-errors.sh` reads the backend `app` container (`ERROR` lines with their stack
  traces) and the frontend container log (or the `next dev` log).
- Memory limits come from the two stacks' compose files: frontend 256 MB, backend Spring
  1792 MB (heap 50%), PostgreSQL 256 MB, MinIO 512 MB, Mailpit and each stub 256 MB. After a
  sign-in and a few API calls Spring used 633 MB, the frontend 96 MB.

## Quick look

From the repository root after `verify up`, open the seeded admin's settings (1 s).
Change the path, locator and screenshot name for another screen. Each browser context
needs its own refresh cookie, so `signin.sh` signs the existing account in directly.

```bash
.agents/skills/verify-skippit-web/bin/verify look <<'EOF'
signin.sh verify-fixture-admin@example.com /admin/settings
pw.sh run-code "async page => { await page.getByRole('spinbutton', { name: 'VAT', exact: true }).waitFor(); }"
pw.sh screenshot --filename="$EVIDENCE/settings.png"
EOF
```

## Sign-in and data

- A fresh backend has no users. `bin/account.sh create <email> user|business|admin` registers
  an account through `/authentication/register`, confirms it with the token from its email in
  Mailpit, and for `admin` adds `role.admin` in the database. Every account's password is
  `$PASSWORD`. Checked: `account.sh create verify-x@example.com admin` then
  `api.sh --as verify-x@example.com GET /api/settings/personal` returns the account.
- Baseline rows that `bin/seed.sh` adds on every `up` (read them, never change them):
  admin `verify-fixture-admin@example.com`. Greece (GR, market open) and its places come from the backend's
  migration: regions such as Attica, Cyclades and the Dodecanese, destinations such as Lavrio
  and Kos, and the departure points Alimos, Gouvia, Kos, Lefkas, Olympic and Rhodes Marina,
  none with coordinates. Checked: `place.sh ref 'Olympic Marina'` prints `place:4751`.
  The baseline also sets high-season dates (2027-06-01 to 2027-09-30) in the admin settings:
  without them `POST /api/bookings` and `/api/bookings/overview` answer 500 (NPE in
  `BookingService.isHighSeason`).
- Reference data from the backend's migrations: 3 roles, 9 languages, 22 qualifications,
  4 tags, 10 email templates.
- Ids are database sequences shared by every feature: never expect a fixed id.
- Duplicates: a second company with the same names is created (a new id); a second account
  with the same email is refused (409 `REGISTRATION_EMAIL_CONFLICT`). `account.sh create`
  keeps an existing account, so a recipe can run twice in one run.
- Tenants: a business sees only its own companies (`GET /api/companies` is empty for
  another business, and `GET /api/companies/<other's id>` answers 404).

## Timers

No feature waits on a timer the run must shorten:

- Password reset token, 1 hour (`ForgotPasswordRest.RESET_TOKEN_LIFETIME`, compiled in):
  drive an expired token by moving its stored expiry into the past with `db.sh`
  (`skp_user.forgot_password_token` and its expiry column), never by waiting.
- Access token, 600 s: the frontend refreshes it when expired. Drive that with the page's
  fake clock (`page.clock`), never by waiting.
- Refresh token, 7 days: drive an expired one by backdating its row with `db.sh`.
- Nausys catalogue import (nightly) and occupancy read (hourly): off in the run; an admin
  starts them from `/admin` (Sync now, Read availability), `bin/yacht.sh` through
  `POST /api/admin/yacht-connections/<id>/imports`.
- Supplier recovery, every 2 minutes (`skippit.booking.supplier-recovery.check-interval`):
  rechecks supplier holds and confirmations that are due. Recipes act on a booking right away or
  press Check with supplier in `/admin/bookings`, never wait for it.
- Storage deletion drain, every 10 minutes (compiled in): removes deleted media objects from
  MinIO. No screen shows it; recipes check the deletion where the API shows it.
- Chat reconnect, 5 s (`reconnectDelay` in `src/hooks/messaging/use-chat.ts`): short enough to
  wait for.

## Stubs

- Mailpit catches every email. `bin/mail.sh link|text|count <address>` reads it.
- Braintree stub: `GET /api/payments/braintree/client_token` returns `stub-client-token`;
  sale and settlement succeed, and a nonce containing `stub-declined-nonce` makes the backend
  answer 402. The browser drop-in cannot use that token, so the card payment UI never completes
  and recipes hand the page a fake Drop-in instance with the nonce they choose.
- Nausys stub: the backend's fake of the Agency API (its `local-stack/stubs/nausys/server.py`):
  Greece and Croatia, three charter companies, Alimos Marina shared by two of them, Kos Marina
  and an ambiguous location "Kos", and seven yachts such as `Stub Breeze` and `Stub Gale`
  priced through 2027. A Nausys import (`/admin` Sync now) resolves the stub's Alimos Marina to
  the seeded one by name, so the Greek yachts become searchable without any mapping; "Kos"
  opens a place review in `/admin/place-reviews`, and Croatia stays closed.
- Google stub: its authorize page redirects straight back with a code; every code logs in the
  same verified user. X stub: request token, authorize and profile always succeed for one
  user. Facebook stub: every token is the same user; the SDK popup is not faked and the app id
  is empty, so the Facebook button fails in the browser.

## Helpers

- `account.sh create verify-<feature>-1@example.com business Ann Lee` prints the user id;
  `account.sh token <email>` prints a bearer token (cached per run); `account.sh id <email>`.
- `signin.sh verify-<feature>-1@example.com /settings` signs the feature's browser session in
  (posts the credentials to `/authentication/token` from the page, as the login form does) and
  opens the path; returns when the header's "Open account menu" button shows. For a second
  account use another session: `VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh ...`, and pass
  the same `VERIFY_SESSION` to every `pw.sh` call of that session.
- `api.sh [--as <email>] GET /api/settings/personal` prints the body; fails on status >= 400
  unless `API_STATUS_OK="404 409"` accepts it. Adds `X-Skippit-Request` and `Origin` to
  `/authentication` writes, as the browser does.
- `mail.sh link <email> /auth/forgot/change` waits up to 30 s for that email and prints the
  link; `mail.sh text <email>` prints the newest email's subject and text.
- `db.sh "select status from skp_user where email = 'x@example.com'"` prints rows as TSV.
- `seed.sh` adds the baseline rows (launch runs it).
- `place.sh ref <English name>` prints the ref of an open place, such as `place:4751` or
  `country:1`, for search and booking links.
- `skipper.sh create verify-<feature>` prints
  `{"skipperId":..,"ownerEmail":"verify-<feature>-owner@example.com","ownerId":..,"firstName":"verify-<feature>","lastName":"verify-<feature>-Skipper","from":"<today+30>","to":"<today+89>"}`:
  a business owner with a published (ACTIVE) skipper listing, every wizard field filled,
  admin-approved, bookable every day of the window at 150 EUR (`--from --to --amount` change
  it). It departs from Olympic Marina and cruises around the Cyclades; `--area <place>` sets
  the departure area by English name, such as `--area Attica` for every Attica marina. About 1.5 s fresh, 0.2 s when it exists. `skipper.sh delete verify-<feature>` marks the
  listing DELETED (cleanup).
- `booking.sh create verify-<feature> [--offset N] [--message text] [--client email]` adds a
  one-night booking request to that prefix's skipper listing (made if missing) with its first
  chat message, and prints the booking and conversation ids, both emails and the dates.
- `chat-history.sh <conversation id> <count> <prefix>` inserts valid older messages.
- `yacht.sh create verify-<feature> [--images N] [--departure <marina>]` prints a bookable
  yacht of the run's own (200 EUR a day, 2027-06-05 to 2027-06-25) based at Olympic Marina or
  the named departure point; `yacht.sh delete` removes it unless a
  booking references it.
- `wizard-draft.sh create verify-<feature>` prints a DRAFT skipper listing filled up to the
  identity card; `delete` marks it DELETED.
- `timezone.sh America/Los_Angeles` puts the feature's open page in that time zone.
- `pick-dates.sh <trigger regex> <from> <to>` picks a range in a product page's date picker.
- `trips-settings.sh seasons` and `trips-settings.sh skip-payment true|false` set the platform
  settings (declare `# shares: platform-settings`).
- `png.sh <name> <rrggbb>` prints the path of a 64x64 PNG for uploads.
- Start with `VERIFY_APP=build` for `public-api-origins`. Its probes run the frontend image.
- `origin-probe.sh <value|--unset>...` starts the run's frontend image once per
  `SKIPPIT_PUBLIC_API_URL` value and prints whether the server accepts it.
- `admin-grid.js` holds helpers for the admin `DataTable`/`CrudTable` pages in `run-code`:
  `lib=$(cat "$VERIFY_SKILL/bin/admin-grid.js")`, then `pw.sh run-code "async page => { $lib ... }"`.
  Rows: `rowOf(page, cellText)`, `rowById(page, id)`, `texts(row)`; records: `addRecord`, `editRecord`, `field`,
  `fillField`, `pick`, `options`, `saveRecord`, `cancelRecord`, `fillTranslations`; `confirmDialog` answers the delete
  confirmation; `search`.
- `pw.sh run-code "async page => { ... }"` drives the feature's browser session; `pw.sh open
  <url>` starts it (`signin.sh` already does).

## Focused checks

- Tests: `corepack yarn test`
- Lint and type checks: `corepack yarn lint` and `corepack yarn typecheck`

## Gotchas

- Public skipper search (`/api/search/crew`, `/search`) lists only ACTIVE listings available
  on every day from `from` up to the day before `to`; without dates it checks today, which is
  outside `skipper.sh`'s window. Search with dates inside the printed window, and keep the
  range to 7 days at most: the search's cost grows steeply with it (50 days over 5 listings
  took 1.7 s and about 260 MB of PostgreSQL memory, a backend defect that killed the run's
  database at its 256 MB limit; 3 days took 0.04 s). A listing's
  public name is "<firstName> <first letter of lastName>.", such as `verify-x v.`.
- Prices in `/availability/dates` and the search `priceFrom`/`priceTo` are in cents; search
  results carry the price in `offer`.
- An owner can have one listing that is not DELETED; a second `POST
  /api/business/listings/skippers` answers 400. Use one owner per feature (`skipper.sh` does).
- Saving the wizard (`PUT /api/business/listings/skippers/<id>`) drops every qualification
  whose id the body does not list, and ignores photos: photos come only from uploads to
  `/api/media` (`uploadType=USER`, or `GALLERY` with `owner=<skipperId>`). Uploads need a
  `meta` field (`{}`) and a real image.
- The backend replaces the refresh token on every `/authentication/refresh` (each page load
  calls it), so a saved browser storage state signs in only once. Use `signin.sh` per session.
- `/authentication` writes without `X-Skippit-Request: 1` and a localhost `Origin` answer 403
  with an empty body: use `api.sh`, never plain curl.
- In the production build the browser calls the backend directly at `API` (another origin);
  in `next dev` it calls `/api` on the frontend's origin, and the content security policy blocks
  any other. A recipe that fetches from the page or checks its requests uses `PAGE_API`, which is
  the right origin in both; `API` is for curl.
- A signed-out visit to a page wrapped in `withAuth` redirects to `/auth/login`; wait for the
  signed-in header before the first check.
- Account emails are at most 50 characters: registration accepts a longer one, but
  `POST /authentication/token` then answers 400 "size must be between 1 and 50". `skipper.sh`
  and `booking.sh` derive `<prefix>-owner@`, `-company@` and `-client@example.com`, so keep a
  prefix under 31 characters: a short feature slug plus `${EPOCHSECONDS: -5}`.
- Accounts cannot be deleted. Creating a skipper listing (any "Become a skipper" button) gives
  the account `role.business` for good, even after the listing is DELETED, and a profile photo
  belongs to the account. A feature that needs a traveller, an empty company list or no photo
  makes a fresh account per drive (epoch suffix).
- Two registrations that overlap swap the new accounts' `skp_user` and `skp_user_details` ids,
  and the backend's media calls compare one with the other (a product defect): such an account
  cannot save a profile photo through the wizard (`STEP_2` answers 406 "userPhoto") or delete
  one. `account.sh create` registers one account at a time, so its accounts keep equal ids; an
  account a recipe registers through the UI can still drift.
- Global rows that features change carry a `# shares:` group: `platform-settings` (admin
  settings: high season, commission, `skipPayment`), `nausys` (the sync and the stub yacht's
  dates; `yacht.sh` yachts are source MMK so the sync leaves them alone), `email-templates`,
  `social-stub` (the Google, Facebook and X stubs each return one fixed profile).
- `skp_newsletter.email` is unique (409 once it is confirmed): use your own `verify-<feature>-N@example.com` and
  remove it with `DELETE /api/newsletter?token=` (token from `db.sh`).
- Conversations exist only with a booking (`booking.sh create`); a conversation without one,
  or a message posted through `POST /api/conversations/<id>/messages` (stored without a
  sender), crashes `/messages/<id>`. Seed history with `chat-history.sh`, send live messages
  from a second browser session.
- Admin deletes are soft: the row stays listed with status DELETED, and deleting an unknown id
  answers 200 (fail it with `page.route`). Empty-body POSTs to tags, area groups, languages
  and qualifications create blank rows.
- `.cache/run-id` names the main copy. A feature marked `# alone` runs on lane 1
  (`VERIFY_RUN_ID=<run id>-l1`), so its rows live in that copy's database.
- Every page shows a loading overlay (`div.fixed.inset-0:has(> svg.animate-spin)`) that swallows clicks until
  the first data arrives: wait for it to detach after `goto`. Forms and the sign-up modal
  ignore clicks until hydrated. On the login page, leaving the empty email field moves the
  social buttons when its error appears. Use `bin/social-button.js` to move focus first,
  then click once and wait for the provider request.
- In a signed-in session, wait for the "Open account menu" button after every `goto` before
  the next one: leaving early aborts the refresh after the backend rotated the token, and the
  session is signed out. Wizard pages (`/listing/crew/<id>/...`) have no account menu: sign in
  at `/settings`, then `page.goto` the wizard.
- `pw.sh open <url>` after `signin.sh` starts a fresh signed-out browser: move with
  `page.goto` inside `run-code`. A recipe that never signs in starts with
  `pw.sh open "$WEB/legal/cookies"`.
- A Formik field's accessible name gains its error text once invalid: locate inputs by
  `input[name="<field>"]`.
- The phone field (react-phone-input-2) ignores `page.fill` or doubles the dial code: click
  it, press End (and Backspace to clear), then `pressSequentially` with a 40 ms delay.
- Date pickers: day buttons are named like "Sunday, January 10th, 2027" (`exact: true`);
  build them with `LC_ALL=C date`. Format money in `jq` or under `LC_ALL=C`:
  `printf %.2f` follows the decimal-comma locale.
- File uploads: use `setInputFiles(path)` on the file input (`png.sh` makes fixtures);
  `waitForEvent('filechooser')` leaves a pending chooser that breaks every later call.
- The Drop-in never gets an instance from the stub's client token: see
  `features/trips-pay-bank.sh` for the fake instance.
- The Facebook button appears only after `window.FB` loads: fulfil
  `**/connect.facebook.net/**` with a fake SDK before `goto` (see
  `features/auth-social-signin.sh`).
- Admin tables (`DataTable`, `CrudTable`): plain `table` rows with `cell`s and no row id, so find a row by a cell's
  text or by its first cell (`rowOf`, `rowById`). Add and Edit open a Radix dialog ("Add record", "Edit record") whose
  fields are `[name="<field>"]` (nested ones like `country.id`, `nameTranslations.textEN`) and native selects: use
  `selectOption({ label })`, never a click on an option. Save sends the request at once (no save confirmation, no
  "changed" check); only Delete asks for confirmation. A refused save shows "The row could not be saved." and keeps the
  dialog open. Fill the 13 name fields one after the other: parallel fills mix the values. 15 rows per page; the
  sorted header is a button named by its text, and the Actions header is named "Actions".
- Photo lightboxes (react-image-lightbox): buttons have no accessible name
  (`.ril-close`, `.ril-next-button`, `.ril-prev-button`), and a click within 300 ms of
  opening or moving is ignored: retry until `.ril-image-current` changes.
- `page.clock`: tokens carry real backend time, so a large jump leaves every new token
  expired; SWR dedupes a key for 2 s, so `fastForward('00:10')` before expecting a request.
- Phone width hides the search filter form (`display: none`): wait for the options as
  attached, and restore the viewport in `finally`.
- Playwright CLI:
  - After a click that navigates, wait for the new URL or state before the next check.
  - After `goto` or `reload`, wait for an element only the client renders before the first
    click. A click before the page is interactive does nothing.
  - A `confirm()` dialog blocks every command until it is handled. This app's confirmations
    are its own modal (`showConfirmationModal`), which needs a click on its button.
  - A role name matches as a substring unless `exact: true`: "Name" also matches
    "First name"; scope to the row (`getByRole('heading', { name: 'Name', exact: true })`).
  - The `run-code` function runs in a bare sandbox. Node and browser globals such as `URL`,
    `require`, `console`, `Buffer` and `setTimeout` are not there, so parse URLs and log inside `page.evaluate`, or
    return the value.
  - A variable set in one `run-code` call is gone in the next.
    Keep it on `window` inside the page. A `page.route` does outlive the call: unroute in
    `finally`, and give a fulfilled cross-origin answer `access-control-allow-origin` and
    `access-control-allow-credentials`.
  - `page.clock.pauseAt` left active when a `run-code` call ends makes every later call hang.
    Pause, act and resume inside one call
    (`try { ... } finally { await page.clock.resume() }`), or keep the clock running and move
    it with `page.clock.runFor`.
  - Under a paused fake clock `waitForFunction` hangs, because it polls on animation frames:
    pass `{ polling: 100 }`.
  - `verify lint` refuses `waitForTimeout`. For a refused save, wait for the rejection and
    the form error, then read the record back with `api.sh` to check it stayed unchanged.
  - Text that a list repeats matches twice, and `getByText` then fails: scope the locator to
    its container, or pass `exact: true`.
  - `pw.sh snapshot --filename` needs an absolute path.
  - `pw.sh` closes a session opened by hand that sat idle for 120 s: run `pw.sh open` again
    before the next call.
