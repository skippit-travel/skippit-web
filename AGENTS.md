# skippit-web

Frontend of Skippit, a marketplace for booking yachts and skippers: public search and profiles,
booking, business listings, chat, user settings and the admin pages.

Related repositories, usually checked out next to this one:

- `../skippit-back`: the Spring Boot backend. It owns every `/api`, `/authentication`, `/oauth`
  and `/chat` route.
- `../skippit-hosting`: the production media storage app (MinIO).

## Stack

Next.js 15 with the pages router and standalone output, React 19 with the React Compiler,
TypeScript, MUI 6 with MUI X DataGrid and date pickers, Tailwind 4 next to SCSS modules, SWR,
Formik, STOMP over SockJS for chat, node-polyglot for translations.

## Commands

Use Node 24 and Yarn 4.3.1 through Corepack. The global `yarn` may be 1.x, so prefix commands
with `corepack yarn`.

```bash
corepack yarn install --immutable
corepack yarn dev          # http://localhost:3000, forwards backend routes to localhost:8080
corepack yarn lint
corepack yarn typecheck
corepack yarn test         # Node test runner, test/*.test.mjs
corepack yarn build        # then `corepack yarn start` serves the production build
```

CI (`.github/workflows/ci.yml`) runs install, lint, typecheck, test and build on every pull request.
None of them needs the backend.

## Verifying a change

Lint, typecheck and build are not enough for UI work. Run the app and drive the page:

1. Start the backend as described in `../skippit-back/README.md` (Compose services, then Spring
   with the `dev` profile on port 8080).
2. Run `corepack yarn dev` here. Leave `SKIPPIT_PUBLIC_API_URL` and `SKIPPIT_PUBLIC_CHAT_URL`
   empty: in development Next forwards `/api`, `/authentication`, `/oauth` and `/chat`, including
   WebSockets, to `http://localhost:8080`.
3. Open `http://localhost:3000`, never `127.0.0.1`: it is a different origin to the backend and
   the browser.
4. Create an account through **Signup**. Confirmation and password emails land in Mailpit at
   `http://localhost:8025`.

## Code layout

| Path | Contents |
| --- | --- |
| `src/pages/` | routes; `_app.tsx` loads public config and sets up SWR |
| `src/components/` | UI grouped by area: `auth`, `bookings`, `business`, `cms` (admin), `general`, `layout`, `legal`, `messaging`, `public`, `settings` |
| `src/actions/` | every backend call: `api.ts` (typed `api` methods, SWR `fetcher`), `paths.ts`, `swr-config.ts`, `backend-client.ts` |
| `src/auth/` | `auth-store.ts` (session state, single-flight token refresh, request interceptors), `withAuth`, roles and permissions |
| `src/hooks/` | every hook, grouped by area |
| `src/i18n/` | `useI18n` and the English strings in `lang/i18n.en.ts` |
| `src/styles/` | `theme.ts` (MUI defaults), `tailwind.css`, `variables.scss`, `breakpoints.scss` |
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
- All user-visible text goes through `const { t } = useI18n()`, with keys in `i18n.en.ts`.
- Style new components with Tailwind 4 (`src/styles/tailwind.css`) and the redesign tokens in its
  theme: colors named by their job, `primary` (actions), `ink` (headings, dark surfaces), `tint`
  (tinted surfaces), `body`, `muted`, `line` and `danger` (errors), each with its `-hover`,
  `-strong` or `-tint` shade where needed (Tailwind's own palette is removed, and components never
  use raw color values, so the palette changes in that one file), `font-display` and `font-sans`,
  `rounded-control`, `rounded-panel`, `shadow-raised`, `max-w-page`, and Tailwind's default
  spacing, type sizes and breakpoints. The design direction and the migration order are in
  `.plans/2026-12-09-tailwind-redesign.md`.
- Existing components keep their SCSS module (`chat-box.module.scss`) until they are migrated.
  Tailwind utilities tie with SCSS module rules, so never style one element with both. The
  breakpoint variables in `breakpoints.scss` are available in every SCSS file.
- Import MUI components and icons directly (`@mui/material/Button`, `@mui/icons-material/Close`).
  Shared MUI defaults live in `src/styles/theme.ts`.
- Formik fields live in `components/general/fields/`, one file each, and read their value and
  translated error with `useFormField`.
- Admin tables use the MUI DataGrid `DataTable` (`components/cms/table/`). Admin collections use
  `CrudTable` with their path: every `/api/admin` collection has the same contract (`GET` list,
  `POST` create, `PUT /{id}` update, `DELETE /{id}`), and rows are saved one at a time.
- Pages render on the server: do not read `window` or `document` during render.
- No comments, except to explain code a reader would mistake for a bug.

## Gotchas

- Tailwind is loaded without Preflight, and its utilities are unlayered on purpose so they beat
  MUI styles. Do not move them into a CSS layer. Without Preflight, buttons and inputs keep the
  browser's font and size, so give them `font-sans` and a text size.
- `backend-client.ts` refuses absolute URLs, so the bearer token never reaches another host. It
  also adds `X-Skippit-Request: 1` to non-GET `/authentication` requests, which the backend
  requires.
- Remote images must match `images.remotePatterns` in `next.config.js`, which is fixed at build
  time. A new media host needs a rebuild.
- The development rewrites to `localhost:8080` exist only in `next dev`. Production builds have
  no `/api` routes.

## Configuration

- Public runtime settings (API, chat and media origins, Facebook app id, Google keys, feature
  flags) come from `SKIPPIT_*` environment variables. `src/utils/public-config.ts` reads them on
  the server in `App.getInitialProps` and embeds them in the page, so one image serves every
  environment. `.env.example` lists them all.
- Everything in the frontend environment reaches the browser. Never put server secrets there.

## Deployment

Production runs on yeet (`yeet/compose.yml`) at `https://skippit.gr`. The **Deploy to yeet**
GitHub Actions workflow deploys it on manual dispatch. Never deploy or roll back unless asked.

## Further reading

- `README.md`: setup, Docker, deployment, service routing
- `../skippit-back/docs/routing-and-auth.md`: origins, cookies, request protection, edge proxy
- `.plans/`: past implementation plans
