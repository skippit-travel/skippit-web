# Content

- [Install Dependencies](#install-dependencies)
- [Configuration](#configuration)
- [Development](#development)
- [Build & Deploy](#build--deploy)
  - [Build with Docker](#build-with-docker)
  - [Run with Docker](#run-with-docker)


# Install Dependencies
```bash
yarn
```


# Configuration

Deployment-dependent public settings (service addresses, Facebook app id,
Google keys, feature flags) are read by the Next.js server from environment
variables on each request and embedded in the page. The same build serves
every environment whose media hosts are listed in `next.config.js`. The image
host allowlist is set at build time; the public settings above are runtime values.

`.env.example` documents every variable. For development copy it to
`.env.local` (gitignored) and fill in the values. Changing a value requires a
server restart and a full page reload in the browser.


# Development

For local media, first follow the backend repository's **Local services** setup
in `skippit-back/README.md`. Its Compose stack starts MinIO, creates the
`skippit-media` bucket, and serves anonymous downloads through
`https://local.skippit.com/media/`. Run Spring on port 8080 with the updated
`application-local.yml` storage values. Existing local configuration files must
have the `skippit.storage` block copied from `application-dev.yml`.

From this frontend repository, run the development server with the local
certificate authority trusted by Node:

```bash
NODE_EXTRA_CA_CERTS="$(mkcert -CAROOT)/rootCA.pem" yarn dev
```

Open [https://local.skippit.com](https://local.skippit.com) with your browser.
Upload a profile photo or company logo and open its page. Images should load
through `/_next/image`; CV links should open `/media/docs/...` directly.
The existing `local.skippit.com` image allowlist entry covers this setup.
No production storage hostname is needed for local development.

For an IDE launch, set `NODE_EXTRA_CA_CERTS` to the absolute path printed by
`echo "$(mkcert -CAROOT)/rootCA.pem"` before starting Node. Stop Next with Ctrl+C
(or your IDE's stop button). From `skippit-back`, stop local infrastructure with
`docker compose -f dev_setup/docker-compose.yml down`; this preserves its data.


# Build & Deploy

## Build With Docker

```bash
docker compose build
```

## Run With Docker

Supply the public settings at start time with `--env-file` (see `.env.example`):

```bash
docker run --name skippit-web -d --publish 127.0.0.1:3000:3000 --env-file /web-pub/production/web.env skippit/web:latest
```

Or locally, after copying `.env.example` to `.env`:

```bash
docker compose up -d
```

## Public media

Deploy with the backend phase-3 object-storage changes. Images use the backend's
`original`, `thumbnail`, `small`, `medium`, and `large` URLs without rebuilding
paths from filenames. CV links use the backend's `url` field, preserving PDF,
DOC, and DOCX extensions. Nausys images remain external.

Before building for your storage provider:

1. Open `next.config.js` and add a `remotePatterns` entry for the public storage
   address. For `https://media.example.com/images/...`, use
   `{ protocol: 'https', hostname: 'media.example.com', pathname: '/images/**' }`.
   If the public address contains a bucket prefix, include it in `pathname`.
2. Keep `ws.nausys.com` and any existing media hosts needed during migration.
3. Run `yarn build`, or build the frontend Docker image, and deploy it together
   with the matching backend. All destination storage hosts must be listed in
   the same build if that image will move between destinations.
4. Upload a profile photo and company logo, open their pages, and open the CV
   link on a public skipper profile. Check that the browser requests storage
   URLs through `/_next/image` and opens the document URL directly.

No storage provider hostname has been selected yet. Add it and rebuild before
cutover. `SKIPPIT_PUBLIC_MEDIA_URL` does not configure Next's baked image
allowlist; the backend's `SKIPPIT_STORAGE_PUBLICURL` controls returned URLs.
Storage credentials belong only in the backend environment.
