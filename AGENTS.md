# skippit-web

Frontend of Skippit, a marketplace for booking yachts and skippers: public search and profiles,
booking, business listings, chat, user settings and the admin pages.

Related repositories, usually checked out next to this one:

- `../skippit-back`: the Spring Boot backend. It owns every `/api`, `/authentication`, `/oauth`
  and `/chat` route.
- `../skippit-hosting`: the production media storage app (MinIO).

## Stack

Next.js 15 with the pages router and standalone output, React 19 with the React Compiler,
TypeScript, Tailwind 4, Radix primitives, TanStack Table, lucide-react icons, SWR, Formik, STOMP
over SockJS for chat, node-polyglot for translations.

## Commands

Use Node 24 and Yarn 4.3.1 through Corepack. The global `yarn` may be 1.x, so prefix commands
with `corepack yarn`.

```bash
corepack yarn install --immutable
corepack yarn dev          # reads local-stack/.stack.env; without it, port 3000 and backend on localhost:8080
corepack yarn lint
corepack yarn typecheck
corepack yarn test         # Node test runner, test/*.test.mjs
corepack yarn build        # then `corepack yarn start` serves the production build
corepack yarn generate:api # rebuild the backend's types from ../skippit-backend/openapi.json
```

CI (`.github/workflows/ci.yml`) runs install, lint, typecheck, test and build on every pull request
and before every workflow deploy. None of them needs the backend.

## Local stack

`local-stack/stack` runs this repo's isolated local stack: the backend's own local stack (Spring, PostgreSQL, MinIO,
Mailpit and fakes of its outside APIs) and, with `--app`, this frontend in a container.
[`local-stack/README.md`](local-stack/README.md) lists its commands, services and switches.

