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
  `/api/commons/languages` answer, then runs `bin/seed.sh`.
- A first `VERIFY_APP=build bin/verify up` took 89 s (Docker build cache warm; a cold build of
  both images takes several minutes). A second `up` with nothing changed took 2 s. A second
  `up` after a change runs `stack up` again: Compose rebuilds and recreates the frontend
  container when a file of this repo changed (`.dockerignore` keeps `.agents/`, `.claude/`
  and `local-stack/` out of the build context, so recipe edits never rebuild), and the backend
  container when a file of the backend clone changed. With `VERIFY_APP=dev`, `next dev`
  reloads changed source by itself.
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

## Sign-in and data

- A fresh backend has no users. `bin/account.sh create <email> user|business|admin` registers
  an account through `/authentication/register`, confirms it with the token from its email in
  Mailpit, and for `admin` adds `role.admin` in the database. Every account's password is
  `$PASSWORD`. Checked: `account.sh create verify-x@example.com admin` then
  `api.sh --as verify-x@example.com GET /api/settings/personal` returns the account.
- Baseline rows that `bin/seed.sh` adds on every `up` (read them, never change them):
  admin `verify-fixture-admin@example.com`, country Greece (GR), region Cyclades (CYC),
  location Lavrio (LAV). Checked: `api.sh GET /api/commons/countries` returns
  `[{"id":1,"iso":"GR","code":"GR","name":"Greece"}]`. A fresh backend has no countries,
  regions or locations; the company form and the listing wizard need them.
  The baseline also sets high-season dates (2027-06-01 to 2027-09-30) in the admin settings:
  without them `POST /api/bookings` and `/api/bookings/overview` answer 500 (NPE in
  `BookingService.isHighSeason`).
- Reference data from the backend's migrations: 3 roles, 9 languages, 22 qualifications,
  4 tags, 104 areas in 9 area groups, 10 email templates.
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
- Nausys sync scheduler: off in the run; an admin starts the sync from `/admin`.
- Storage deletion drain, every 10 minutes (compiled in): removes deleted media objects from
  MinIO. No screen shows it; recipes check the deletion where the API shows it.

## Stubs

- Mailpit catches every email. `bin/mail.sh link|text|count <address>` reads it.
- Braintree stub: `GET /api/payments/braintree/client_token` returns `stub-client-token`;
  sale and settlement always succeed. The browser drop-in cannot use that token, so the card
  payment UI never completes; no declines or validation errors.
- Nausys stub: one company, one yacht priced 5 to 25 June 2027, one item of each catalogue
  type. `POST /api/admin/nausys/sync/commons` and `/sync/yachts` (admin) answer at once and fill
  the `nss_*` tables. After both syncs `GET /api/search/yachts` still lists no yacht: the
  Nausys location must first be mapped to a Skippit location in `/admin/locations`.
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
- `skipper.sh create verify-<feature>` prints
  `{"skipperId":..,"ownerEmail":"verify-<feature>-owner@example.com","ownerId":..,"firstName":"verify-<feature>","lastName":"verify-<feature>-Skipper","from":"<today+30>","to":"<today+89>"}`:
  a business owner with a published (ACTIVE) skipper listing, every wizard field filled,
  admin-approved, bookable every day of the window at 150 EUR (`--from --to --amount` change
  it). About 1.5 s fresh, 0.2 s when it exists. `skipper.sh delete verify-<feature>` marks the
  listing DELETED (cleanup).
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
  in `next dev` it calls `/api` on the frontend's origin. Read network results from the page,
  not from a fixed origin.
- A signed-out visit to a page wrapped in `withAuth` redirects to `/auth/login`; wait for the
  signed-in header before the first check.
- Playwright CLI:
  - After a click that navigates, wait for the new URL or state before the next check.
  - After `goto` or `reload`, wait for an element only the client renders before the first
    click. A click before the page is interactive does nothing.
  - A `confirm()` dialog blocks every command until it is handled. This app's confirmations
    are its own modal (`showConfirmationModal`), which needs a click on its button.
  - A role name matches as a substring unless `exact: true`: "Name" also matches
    "First name"; scope to the row (`getByRole('heading', { name: 'Name', exact: true })`).
  - The `run-code` function runs in a bare sandbox. Node and browser globals such as `URL`,
    `require` and `console` are not there, so parse URLs and log inside `page.evaluate`, or
    return the value.
  - State set in one `run-code` call, such as a route or a variable, is gone in the next.
    Keep it on `window` inside the page.
  - `page.clock.pauseAt` left active when a `run-code` call ends makes every later call hang.
    Pause, act and resume inside one call
    (`try { ... } finally { await page.clock.resume() }`), or keep the clock running and move
    it with `page.clock.runFor`.
  - Under a paused fake clock `waitForFunction` hangs, because it polls on animation frames:
    pass `{ polling: 100 }`.
  - `verify lint` refuses `waitForTimeout`. To prove that an action changed nothing, wait for
    two animation frames or one round trip to the server, then check.
  - Text that a list repeats matches twice, and `getByText` then fails: scope the locator to
    its container, or pass `exact: true`.
  - `pw.sh snapshot --filename` needs an absolute path.
  - `pw.sh` closes a session opened by hand that sat idle for 120 s: run `pw.sh open` again
    before the next call.
