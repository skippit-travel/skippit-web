# Portable frontend media integration

Status: proposed; implementation requires explicit approval. Branch: `refactor/portable-frontend-media`.

[Umbrella plan](../../skippit-back/.plans/2026-09-08-deployment-portability.md)

## Work

Depends on [frontend runtime configuration](2026-09-08-portable-frontend-configuration.md) and the response/delivery contract from [backend object storage](../../skippit-back/.plans/2026-09-08-portable-object-storage.md).

1. Inventory image/document URL consumers and Next.js image-host configuration.
2. Consume backend media URLs without assuming application-domain /images or /docs storage. Support the agreed runtime media destination with a constrained image-delivery configuration; do not introduce an unrestricted image proxy.
3. Preserve uploads, variants, image appearance, and document-download behavior. Handle expiring private-document links according to the backend authorization contract; never expose storage credentials.
4. Keep external yacht-image sources working. Backend owns image processing, object migration, and access enforcement.

## Acceptance

Exercise uploads and display every existing variant with external storage, including migrated files. Verify authorized and unauthorized document access with backend checks. Compare screenshots for affected image components. Change the supported media destination using runtime configuration without rebuilding the Docker image.

## Decisions / rollback

Agree how Next.js image restrictions and any optimization cache support runtime destinations before implementation. Restore matching image/configuration on rollback; do not delete or alter storage during frontend rollback.
