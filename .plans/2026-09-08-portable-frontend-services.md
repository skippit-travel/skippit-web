# Portable frontend API, authentication, and chat

Status: proposed; implementation requires explicit approval. Branch: `refactor/portable-frontend-services`.

[Umbrella plan](../../skippit-back/.plans/2026-09-08-deployment-portability.md)

## Work

Depends on [frontend runtime configuration](2026-09-08-portable-frontend-configuration.md). Coordinate with [backend routing/authentication](../../skippit-back/.plans/2026-09-08-independent-service-routing.md).

1. Replace fixed-origin assumptions in API/authentication clients and SockJS chat with the agreed runtime configuration.
2. Implement credentialed requests and refresh/logout behavior consistent with backend cookie rules. Coordinate allowed origins and social callback destinations; backend security policy stays in the backend plan.
3. Support same-origin proxy deployment and separately hosted services. Establish the supported browser/domain arrangement before implementation; do not silently redesign authentication to accommodate unrelated domains.
4. Keep WebSocket and supported fallback transports working; preserve reconnection behavior and existing product UI.
5. Document frontend provider callback settings and deployment configuration in this repository.

## Acceptance

Exercise registration, login, expired-token refresh, logout, password reset, verification links, supported social login/linking, and two-user chat/reconnection in both arrangements. Test backend restart and supported fallback transport. Compare screenshots with existing UI. Record external provider flows that could not be verified instead of declaring them complete.

## Rollback

Restore the matching frontend/backend configuration and images; account for cookies and callback registrations. Do not change production callbacks or services without separate permission.
