# Phase 3a: Frontend development on HTTP localhost

Status: implementation in progress; approved 2026-09-22. Live acceptance pending.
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
`timeout 120 yarn exec eslint next.config.js` passed, as did `git diff --check`. Live transport,
authentication, chat, media, persistence, and screenshot acceptance await permission
to start temporary local verification services. No production build or provider
compatibility is claimed. Existing untracked logo files were not changed.
