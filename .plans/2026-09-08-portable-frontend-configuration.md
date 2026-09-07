# Portable frontend runtime configuration

Status: proposed; implementation requires explicit approval. Branch: `portable-frontend-configuration`.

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
