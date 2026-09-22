# Portable frontend API, authentication, and chat

Status: implementation-ready proposal after preparation on 2026-09-23; application implementation still requires explicit approval. Implementation branch: `refactor/portable-frontend-services`.

[Umbrella plan](../../skippit-back/.plans/2026-09-08-deployment-portability.md) · [Backend contract](../../skippit-back/.plans/2026-09-08-independent-service-routing.md)

## Objective and scope

Support `https://skippit.gr` with same-origin backend routing, or that frontend with Spring at `https://api.skippit.gr`. The applications can run at different hosting companies; their hosting plans must support the chosen custom hostnames and HTTPS. Database/storage hosting is independent. Unrelated frontend/backend provider domains, provider selection, a new authentication framework, and production deployment are outside this phase.

Reuse [runtime configuration](2026-09-08-portable-frontend-configuration.md) and [HTTP local development](2026-09-22-http-local-frontend.md). Local Next rewrites already forward `/api`, `/authentication`, `/oauth`, and `/chat`, including WebSocket upgrades and SockJS HTTP fallback. Keep those development-only rewrites and standalone production output. The backend plan is authoritative for cookie policy, request protection, route ownership, callbacks, and proxy trust.

## Source findings and existing evidence

Inspected frontend parent `3fe6599` with backend parent `e178b96` on 2026-09-23:

| File | Required change |
| --- | --- |
| `src/utils/public-config.ts` | Validate the existing API/chat origin values; keep runtime loading |
| `src/actions/Backend.js`, `src/utils/Globals.js` | Keep endpoint paths relative; avoid capturing runtime origins at import time |
| `src/actions/AjaxService.js` | Use the shared backend HTTP client |
| `src/auth/useLogin.js`, `src/hooks/auth/useRegister.js` | Replace direct global Axios requests with that client |
| `src/auth/auth-actions.js` | Use that client for initial restoration and expired-token refresh as well as social calls |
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

Read the configuration when a request/connection is made, after `_app` initializes it. Do not embed a destination in `Backend` static fields or mutate server-wide Axios defaults from a request. Preserve request body, path parameters, queries, response/error handling, and multipart boundaries. No authenticated server-rendering feature is added; browser auth remains initialized after hydration. Service-address changes take effect after container restart and a full page reload, as defined in phase 1.

Media continues to use absolute URLs returned by Spring. Do not apply the API origin or auth credentials to image/document URLs, provider requests, or unrelated URLs. Next image-host allowlisting remains the phase-3 build-time constraint.

## One backend HTTP client

Create one Axios instance for the existing backend callers. Attach authentication interceptors once to that instance and move the relevant Axios header helpers to it. All listed direct Axios calls and `AjaxService` use it. This is a bounded consolidation of existing request paths; do not add a new transport library or generalized service framework.

At request time apply the configured API origin to the repository's relative backend endpoint paths. Reject absolute/protocol-relative destinations on this client so an overriding URL cannot receive its bearer token or cookies. Set `withCredentials: true` for backend requests, and `X-Skippit-Request: 1` on non-safe `/authentication/**` requests. The browser supplies Origin/Referer; client code must not attempt to forge these forbidden headers. Backend requests carry the existing in-memory bearer token where applicable. Generic global Axios must not inherit backend auth settings.

