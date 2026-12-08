# skippit-web

Next.js 15 (pages router) frontend for Skippit, with React 19, MUI 6 and the React Compiler.
The Spring backend lives in `../skippit-back`; its README explains local services and routing.

## Layout

- `src/pages/` routes; `_app.tsx` loads public config and sets up SWR.
- `src/components/` UI, grouped by area (`auth`, `bookings`, `business`, `cms`, `general`,
  `layout`, `messaging`, `public`, `settings`).
- `src/actions/` all backend calls: `api.ts` (typed `api` methods, SWR `fetcher`), `paths.ts`,
  `swr-config.ts`, `backend-client.ts`.
- `src/auth/` `auth-store.ts` (session state read with `useAuthenticated`/`useIdToken`, the
  single-flight token refresh and the request interceptors) and `withAuth`.
- `src/hooks/` every hook, grouped by area; `src/i18n/` `useI18n` and translations (`lang/i18n.en.ts`).
- No barrel files: import each module from its own path.
- `src/utils/` helpers, shapes (types) and constants. Imports are absolute from `src`
  (`components/...`, `utils/...`).
- `test/` Node test runner tests (`*.test.mjs`).

## Commands

The global `yarn` may be 1.x; use `corepack yarn` (Yarn 4.3.1) and Node 24.

```bash
corepack yarn install --immutable
corepack yarn dev          # http://localhost:3000, proxies /api etc. to localhost:8080
corepack yarn lint
corepack yarn typecheck
corepack yarn test
corepack yarn build        # then `corepack yarn start` to run the production build
```

CI (`.github/workflows/ci.yml`) runs install, lint, typecheck, test and build on every pull request.

## Conventions

- No new `useEffect`/`useLayoutEffect`. ESLint bans them outside an allowlist of existing
  files in `eslint.config.mjs`; compute during render or act in event handlers instead.
- No `useMemo`/`useCallback`: the React Compiler memoizes.
- No `any` (ESLint rejects it); prefer inferred return types.
- File names are kebab-case (`chat-box.tsx`, `use-chat.ts`); components and hooks inside keep
  their PascalCase and camelCase names.
- New components are styled with Tailwind 4 (`src/styles/tailwind.css`, no Preflight). Its theme
  maps the CSS variables in `styles/variables.scss` (`bg-secondary`, `p-small`, `text-heading-3`,
  `rounded-primary`) and the SCSS breakpoints (`tablet:`, `laptop:`, …). Utilities beat MUI
  styles.
- Existing components keep their SCSS module (`chat-box.module.scss`) until they are migrated.
  Tailwind utilities tie with SCSS module rules, so don't style one element with both. The
  breakpoint variables in `styles/breakpoints.scss` are available in every SCSS file.
- Read backend data with SWR (`useSWR(paths.x)` or `useSWR([paths.x, query])`; the global fetcher
  is set in `_app.tsx`) and write with `api.post/put/del`, then `mutate`. `axios` is banned
  outside `src/actions`.
- Formik fields live in `components/general/fields/` (one file each, no barrel) and read their
  value and translated error with `useFormField`.
- Admin tables use the MUI DataGrid `DataTable` (`components/cms/table/`). Admin collections
  use `CrudTable` with their path: every `/api/admin` collection has the same contract (`GET` list,
  `POST` create, `PUT /{id}` update, `DELETE /{id}`), and rows are saved one at a time.
- All user-visible text goes through `const { t } = useI18n()` with keys in `i18n.en.ts`.
- Import MUI components and icons directly (`@mui/material/X`, `@mui/icons-material/X`). Shared
  MUI defaults (Button, Typography headings) live in `src/styles/theme.ts`.
- Pages must render on the server: do not read `window` or `document` during render.

## Configuration

- Public runtime settings (API/chat/media origins, Facebook, Google keys, feature flags) come
  from `SKIPPIT_*` environment variables. `src/utils/public-config.ts` reads them on the server
  in `App.getInitialProps` and embeds them in the page. `.env.example` lists them all.
- Image host allowlist and dev rewrites are in `next.config.js` (build time).
- Never put server secrets in the frontend environment: everything there reaches the browser.
