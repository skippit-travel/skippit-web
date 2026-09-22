# Portable frontend media integration

Status: proposed; implementation requires explicit approval. Branch: `refactor/portable-frontend-media`.

[Umbrella plan](../../skippit-back/.plans/2026-09-08-deployment-portability.md)

## Decisions (2026-09-22)

- Keep `next/image` and its resizer. Add every storage hostname this build should serve to `images.remotePatterns` in `next.config.js`. Next copies that list into the standalone server at build time. A storage host that is absent from the list does not load. Adding a host means editing the list and rebuilding the frontend image. `SKIPPIT_PUBLIC_MEDIA_URL` does not change the list.
- `ws.nausys.com` stays on the list. Those pictures are external and are not stored by Skippit.
- Uploaded images and documents use the stable public URLs from the backend. The CV and the other document links stay direct URLs, on the same screens as today.

## Work

Depends on [frontend runtime configuration](2026-09-08-portable-frontend-configuration.md) and the response/delivery contract from [backend object storage](../../skippit-back/.plans/2026-09-08-portable-object-storage.md).

1. Inventory image/document URL consumers and the `images.remotePatterns` list.
2. Consume the backend's public media URLs. Their hosts must be in the baked `images.remotePatterns` list. Leave delivery to the storage host and Next's resizer.
3. Preserve uploads, variants, image appearance, and document-download behavior. Storage credentials stay on the backend.
4. Keep external yacht-image sources working. The backend owns image processing, object migration, and which response includes each URL.

## Acceptance

Exercise uploads and display every existing variant from external storage, including migrated files, through `next/image`. The storage hosts in that check are the ones baked into the build. CV and other document links still open on the same screens as today. Compare screenshots for affected image components. `ws.nausys.com` images still load.

## Rollback

Restore the matching frontend image on rollback. Leave storage unchanged during a frontend rollback.