The backend requires the marker plus an allowed source origin on authentication mutations, including login, registration, initial refresh, logout, reset/confirm and social URL/exchange requests. Its cookie stays HttpOnly and host-only, with SameSite=Lax and Secure for HTTPS; the frontend never reads it. This uses the [custom-header request protection described by OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#employing-custom-request-headers-for-ajaxapi). See the backend plan for the complete rejection policy.

Preserve one pending refresh promise for concurrent callers. Refresh must bypass the interceptor's refresh trigger to avoid recursion. Login/register/revoke must not trigger an unnecessary refresh. Clear the pending promise on success and failure; handle network/CORS errors without assuming `err.response` exists or dereferencing an absent token. Initial absence of a refresh cookie means an unauthenticated browser, not a retry loop. Preserve local tab-to-tab logout behavior. A failed revoke must not be reported as successful cookie revocation; surface it through the existing notification mechanism and stop active chat locally.

## Social callbacks and frontend links

All provider landing pages stay on the canonical frontend origin, even when Spring is hosted separately. Register Google `/auth/login/google` and `/auth/link/google`, and Twitter `/auth/login/twitter` and `/auth/link/twitter`, on that frontend hostname. Spring's existing callback configuration must match. Backend email links remain `/auth/verify` and `/auth/forgot/change` on the frontend. Document these values in `.env.example`/README with the matching backend settings; do not edit remote registrations.

Correct the Google link page to call the action with context `link`; preserve Facebook's requested context rather than always choosing login. The backend counterpart corrects Google/Twitter link-service selection. After a provider redirect, wait for initial authentication restoration before an account-link request; link without an authenticated user must fail, never fall back to login.

For Google, generate 32 random bytes with browser Web Crypto and send their encoded value as `state` to Spring's `/google/url` endpoint. Store an attempt in sessionStorage, keyed by provider/context, with state, creation time, roles and a validated local return path. Require the returned state to match an unconsumed attempt no older than ten minutes before calling Spring. For Twitter, put its existing request token and secret into the per-tab attempt and require returned `oauth_token` equality before exchange. Read/consume attempts only in the browser after router readiness; do not access localStorage/sessionStorage during server rendering. Consume once on success or provider cancellation, prevent duplicate exchange on rerender, and reject missing/mismatched/expired attempts. Use a local `/...` return path only; reject `//...`, absolute URLs and backslash variants. Preserve existing role selection and destination behavior for valid attempts.

Keep Facebook's existing SDK popup; no callback-page migration or SDK/version upgrade. The backend plan records required provider configuration and evidence limitations. Test callback wiring and correlation with provider-service doubles, then separately record real provider acceptance when approved credentials/registrations are available. This preserves the provider architecture while closing callback-routing and correlation gaps needed by this phase's authentication checks. See [Google's state and redirect guidance](https://developers.google.com/identity/protocols/oauth2/web-server).

## Chat implementation

Use the installed STOMP Client API and its `webSocketFactory` to create a fresh `SockJS(chatOrigin + '/chat')` on each connection. Use a five-second reconnect delay. Before every CONNECT, await the shared refresh logic and set the current bearer header; stop activation/retries if authentication is unavailable. Keep tokens out of URL query strings. SockJS uses an HTTP(S) endpoint and chooses its WebSocket or HTTP transport; do not convert the configured origin into `ws:` manually.

Subscribe to the existing conversation topics in `onConnect`, once per connection, so reconnect restores subscriptions. Deactivate the old client on conversation change, logout, and unmount; prevent an in-flight refresh from reactivating a disposed client. Clear the ref only for the client being disposed. Keep message rendering, destinations, and existing product UI unchanged. Do not add a broker or server-side sessions.

Verify the actual hook with two browser users and a backend restart. Forced SockJS XHR polling is a test configuration, not a new user-facing setting. Test access-token expiry before reconnect, no duplicate messages/subscriptions, and no retries after logout/unmount. The earlier standalone reconnect harness is insufficient evidence.

## Implementation and acceptance

Implement against the approved paired backend contract. Record paired commit IDs and prerequisite versions in both plans; the new backend request guard requires this frontend client, so deploy matching versions together.

1. Add runtime-origin validation and the shared backend client; migrate every caller in the inventory without changing public endpoints or upload handling.
2. Add browser callback correlation and correct login/link routing; ensure callbacks run once and wait for authentication restoration when linking.
3. Implement fresh chat connections, pre-connect refresh, and deterministic cleanup using the installed library.
4. Update `.env.example` and README for the two production arrangements while preserving the existing HTTP localhost instructions.
5. Run the backend plan's three-configuration acceptance matrix: HTTP localhost, HTTPS same-origin edge, and HTTPS frontend/API subdomains. Run the same frontend and backend image digests in both HTTPS arrangements; no rebuild for address changes. Obtain authorization before starting app servers and stop task-started processes afterward.

Focused checks must cover origin validation, every direct and shared request path, credential/header placement, multipart preservation, concurrent refresh without recursion, network-error cleanup, callback mismatch/expiry/duplicate handling, link context, and reconnect cleanup. Include an external URL case proving the backend client does not transmit auth to it. Run `timeout 120 yarn exec tsc --noEmit`, focused ESLint on changed files, and `git diff --check`; do not lint or alter the user's unrelated logo files. Record the exact focused test commands once tests exist; no new test framework is prescribed.

In Chromium and Firefox, check cookie/CORS behavior for registration, login, reload restoration, expired-token refresh, logout/reload, password reset and verification. Verify network destinations, cookie attributes, rejected auth requests from unrelated and unlisted sibling origins, uploads/image variants/documents, and actual two-user chat over WebSocket and XHR polling. Compare UI screenshots with the existing appearance. Exercise Google/Twitter callback generation, correlation failures and linking with service doubles; record real provider checks separately. No provider or production-readiness claim follows from mocked exchanges.

## Rollout, rollback, and evidence limits

The new request marker and addresses require matched frontend/backend versions and a full reload of old tabs. Cookie-host changes may require signing in again; legacy Domain-cookie cleanup and callback-registration overlap must be rehearsed before a separately approved cutover, as described in the backend plan. Restore matching previous configuration/images for rollback. No production callback, cookie or service changes are authorized by this plan.

Preparation on 2026-09-23 consisted of source/library and documentation review, comparison with the phase-3a harness, coordinated plan review, Markdown-link checks and rendering. Application changes, new builds, runtime tests and real provider flows have not been performed. Domain scope and technical approach are specified; provider access is a verification prerequisite, not an unresolved hosting design choice.
