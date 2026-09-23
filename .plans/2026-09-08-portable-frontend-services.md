# Portable frontend API, authentication, and chat

Status: implemented and verified locally on 2026-09-23 ([frontend PR #39](https://github.com/skippit-travel/skippit-web/pull/39), [backend PR #9](https://github.com/skippit-travel/skippit-backend/pull/9)); real provider flows and iOS Safari remain unverified. Implementation branch: `refactor/portable-frontend-services`.

[Umbrella plan](../../skippit-back/.plans/2026-09-08-deployment-portability.md) · [Backend contract](../../skippit-back/.plans/2026-09-08-independent-service-routing.md)

## Objective and scope

Support `https://skippit.gr` with same-origin backend routing, or that frontend with Spring at `https://api.skippit.gr`. The applications can run at different hosting companies; their hosting plans must support the chosen custom hostnames, HTTPS, long-lived WebSocket connections, SockJS polling and the backend plan's public ingress restrictions. Database/storage hosting is independent. Unrelated frontend/backend provider domains, provider selection, a new authentication framework, and production deployment are outside this phase.

Reuse [runtime configuration](2026-09-08-portable-frontend-configuration.md) and [HTTP local development](2026-09-22-http-local-frontend.md). Local Next rewrites already forward `/api`, `/authentication`, `/oauth`, and `/chat`, including WebSocket upgrades and SockJS HTTP fallback. Keep those development-only rewrites and standalone production output. The backend plan is authoritative for cookie policy, request protection, route ownership, callbacks, and proxy trust.

Each environment serves the application only from its canonical frontend origin. Before HTML loads, the edge redirects alias GET/HEAD navigation to that origin with 301, preserving path/query. Production uses `https://skippit.gr`, staging `https://stg.skippit.gr`; the backend plan inventories aliases and defines canonical-only HTTP/chat allowlists. An alias must never start a social attempt that returns to another origin. This is a deployment prerequisite for both routing modes, not a client-side redirect after hydration.

Next owns no public `/api` routes in either arrangement; remove the unused `src/pages/api/hello.js` sample during implementation. All `/api` traffic belongs to Spring, including local development.

## Source findings and existing evidence

Inspected frontend parent `3fe6599` with backend parent `e178b96` on 2026-09-23:

| File | Required change |
| --- | --- |
| `src/utils/public-config.ts` | Validate the existing API/chat origin values; keep runtime loading |
| `src/actions/Backend.js`, `src/utils/Globals.js` | Keep endpoint paths relative; avoid capturing runtime origins at import time |
| `src/actions/AjaxService.js` | Use the shared backend HTTP client |
| `src/auth/useLogin.js`, `src/hooks/auth/useRegister.js` | Replace direct global Axios requests with that client |
| `src/auth/auth-actions.js` | Use that client for initial restoration and expired-token refresh as well as social calls |
| `src/auth/useInitializeAuth.js`, `src/auth/AuthService.js`, `src/auth/AuthContext.js` | Reuse shared initialization/auth state for startup and every logout path; discard stale refresh results |
| `src/utils/helpers/router-helpers.js` | Centralize safe local return destinations across all login paths |
| `src/auth/useLogout.js` | Use that client and wait for the revoke request before reporting server logout complete |
| `src/auth/authentication-interceptor.js`, `src/utils/axios-utils.js` | Scope defaults/interceptors to backend requests; retain refresh coordination |
| `src/components/messaging/useChat.tsx` | Read runtime chat origin and implement actual UI reconnect/cleanup |
| `src/components/auth/social/useSocialAuth.js`, landing hooks, `src/pages/auth/login/*`, `src/pages/auth/link/*` | Correct context selection; correlate and consume browser redirect attempts once |

Phase 3a exercised local login/refresh/logout, verification/reset, media, chat transports and browser UI. Its restart harness constructed a separate STOMP Client with a connection factory and reconnect delay. The application's `Stomp.over(new SockJS('/chat'))` uses a compatibility client whose installed constructor sets reconnection delay to zero. UI reconnection is therefore implementation work, not a previously verified feature. Real provider flows and production HTTPS remain unverified.

## Runtime address contract

| Value | Same-origin HTTPS or local HTTP proxy | Separate HTTPS backend |
| --- | --- | --- |
| `SKIPPIT_PUBLIC_API_URL` | empty | `https://api.skippit.gr` |
| `SKIPPIT_PUBLIC_CHAT_URL` | empty | `https://api.skippit.gr` |
| API example | `/api/users` | `https://api.skippit.gr/api/users` |
| Refresh example | `/authentication/refresh` | `https://api.skippit.gr/authentication/refresh` |
| SockJS endpoint | `/chat` | `https://api.skippit.gr/chat` |

These values are origins (scheme, host, port), not path prefixes or complete endpoint URLs. Normalize trailing slashes; reject credentials, paths other than `/`, query strings, fragments, protocol-relative addresses, and `ws:`/`wss:` values. Allow HTTPS for deployment and HTTP localhost for development. Empty chat independently means the page origin, not the API setting. No separate authentication setting is needed: API, authentication and retained `/oauth` compatibility routes share the API origin.

Read the configuration when a request/connection is made, after `_app` initializes it. Do not embed a destination in `Backend` static fields or mutate server-wide Axios defaults from a request. Preserve request body, path parameters, queries, response/error handling, caller headers including `Timezone`, and multipart boundaries. `useUserBookings.js` and the availability-dates save already send `Timezone`; the backend CORS allowlist and split-origin tests must cover both. No authenticated server-rendering feature is added; browser auth remains initialized after hydration. Service-address changes take effect after container restart and a full page reload, as defined in phase 1.

Media continues to use absolute URLs returned by Spring. Do not apply the API origin or auth credentials to image/document URLs, provider requests, or unrelated URLs. Next image-host allowlisting remains the phase-3 build-time constraint.

## One backend HTTP client

Create one Axios instance for the existing backend callers. Attach authentication interceptors once to that instance and move the relevant Axios header helpers to it. All listed direct Axios calls and `AjaxService` use it. This is a bounded consolidation of existing request paths; do not add a new transport library or generalized service framework.

At request time apply the configured API origin to the repository's relative backend endpoint paths. Reject absolute/protocol-relative destinations on this client so an overriding URL cannot receive its bearer token or cookies. Set `withCredentials: true` for backend requests, and `X-Skippit-Request: 1` on non-safe `/authentication/**` requests. The browser supplies Origin/Referer; client code must not attempt to forge these forbidden headers. Backend requests carry the existing in-memory bearer token where applicable. Generic global Axios must not inherit backend auth settings.

The backend requires the marker plus an allowed source origin on authentication mutations, including login, registration, initial refresh, logout, reset/confirm and social URL/exchange requests. The portable default cookie is HttpOnly and host-only, with SameSite=Lax and Secure for HTTPS; existing prod/stag explicitly retain their legacy Domain and unspecified SameSite until an approved cutover, per the backend release table; the frontend never reads it. This uses the [custom-header request protection described by OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#employing-custom-request-headers-for-ajaxapi). See the backend plan for the complete rejection policy.

Expose completion of the existing initial restoration through shared authentication state (`initialized`) and its pending refresh promise. Chat and account linking wait for that result; no token while `initialized=false` means pending, not logged out. Every restoration outcome, including no cookie and network failure, must settle initialization without leaving consumers stuck. Preserve one pending refresh promise for concurrent callers. Refresh must bypass the interceptor's refresh trigger to avoid recursion. Login/register/revoke must not trigger an unnecessary refresh. Clear the pending promise on success and failure; handle network/CORS errors without assuming `err.response` exists or dereferencing an absent token. Initial absence of a refresh cookie means an unauthenticated browser, not a retry loop. Preserve local tab-to-tab logout behavior. Any logout/authentication loss invalidates in-flight restoration/refresh results before they can update the auth state or reconnect chat; use the existing auth lifecycle with a stale-result check, not a second chat-specific login state. Chat observes shared state, including the storage-event path that bypasses `useLogout`. A failed revoke must not be reported as successful cookie revocation; surface it through the existing notification mechanism and stop active chat locally.

## Return destinations and browser storage

Use one local-return-path validator in `src/utils/helpers/router-helpers.js`, shared by `getRedirect`/`doRedirect`, password login, Facebook success and Google/Twitter attempt creation, callback/error paths and registration redirects. Accept only a single string that resolves to a path on the current canonical frontend origin. Reject external absolute URLs, protocol-relative `//` values, backslash/control-character variants, malformed/array values and encodings that normalize to a different origin. Use the existing local fallback for invalid input; preserve valid local paths and query parameters. Route every `router.query.redirect`/stored return-path consumer through this policy, not just social attempt storage. Include ordinary password/Facebook login links with hostile redirect values in tests.

At browser initialization, remove only the four obsolete localStorage keys `authRoles`, `authRedirect`, `twitterToken`, and `twitterTokenSecret` once per page initialization. Removal is idempotent; no persistent migration flag is needed. Do not read or copy these values into the new sessionStorage flow, and do not clear unrelated storage or the cross-tab `logout` signal. An old in-progress provider attempt must restart under the new flow. Cleanup can only reach the current origin's storage; do not claim to erase abandoned secrets on redirected historical aliases.

## Social callbacks and frontend links

All provider landing pages stay on the canonical frontend origin, even when Spring is hosted separately. Register Google `/auth/login/google` and `/auth/link/google`, and Twitter `/auth/login/twitter` and `/auth/link/twitter`, on that frontend hostname. Spring's existing callback configuration must match. Backend email links remain `/auth/verify` and `/auth/forgot/change` on the frontend. Document these values in `.env.example`/README with the matching backend settings; do not edit remote registrations.

Correct the Google link page to call the action with context `link`; preserve Facebook's requested context rather than always choosing login. The backend counterpart corrects Google/Twitter link-service selection. After a provider redirect, wait for initial authentication restoration before an account-link request; link without an authenticated user must fail, never fall back to login.

For Google, generate 32 random bytes with browser Web Crypto and send their encoded value as `state` to Spring's `/google/url` endpoint. Store an attempt in sessionStorage, keyed by provider/context, with state, creation time, roles and a validated local return path. Require the returned state to match an unconsumed attempt no older than ten minutes before calling Spring. For Twitter, put its existing request token and secret into the per-tab attempt and require returned `oauth_token` equality before exchange. Read/consume attempts only in the browser after router readiness; do not access localStorage/sessionStorage during server rendering. Consume once on success or provider cancellation, prevent duplicate exchange on rerender, and reject missing/mismatched/expired attempts. Use the shared return-path policy above for stored paths and all success/error redirects. Preserve existing role selection and destination behavior for valid attempts.

Keep Facebook's existing SDK popup; no callback-page migration or SDK/version upgrade. The backend plan records required provider configuration and evidence limitations. Test callback wiring and correlation with provider-service doubles, then separately record real provider acceptance when approved credentials/registrations are available. This preserves the provider architecture while closing callback-routing and correlation gaps needed by this phase's authentication checks. See [Google's state and redirect guidance](https://developers.google.com/identity/protocols/oauth2/web-server).

## Chat implementation

Use the installed STOMP Client API and its `webSocketFactory` to create a fresh `SockJS(chatOrigin + '/chat')` on each connection. Use a five-second reconnect delay. Before first CONNECT, wait for shared initial authentication restoration to settle. After `initialized=true`, connect if authenticated, or remain stopped if unauthenticated; observe a later successful login so a mounted chat can start then. Before every CONNECT/reconnect await any pending refresh, refresh an expired token, and set the current bearer header. Do not treat absence of an in-memory token during initial restoration as final logout. Keep tokens out of URL query strings. SockJS uses an HTTP(S) endpoint and chooses its WebSocket or HTTP transport; do not convert the configured origin into `ws:` manually.

Subscribe to the existing conversation topics in `onConnect`, once per connection, so reconnect restores subscriptions. Observe shared authentication state and deactivate the old client on conversation change, local logout, cross-tab logout, authentication loss and unmount; prevent an in-flight refresh from reactivating a disposed client. Clear the ref only for the client being disposed. Keep message rendering, destinations, and existing product UI unchanged. Do not add a broker or server-side sessions.

Verify the actual hook with two browser users and a backend restart. Forced SockJS XHR polling is a test configuration, not a new user-facing setting. Test delayed initial refresh with chat already mounted, subsequent login after an unauthenticated start, access-token expiry before reconnect, no duplicate messages/subscriptions, and no retries after local/cross-tab logout or unmount. Resolve an old refresh after logout and assert it neither restores authentication nor reconnects the socket. The earlier standalone reconnect harness is insufficient evidence.

## Implementation and acceptance

Implement against the approved paired backend contract. Record paired commit IDs and prerequisite versions in both plans; the new backend request guard requires this frontend client, so deploy matching versions together.

1. Add runtime-origin validation and the shared backend client; migrate every caller in the inventory without changing public endpoints or upload handling.
2. Add browser callback correlation and correct login/link routing; ensure callbacks run once and wait for authentication restoration when linking.
3. Implement fresh chat connections, pre-connect refresh, and deterministic cleanup using the installed library.
4. Update `.env.example` and README for both arrangements, canonical redirects, legacy cookie release settings, and the backend plan's exact-origin preview migration while preserving HTTP localhost instructions. Remove the unused Next `/api/hello` sample.
5. Use the complete disposable test edge owned by phase 4, not the incomplete current Nginx template: forward `/api`, `/authentication`, `/oauth`, `/chat` (roots and descendants), preserve browser headers/cookies, support WebSocket upgrade and polling, retain the 10 MiB total request limit, and enforce canonical redirects and private management paths. Split mode needs equivalent API ingress with its own certificate. Run the backend plan's three-configuration acceptance matrix: HTTP localhost, HTTPS same-origin edge, and HTTPS frontend/API subdomains. Run the same frontend and backend image digests in both HTTPS arrangements; no rebuild for address changes. Obtain authorization before starting app servers and stop task-started processes afterward.

Focused checks must cover origin validation, every direct and shared request path, credential/header placement, multipart preservation, concurrent refresh without recursion, network-error cleanup, callback mismatch/expiry/duplicate handling, link context, and reconnect cleanup. Include an external URL case proving the backend client does not transmit auth to it. Run `timeout 120 yarn exec tsc --noEmit`, focused ESLint on changed files, and `git diff --check`; do not lint or alter the user's unrelated logo files. Record the exact focused test commands once tests exist; no new test framework is prescribed.

In Chromium, Firefox and Playwright WebKit, check cookie/CORS behavior for registration, login, reload restoration, expired-token refresh, logout/reload, password reset and verification. Verify network destinations, cookie attributes, rejected auth requests from unrelated and unlisted sibling origins, uploads/image variants/documents, and actual two-user chat over WebSocket and XHR polling. Also exercise both Timezone callers, the total upload-body limit, alias navigation before social login, external-return-path rejection, legacy storage cleanup, delayed auth restoration and cross-tab logout. Record real iOS Safari separately when an approved device is available; WebKit engine tests alone do not establish shipped Safari behavior. Compare UI screenshots with the existing appearance. Exercise Google/Twitter callback generation, correlation failures and linking with service doubles; record real provider checks separately. No provider or production-readiness claim follows from mocked exchanges.

## Rollout, rollback, and evidence limits

The first parent deployment keeps current production/staging cookie settings through explicit backend profile values; host-only conversion and a separate API address are later approved cutover actions. Before the deployment-triggering parent merge, operator env files, canonical alias redirects/certificates, complete routes and ingress restrictions must be ready and verified. The new request marker and addresses require matched frontend/backend versions and a full reload of old tabs; legacy in-progress social attempts restart. Cookie-host changes may require signing in again; legacy Domain-cookie cleanup and callback-registration overlap must be rehearsed before a separately approved cutover, as described in the backend plan. Restore matching previous configuration/images for rollback. No production callback, cookie or service changes are authorized by this plan.

Preparation on 2026-09-23 consisted of source/library and documentation review, comparison with the phase-3a harness, coordinated plan review, Markdown-link checks and rendering. Application changes, new builds, runtime tests and real provider flows have not been performed. Independent review corrections cover canonical aliases, profile/default separation, Timezone, shared authentication readiness/logout, complete test ingress, WebKit, safe redirects across all login paths, legacy storage cleanup and Next route ownership. Domain scope and technical approach are specified; provider access is a verification prerequisite, not an unresolved hosting design choice.

## Implementation and verification (2026-09-23)

Implemented as specified:

- `src/actions/backend-client.js` is the single backend client.
- Social attempts live in `src/components/auth/social/social-attempts.js`; the four callback pages share `useSocialLanding`.
- Return paths go through `safeLocalPath` in `router-helpers.js`.

Decisions made during implementation:

- **Refresh semantics.** Login, register, refresh and revoke are marked `skipAuthRefresh`. Generic requests still do not wait for the initial restoration; chat and linking wait on `initialized`. A refresh that Spring refuses (4xx) logs out. An unreachable Spring (network error or a proxy's 5xx) keeps an existing session, so chat retries with its current token. A first restoration without an answer settles as logged out. Logout ends the session counter and drops the pending refresh.
- **Revoke failure** shows `header.logout.revoke.failed` (en/el).
- **Google `state`** is 32 Web Crypto bytes, base64url. Attempts expire after ten minutes and are consumed on first read, including on mismatch.

Paired versions and the shared acceptance matrix are recorded in the [backend plan](../../skippit-back/.plans/2026-09-08-independent-service-routing.md#implementation-and-verification-2026-09-23): frontend `334afb9`, backend `72667d2`, the same image digests for both HTTPS arrangements. All three configurations passed in Chromium 143, Firefox 144 and WebKit 26, with the Firefox forced-polling caveat described there. UI screenshots were pixel-identical to `3fe6599`.

Frontend checks (the scripts are local, in `.plans/scratch/phase4/`, git-ignored):

- `timeout 180 yarn exec tsc --noEmit`: passed. Focused ESLint on changed files: passed.
- `node --experimental-transform-types --no-warnings --import ./.plans/scratch/phase4/register.mjs --test .plans/scratch/phase4/unit.test.mjs`: 5/5 passed. It covers:
  - origin validation;
  - return paths;
  - attempt match, consume-once, mismatch and expiry;
  - client destination, credentials, marker placement, `Timezone` and multipart;
  - absolute URLs refused with nothing sent;
  - one shared refresh;
  - stale refresh after logout discarded;
  - unreachable backend versus refusal.
- `flows.cjs`, `chat.cjs`, `social.cjs`, `timezone.cjs` and `compare.cjs` drive the browsers, as recorded in the backend plan.

**Unverified.** Real Google/Twitter/Facebook flows, real iOS Safari, deployment to a hosting provider. Pre-existing and out of scope: the forgot-password form posts the email form-encoded, which Spring cannot read.
