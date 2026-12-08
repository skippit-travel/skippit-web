# Content

- [Install Dependencies](#install-dependencies)
- [Configuration](#configuration)
- [Development](#development)
- [Build & Deploy](#build--deploy)
  - [Build with Docker](#build-with-docker)
  - [Run with Docker](#run-with-docker)
  - [Production on yeet](#production-on-yeet)
  - [Public media](#public-media)
  - [Service routing and authentication](#service-routing-and-authentication)


# Install Dependencies

Use Node.js 24 and Yarn 4.3.1 through Corepack (`corepack enable`, or prefix
commands with `corepack yarn` when a global Yarn 1.x is installed):

```bash
yarn install --immutable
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

First follow **Local services** in
`../skippit-back/README.md` to start PostgreSQL, MinIO, and host-run Spring on
port 8080. From this frontend repository:

```bash
cp -n .env.example .env.local
yarn install --immutable
yarn dev
```

Open `http://localhost:3000`. Keep `SKIPPIT_PUBLIC_API_URL` and
`SKIPPIT_PUBLIC_CHAT_URL` empty in `.env.local`. Next's development routing
forwards `/api`, `/authentication`, `/oauth`, and `/chat` to localhost:8080,
including WebSockets and SockJS fallback. Next's hot reload uses its own route.
`yarn dev:turbo` uses the same configuration. Production uses standalone output
and does not include these development rewrites.

For an existing `.env.local`, clear old API/chat/media addresses and preserve
other public values. Remove `NODE_EXTRA_CA_CERTS` from the shell or IDE launch
configuration (`unset NODE_EXTRA_CA_CERTS` in Bash). No certificates, Nginx,
custom DNS, or production build are needed. Leave personal certificates and
system trust entries alone. The old custom-proxy commands are replaced by
`yarn dev`.

Media URLs come directly from Spring as
`http://localhost:9000/skippit-media/...`. The exact host, port, and bucket path
are allowed in `next.config.js`. Upload a photo and inspect its `/_next/image`
request; open a CV to check its direct MinIO URL. Keep localhost throughout
browser URLs and social callbacks; 127.0.0.1 is a different browser origin.
See the backend README for provider-console setup and unverified provider limits.

Run the checks that CI runs on every pull request (no services needed):

```bash
yarn lint
yarn typecheck
yarn test
yarn build
```

Stop Next with Ctrl+C or your IDE stop button. Stop Spring separately. From
`../skippit-back`, run `docker compose -f dev_setup/docker-compose.yml down`
to stop infrastructure while retaining its data. Do not use `down -v`.

# Build & Deploy

## Build With Docker

```bash
docker compose build
```

## Run With Docker

Supply the public settings at start time with `--env-file` (see `.env.example`):

```bash
docker run --name skippit-web -d --publish 127.0.0.1:3000:3000 --env-file web.env skippit-web
```

Or locally, after copying `.env.example` to `.env`:

```bash
docker compose up -d
```

## Production on yeet

Production runs on [yeet](https://yeet.tourik.dev) as the container app
`skippit-web`, defined in `yeet/`, at `https://skippit.gr` and
`https://www.skippit.gr`. Its public settings are in `yeet/compose.yml`; it has
no secrets. The backend and storage apps are described in skippit-back's README.

To deploy, run the **Deploy to yeet** workflow from the repository's Actions
tab. It builds the image from the chosen branch and runs `yeet deploy`, with
the `YEET_TOKEN` repository secret. The same from a computer logged in with
`yeet login`:

```bash
cd yeet
docker compose build
yeet deploy
```

`yeet rollback` starts the previous deploy's image again.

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

## Service routing and authentication

Two arrangements are supported, with the same image. The backend README
(**Routing and authentication**) is authoritative for cookies, request
protection, the edge (reverse proxy) contract and provider registrations.

| | Same origin | Separate backend |
| --- | --- | --- |
| Browser address | `https://skippit.gr` | `https://skippit.gr` |
| `SKIPPIT_PUBLIC_API_URL` / `SKIPPIT_PUBLIC_CHAT_URL` | empty | `https://api.skippit.gr` (both) |
| `/api`, `/authentication`, `/oauth`, `/chat` | edge forwards to Spring | browser calls Spring directly |

- Next has no `/api` routes of its own: `/api` always belongs to Spring.
- All backend calls go through `src/actions/backend-client.ts`. It applies the
  API origin, sends credentials, and adds `X-Skippit-Request: 1` to
  authentication mutations. It refuses absolute URLs, so the bearer token never
  goes to another host. Use plain `axios` for anything that is not Spring.
- Social callbacks (`/auth/login/{google,twitter}`, `/auth/link/{google,twitter}`)
  and email links stay on the canonical frontend origin in both arrangements.
  Register them on that hostname only. A provider redirect is accepted only in
  the browser tab that started it, within ten minutes.
- Serve the app from one canonical origin per environment. The edge redirects
  every alias (for example `www.skippit.gr`) with 301 before any page loads;
  aliases are not allowed origins.
- Frontend and backend versions deploy together: the backend rejects
  authentication requests without the new marker. Reload old tabs after deploying.
  In-progress social logins from before the deployment must be started again.