- Agents check their work through the verify skill (see [Verification](#verification)), which starts and removes its
  own named stack. Never run `local-stack/stack up`, `down` or `destroy` without `--name`: the default name is the
  developer's own stack.
- Tests need no stack: they are unit tests that use no services and never read a stack's settings.

## Verification

Before calling work on skippit-web complete, verify it with
[verify-skippit-web](.agents/skills/verify-skippit-web/SKILL.md), as its "Check a change" section says.
Size the check to what could go wrong: no drive for a change nobody can notice, one
`verify look` for one that only alters how something looks or reads, a recipe up to the step
that matters for one result, and whole recipes for changed behavior.

For a bug, drive the feature that shows it before the fix, and see it fail. Update the
recipes for behavior the change adds, alters or removes. An edited recipe need not be run.
Drive only the changed behavior while working. Finish each drive before editing or reviewing.
Wait for every reviewer before editing or driving. After all reviews, the outer caller runs
`.agents/skills/verify-skippit-web/bin/verify affected` once, which lists recipes near the change
and drives nothing. It then drives only those with a result the change could alter, resolves
failures and runs `verify down`. Run `verify all` only when asked.

Never attach to or change services and data the verification did not create. Report each
driven feature as pass, fail or blocked, include proof for the feature of the change
(embedded `.png` screenshot for a UI, or a short verbatim response, output, or log excerpt
otherwise, with absolute paths checked after `verify down`), and report cleanup failures
separately.

Never write tests (unit, integration, regression or end-to-end) unless the user asks for them.
Running the existing tests is still part of the checks below.

Run the focused checks relevant to the change as well:

- Tests: `corepack yarn test`
- Lint and type checks: `corepack yarn lint` and `corepack yarn typecheck`

`/verify-skippit-web full` drives every feature, repairs the failing ones and records what no recipe
covers. `/maintain-project-verification-skill` brings this skill up to date with its generator.

## Code layout

| Path | Contents |
| --- | --- |
| `src/pages/` | routes; `_app.tsx` loads public config and sets up SWR |
| `src/components/` | UI grouped by area: `auth`, `bookings`, `business`, `cms` (admin), `general`, `layout`, `legal`, `messaging`, `public`, `settings` |
| `src/actions/` | every backend call: `api.ts` (typed `api` methods, SWR `fetcher`), `paths.ts`, `swr-config.ts`, `backend-client.ts` |
| `src/auth/` | `auth-store.ts` (session state, single-flight token refresh, request interceptors), `withAuth`, roles and permissions |
| `src/hooks/` | every hook, grouped by area |
| `src/i18n/` | `useI18n` and the English strings in `lang/i18n.en.ts` |
| `src/styles/` | `tailwind.css`: Preflight, the theme tokens and the base styles |
| `src/utils/` | helpers, shapes (types), transforms, constants, `public-config.ts` |
| `test/` | Node test runner tests (`*.test.mjs`) |

Imports are absolute from `src` (`components/...`, `utils/...`). There are no barrel files: import
each module from its own path.

## Conventions

- No new `useEffect` or `useLayoutEffect`. ESLint bans them outside a short allowlist of existing
  files in `eslint.config.mjs`. Compute values during render or act in the event handler instead.
- No `useMemo` or `useCallback`: the React Compiler memoizes.
- No `any` (ESLint rejects it). Prefer inferred return types.
- File names are kebab-case (`chat-box.tsx`, `use-chat.ts`). Components keep PascalCase names and
  hooks camelCase names inside them.
- Read backend data with SWR: `useSWR(paths.x)` or `useSWR([paths.x, query])`, using the global
  fetcher from `_app.tsx`. Write with `api.post`, `api.put` or `api.del`, then `mutate`. ESLint
  bans `axios` outside `src/actions`.
- Backend types come from `src/utils/shapes/api-types.d.ts`, generated from the backend's
  `openapi.json`. Never edit it or copy a backend type by hand: write `Api.BookingResponse` after
  `import type * as Api from 'utils/shapes/api-types'`. The other files in `src/utils/shapes/` name
  those types for the app, and hold the types of forms and views. When the backend's API changes,
  run `corepack yarn generate:api` against its branch and commit the result.
- Public pages load their data on the server for the first page view: give the page
  `getInitialProps = serverRender(...)` (`src/actions/server-render.ts`) with the same SWR keys its
  hooks read. Those requests are always signed out: never read cookies or session state there.
- All user-visible text goes through `const { t } = useI18n()`, with keys in `i18n.en.ts`.
- Style components with Tailwind 4 (`src/styles/tailwind.css`) and the redesign tokens in its
  theme: colors named by their job, `primary` (actions), `ink` (headings, dark surfaces), `tint`
  (tinted surfaces), `body`, `muted`, `line`, `focus` (focus rings) and `danger` (errors), each
  with its `-hover`, `-strong` or `-tint` shade where needed (Tailwind's own palette is removed,
  and components never use raw color values, so the palette changes in that one file), the
  brand fonts `font-display` (Montserrat) and `font-sans` (Nunito Sans),
  `rounded-control`, `rounded-panel`, `shadow-raised`, `max-w-page`, and Tailwind's default
  spacing, type sizes and breakpoints. The colors and fonts follow the logo and brand guide
  (`.plans/2026-12-09-logo-brand-colors.md`); the layout direction and the migration order are in
  `.plans/2026-12-09-tailwind-redesign.md`.
- No SCSS or CSS modules: ESLint rejects them. Shared class strings live next to their
  components (`button-class.ts`, `menu-class.ts`) and never set a color, so callers can add one.
- Icons come from `lucide-react`. Dialogs, popovers, menus and tabs use Radix
  (`layout/modal/modal.tsx` for dialogs); toasts use notistack through `useNotification`.
- Formik fields live in `components/general/fields/`, one file each, and read their value and
  translated error with `useFormField`.
- Admin tables use `DataTable` on TanStack Table (`components/cms/table/`). Admin collections use
  `CrudTable` with their path: every `/api/admin` collection has the same contract (`GET` list,
  `POST` create, `PUT /{id}` update, `DELETE /{id}`), and rows are saved one at a time.
- Pages render on the server: do not read `window` or `document` during render.

## Comments

- No comments in code, whether inline, at the end of a line, or above a function or class.
  Use clear names instead.
- The only exception is code a careful reader would mistake for a bug. Explain why it is not: a
  workaround (`// lib X drops the last row on a full page, fetch one extra`), a deliberate choice
  (`// no retry: not idempotent`), an ordering that matters, or an exception swallowed on purpose.
- Never comment on what a variable holds, what the next line does, block labels
  (`// Step 2: validate`), history (`// added for X`), or notes to the reviewer.
- Before committing, check every comment you added. If a reader wouldn't mistake the code for a
  bug without it, delete it.

## Gotchas

- Preflight sits in the `base` layer, but the utilities are unlayered on purpose so they beat the
  unlayered stylesheets of the phone input, the lightbox and the payment drop-in. Do not move them
  into a CSS layer. Preflight removes link underlines, list bullets and heading sizes: add
  `underline`, `list-disc` or a text size where you want them.
- `backend-client.ts` refuses absolute URLs, so the bearer token never reaches another host. It
  also adds `X-Skippit-Request: 1` to non-GET `/authentication` requests, which the backend
  requires.
- The content security policy (`src/utils/content-security-policy.ts`) blocks any host it does not list. Add a new outside
  service there. Inline `<script>`s need the request's nonce, so they go in `src/pages/_document.tsx`.
- Remote images must match `images.remotePatterns` in `next.config.js`, which is fixed at build
  time. A new media host needs a rebuild.
- The development rewrites to the stack's backend (or `localhost:8080` without a stack) exist only in `next dev`. Production builds have
  no `/api` routes.

## Configuration

- Public runtime settings (API, chat and media origins, Facebook app id, Google keys, feature
  flags) come from `SKIPPIT_*` environment variables. `src/utils/public-config.ts` reads them on
  the server in `App.getInitialProps` and embeds them in the page, so one image serves every
  environment. `.env.example` lists them all.
- Except `BACKEND_SKIPPIT_API_URL` (the server's own address for the backend), everything in the
  frontend environment reaches the browser. Never put server secrets there.

## Deployment

Production runs on yeet (`yeet/compose.yml`) at `https://skippit.gr`. The **Deploy to yeet**
GitHub Actions workflow deploys it on manual dispatch, after CI passes. Never deploy or roll back
unless asked.

## Further reading

- `README.md`: setup, Docker, deployment, service routing
- `../skippit-back/docs/routing-and-auth.md`: origins, cookies, request protection, edge proxy
- `.plans/`: past implementation plans
