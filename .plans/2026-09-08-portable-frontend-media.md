# Portable frontend media integration

Status: merged into `refactor/deployment-portability` on 2026-09-22 via [PR #35](https://github.com/skippit-travel/skippit-web/pull/35). Implemented and verified locally; production storage hosts remain pending.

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

## Implementation (2026-09-22)

Started from parent `6267a34`. Requires backend phase 3 on
`refactor/portable-object-storage-phase-3` (based on phase-2 parent `82e362a`).
Company logos retain backend image URLs directly in `transformCompanyDetails`,
including the existing id guard and fallback alt text. The redundant image
transform helper is removed. CV links use the backend document `url` and explicitly
set `rel="noopener"`.
The frontend no longer reconstructs upload paths or forces PDF extensions.
Existing image components and the Next resizer remain in use.

The owner has not selected storage hosts and will add them and rebuild later.
The existing allowlist, including Nausys, remains; README provides exact setup.
`SKIPPIT_PUBLIC_MEDIA_URL` does not rewrite backend URLs or the allowlist.

PR: https://github.com/skippit-travel/skippit-web/pull/35. Implementation is
`785dd0f`; coordinated backend implementation/tests are through `a68635e` in
https://github.com/skippit-travel/skippit-backend/pull/5.

## Verification (2026-09-22)

- `./node_modules/.bin/tsc --noEmit`: passed.
- Focused ESLint on `next.config.js`, `BusinessProfile.tsx`, `media-utils.ts`,
  `transform-company-details.ts`, and `FileDef.ts`: passed. The latest type/lint
  checks passed after removing `transform-image.ts`. Direct executable assertions
  verified the logo id guard, preserved URL, and fallback alt text.
- Ran isolated Next development servers from committed copies of this branch and
  its parent. A fixture used the actual BusinessProfile and Gallery components,
  company-logo transformation, all four image variants, and an identity-card image.
  Compared the old local paths with backend URLs from isolated MinIO storage.
  All images loaded through `/_next/image`, the CV returned HTTP 200 at its direct
  storage URL, and gallery lightbox opened the original. No browser page errors.
- Parent/local and phase-3/storage screenshots were both 1440 x 1342 and had zero
  differing pixels. Files: `.plans/scratch/media-before.png`, `media-after.png`.
- Switched the fixture to backfilled objects on the second storage endpoint;
  all image URLs and the CV loaded, including regenerated variants. Screenshot:
  `.plans/scratch/media-migrated.png`. Missing variants are regenerated from the
  stored JPEG, so recompression can differ slightly from the first upload.
- Test-only copies of the Next config admitted the two localhost storage endpoints.
  The committed allowlist remains unchanged except for setup guidance. This was
  a component-level browser check, not a production image or full authenticated
  settings/admin UI test. Nausys's allowlist entry remains unchanged; its live
  remote service was not contacted.

The latest browser check of the simplified logo transformation and CV link loaded
all eight fixture images through Next, returned HTTP 200 for the document, and
confirmed `rel="noopener"` with no page errors. Screenshot:
`.plans/scratch/media-review.png`; the product UI matches the earlier screenshot
(the only pixel difference is Next's development indicator).

## Remaining acceptance at provider cutover

The owner will add actual storage hostnames and rebuild. Verify the production
image against the selected provider/CDN, real document links, and full upload/
settings/admin screens with migrated production-like data before cutover.
Temporary servers were stopped. Existing uncommitted logo files were untouched.

## Local Compose media integration

Use the backend Compose MinIO bucket through
`https://local.skippit.com/media/`. The existing explicit image hostname allowlist
already admits this origin. Document backend startup and configuration, Node trust
of the local mkcert certificate authority, and shutdown. Clarify that public
settings are runtime values while image hostnames require a rebuild. No production
hostname is added.

Verified against the isolated backend Compose stack using the committed Next
configuration, a trusted temporary TLS certificate, and real API-uploaded media.
All eight fixture images loaded through the Next resizer, the direct HTTPS CV
returned 200, `rel="noopener"` remained present, and there were no page errors.
Screenshot `.plans/scratch/media-local-compose.png` matches the prior product UI;
only the development indicator differs. The first fixture referenced a photo
removed by the backend replacement tests; refreshing it via the upload endpoint
resolved that fixture failure. No application change was needed. Backend public
media also survived Compose container recreation. All task-started services were
stopped; unrelated services and uncommitted logo files were untouched.
