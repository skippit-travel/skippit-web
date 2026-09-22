# Phase 3a: Frontend development on HTTP localhost

Status: implemented; local verification completed 2026-09-22 with the limits below.
Implementation branch: `refactor/http-local-frontend`, from the updated
`refactor/deployment-portability` parent after phase 3 merges.

[Overview](../../skippit-back/.plans/2026-09-08-deployment-portability.md) ·
[Backend/local infrastructure contract](../../skippit-back/.plans/2026-09-22-http-local-development.md)

## Objective

Run the frontend at `http://localhost:3000` with backend requests forwarded to
Spring at `http://localhost:8080`. Local development must not require Nginx,
custom hostnames, HTTPS certificates, or NODE_EXTRA_CA_CERTS. MinIO serves images
and documents directly at `http://localhost:9000/skippit-media`.

## Work

1. Provide one documented local development command with proxying for `/api`,
   `/authentication`, `/oauth`, and `/chat`. Preserve paths, queries, multipart
   uploads, redirects, cookies, WebSocket upgrades, and SockJS fallback requests.
   Keep Next's own hot-reload connection working. Inspect the existing local
   proxy in `server.js`; reuse the smallest supported solution. Prefer built-in
   development routing if it handles the full transport contract; otherwise
   consolidate the existing development proxy rather than adding another server
   or dependency. Verify upgrades explicitly; HTTP forwarding alone is insufficient.
2. Keep browser API/auth/chat URLs on the localhost:3000 origin. Coordinate local
   callbacks and cookies with the backend plan. Restrict proxy activation to local
   development; preserve standalone production output and configurable production
   service addresses. Phase 4 remains responsible for broader deployment routing.
3. Add the explicit image remote pattern for protocol `http`, hostname `localhost`,
   port `9000`, and pathname `/skippit-media/**`. Retain Next resizing and existing
   required production/Nausys hosts. Consume backend image/document URLs unchanged;
   do not reconstruct storage paths or proxy media through Spring. Do not enable
   arbitrary remote image hosts or disable TLS verification.
4. Update the local environment example and README with exact setup, startup,
   and shutdown steps, including the backend Compose prerequisite. Ordinary local
   startup must not require extra CA variables. Explain how existing local files
   drop their certificate setting and use the new service addresses while keeping
   unrelated values and secrets. Leave personal certificates and trust stores alone.

## Acceptance

- Follow the documented setup from a fresh configuration and verify the browser
  runs at localhost:3000 without Nginx, certificates, or hosts-file changes.
- Exercise registration/login, token refresh after expiry, logout, verification/
  reset links, and available social login/linking. Inspect redirect locations and
  cookie behavior. Report provider restrictions or missing credentials explicitly.
- Test two-user chat over WebSocket and supported SockJS HTTP fallback; reconnect
  after Spring restarts. Confirm Next hot reload still works.
- Upload a photo, logo, gallery image, qualification, identity card, and CV through
  the actual UI where available. Verify all image variants through `/_next/image`,
  direct document downloads, replacement/deletion, and persistence. Compare a
  screenshot with phase 3; preserve product appearance.
- Run focused type/lint and routing checks. Demonstrate that the local proxy is
  excluded from production routing and production output remains standalone.
  The local image hostname is deliberately part of the explicit build allowlist.
- Stop task-started services and record results alongside the backend plan. No
  production build/provider compatibility claim follows from a local browser test.

## Rollback

Restore the previous phase-3 frontend/local configuration with matching backend
settings. Keep existing PostgreSQL/MinIO data. Production hosting is unchanged.

## Implementation record (2026-09-22)

Based on frontend parent `35090bb`; paired backend branch
`refactor/http-local-development` is based on `d85913c`.

Next's installed router forwards external rewrites for both HTTP and WebSocket
upgrade requests. Development rewrites now cover the four backend route prefixes;
production configuration has no local rewrites and retains standalone output.
The obsolete custom proxy server and its commands are removed. Local media has
an explicit HTTP localhost:9000 bucket allowlist entry. README and environment
example describe the localhost setup and migration of private configuration.

Configuration assertions passed for development routes, production build/server
isolation, and standalone output. `timeout 120 yarn exec tsc --noEmit` and
`timeout 120 yarn exec eslint next.config.js` passed, as did `git diff --check`. The user authorized temporary isolated verification services on 2026-09-22;
results follow below. No production build or provider
compatibility is claimed. Existing untracked logo files were not changed.

## Live verification (2026-09-22)

Used `yarn dev` at localhost:3000 without NODE_EXTRA_CA_CERTS, with Spring at
localhost:8080 and project-isolated PostgreSQL/MinIO. See the backend plan for
service configuration, reset-email correction, and persistence details.

Passed through the actual development rewrites:

- Registration, login, expired-token refresh, logout, cookie attributes and
  clearing, untrusted-Origin rejection, and localhost Google callback generation.
- Multipart uploads for all six categories, direct documents/images, all image
  variants through Next resizing, and replacement cleanup.
- Two-user messages and replies over WebSocket and forced SockJS xhr-polling;
  reconnect and message delivery after Spring restart.
- Browser login and profile-photo upload/deletion through actual UI controls;
  captured-email verification and password reset through browser pages.
- Browser connection to `ws://localhost:3000/_next/webpack-hmr` alongside backend
  proxying. A source-edit hot-reload cycle was not exercised.
- Database/file row counts and image/document downloads after forced container
  recreation with the same isolated volumes.

Ran scratch harnesses `phase3a-auth.cjs`, `phase3a-media.cjs`, `phase3a-chat.cjs`,
`phase3a-reconnect.cjs`, `phase3a-browser.cjs`, `phase3a-links.cjs`, and
`phase3a-reset-delete.cjs` with explicit 60–180 second timeouts. Auth assertions
completed, but its process remained alive until timeout. Other harnesses exited 0.
The first links check opened reset in the session authenticated by verification,
which correctly redirected home; reset passed in a new unauthenticated context.

Compared login screenshots against a scratch checkout of parent `35090bb` served
at localhost:3100 with identical 1440x1000 viewports. Screenshots have the same
layout; 1,174 of 4,320,000 color channels differ. Inspected the login and uploaded
profile-photo screenshots. Artifacts are in `.plans/scratch/phase3a-*.png`.
No UI source was changed, including the user's untracked logo files.

All task-started servers and isolated containers were stopped. Real social login,
provider-console acceptance, other individual upload forms, and production builds
remain unverified. All upload categories were covered through real HTTP requests.
