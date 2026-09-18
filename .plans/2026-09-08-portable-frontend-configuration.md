# Portable frontend runtime configuration

Status: implemented, verification in progress. Branch: `feature/portable-frontend-configuration`.

[Umbrella plan](../../skippit-back/.plans/2026-09-08-deployment-portability.md)

## Work

The frontend currently builds destination settings into its image. Build one image whose deployment-dependent public settings are supplied at startup.

1. Agree public API/auth/chat/media addresses and other deployment settings with the [backend configuration plan](../../skippit-back/.plans/2026-09-08-portable-runtime-configuration.md).
2. Implement a minimal public runtime configuration mechanism and load it before initializing consumers. Never include server secrets. Define cache behavior so an environment change does not leave stale browser configuration.
3. Remove destination-specific Docker build arguments and adjust this repository's workflow to build a reusable image. Preserve framework-managed hosting as an option; do not require a VM or a particular proxy.
4. Provide sanitized configuration examples. Same-origin relative addresses and separately hosted addresses must both be representable.

## Acceptance

Run the same image with two configurations and exercise browser loading/reloading and affected settings without rebuilding. Confirm public output excludes secrets and compare screenshots for affected UI. Verify the backend/frontend contract together. Image builds, new test services, publication, and deployments require their applicable authorization.

## Rollback

Retain matching previous image/configuration. No database migration. This plan owns configuration plumbing; API/auth/chat behavior belongs to the service integration plan.

## Decisions taken (2026-09-18)

- Mechanism: `pages/_app.tsx` defines `getInitialProps`, reads the environment on the server for every request and passes a `publicConfig` prop; the App component stores it (`src/utils/public-config.ts`) before any hook or consumer runs. Server-side rendering reads the environment directly. Side effect: pages are no longer pre-rendered at build time; every page is server-rendered.
- Cache behaviour: server-rendered pages are sent with Next.js's `no-store` cache headers, so a full page load always carries the current environment. A configuration change needs a container restart; open tabs pick it up on the next full reload (client-side navigation keeps the loaded values).
- `NEXT_PUBLIC_*` build-time variables, `src/utils/env-vars.js`, the tracked `.env`, `.env.production.sample`, `.env.staging.sample`, the `DOT_ENV` build argument and the `start:stag`/`start:prod` scripts are removed. The unused OAuth2 client id/secret constants (env and `Globals.js`) are removed as well.
- Google Analytics is enabled when `SKIPPIT_GOOGLE_ANALYTICS_ID` is set; the separate active flag is gone.
- Workflow builds one image `web:<version>`; deploy steps pass `--env-file /web-pub/<env>/web.env` created by the operator on the server.

## Public configuration contract

Documented in `.env.example`. All values reach the browser; none is a secret.

| Variable | Default | Consumer |
| --- | --- | --- |
| `SKIPPIT_PUBLIC_API_URL` | empty (same origin) | services plan (API/auth) |
| `SKIPPIT_PUBLIC_CHAT_URL` | empty (same origin) | services plan (chat) |
| `SKIPPIT_PUBLIC_MEDIA_URL` | empty (same origin) | media plan |
| `SKIPPIT_FACEBOOK_APP_ID` (same as backend) | empty | Facebook SDK |
| `SKIPPIT_FACEBOOK_API_VERSION` | `v10.0` | Facebook SDK |
| `SKIPPIT_FACEBOOK_SDK_LANGUAGE` | `en_US` | Facebook SDK |
| `SKIPPIT_GOOGLE_ANALYTICS_ID` | empty (disabled) | GoogleAnalytics component |
| `SKIPPIT_GOOGLE_MAPS_API_KEY` | empty | Google Maps loader |
| `SKIPPIT_HOME_LANDING_PAGE_MODE` | `false` | home page |

The three address values are loaded and exposed through `getPublicConfig()` now; wiring the API, chat and media consumers to them belongs to the services and media plans. `next.config.js` `images.remotePatterns` still lists fixed hostnames; the media plan owns that.

## Operator actions before merge

- Create `/web-pub/staging/web.env` and `/web-pub/production/web.env` on the VM from `.env.example` with the values of the removed sample files (available in git history at commit `73c8e51`).
- Developers: rename the variables in the local `.env.local` to the new names (see `.env.example`); `NEXT_PUBLIC_*` names are no longer read.

## Verification (2026-09-18)

- `tsc --noEmit` and `eslint` pass on the changed files.
- `next build` succeeds when linting is skipped; the lint failures come from untracked logo files that are not part of this change.
- Pending: run the standalone build twice with different environments, check the embedded configuration and screenshots, and confirm no secret reaches the public output (needs approval to start local verification servers and build the image).

