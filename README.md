# skippit-web

Next.js frontend for Skippit, a marketplace for booking yachts and skippers.

| Repository | Contents |
| --- | --- |
| `skippit-back` | Spring Boot backend API |
| `skippit-web` (this one) | Next.js frontend |
| `skippit-hosting` | production media storage (MinIO) |

## Prerequisites

- Node.js 24
- Yarn 4.3.1 through Corepack: run `corepack enable` once, or prefix every command with
  `corepack yarn` if a global Yarn 1.x is installed
- For a working app: the backend running locally (see below)

## Development

1. Start the backend: follow **Quick start** in `../skippit-back/README.md`. It runs PostgreSQL,
   MinIO and Mailpit in Docker and Spring on `http://localhost:8080`.
   Or run `local-stack/stack up` here, which starts the backend's own local stack for you; see
   `local-stack/README.md`.
2. From this directory:

   ```bash
   cp -n .env.example .env.local
   corepack yarn install --immutable
   corepack yarn dev
   ```

3. Open `http://localhost:3000` and create an account through **Signup**. Emails land in Mailpit
   at `http://localhost:8025`.

Keep `SKIPPIT_PUBLIC_API_URL` and `SKIPPIT_PUBLIC_CHAT_URL` empty in `.env.local`. In development
Next forwards `/api`, `/authentication`, `/oauth` and `/chat` to `http://localhost:8080`,
including WebSockets and the SockJS fallback. `corepack yarn dev:turbo` does the same with
Turbopack. Always use `localhost`, never `127.0.0.1`: the browser treats them as different origins,
with separate cookies and login state.

Media URLs come straight from the local MinIO (`http://localhost:9000/skippit-media/...`).

Stop Next with Ctrl+C. Stop the backend and its services as its README describes.

## Checks

CI (`.github/workflows/ci.yml`) runs these on every pull request and before every workflow deploy. They
need no backend:

```bash
corepack yarn lint
corepack yarn typecheck
corepack yarn test
corepack yarn build
```

## Configuration

Public settings (service addresses, Facebook app id, Google keys, feature flags) are read by the
Next.js server from `SKIPPIT_*` environment variables and embedded in every page, so the same
build serves every environment. `.env.example` documents each variable. Everything there reaches
the browser: never put secrets in it.

Changing a value needs a server restart and a full page reload.

The image host allowlist (`images.remotePatterns` in `next.config.js`) is the one setting fixed at
build time. To serve media from a new host, add an entry and rebuild. For
`https://media.example.com/images/...`:

```js
{ protocol: 'https', hostname: 'media.example.com', pathname: '/images/**' }
```

The backend's `SKIPPIT_STORAGE_PUBLICURL` decides which media URLs the API returns.
`SKIPPIT_PUBLIC_MEDIA_URL` does not change the allowlist.

## Service routing

The same image supports two arrangements:

| | Same origin | Separate backend |
| --- | --- | --- |
| Browser address | `https://skippit.gr` | `https://skippit.gr` |
| `SKIPPIT_PUBLIC_API_URL`, `SKIPPIT_PUBLIC_CHAT_URL` | empty | `https://api.skippit.gr` (both) |
| `/api`, `/authentication`, `/oauth`, `/chat` | edge forwards them to Spring | browser calls Spring directly |

- Next has no `/api` routes of its own: `/api` always belongs to Spring.
- All backend calls go through `src/actions/backend-client.ts`. It applies the API origin, sends
  credentials and adds `X-Skippit-Request: 1` to authentication requests. It refuses absolute
  URLs, so the bearer token never goes to another host.
- The Next.js server also calls the backend, signed out, to render the public pages and
  `/sitemap.xml`. It uses `BACKEND_SKIPPIT_API_URL`, or else `SKIPPIT_PUBLIC_API_URL`: the
  same-origin arrangement has to set the first. When the backend is slow or down, the page is sent
  without its data and the browser loads it.
- Social callbacks (`/auth/login/{google,twitter}`, `/auth/link/{google,twitter}`) and email links
  stay on the frontend origin in both arrangements. Register them on that hostname only.
- Serve the app from one canonical origin per environment. The edge redirects every alias (for
  example `www.skippit.gr`) with a 301.
- Deploy frontend and backend versions together.

`../skippit-back/docs/routing-and-auth.md` is the reference for cookies, request protection, the
edge proxy contract and provider registrations.

## Mobile app links

On a phone with the Skippit app, links to the site open the app. The phone allows it because the
site serves two files that name the app:

| Address | Phone | Setting, empty answers 404 |
| --- | --- | --- |
| `/.well-known/apple-app-site-association` | iOS | `SKIPPIT_APPLE_TEAM_ID` |
| `/.well-known/assetlinks.json` | Android | `SKIPPIT_ANDROID_CERT_SHA256` |

`src/pages/.well-known/apple-app-site-association.tsx` lists the paths iOS opens in the app; Android
reads its list from the app. Keep both the same.

## Docker

```bash
docker build -t skippit-web .
docker run --name skippit-web -d --publish 127.0.0.1:3000:3000 --env-file web.env skippit-web
```

`web.env` holds the public settings (see `.env.example`). The image never contains an env file.
Alternatively, copy `.env.example` to `.env` and run `docker compose up -d --build`.

## Production

Production runs on [yeet](https://yeet.tourik.dev) as the container app `skippit-web`, defined in
`yeet/`, at `https://skippit.gr` and `https://www.skippit.gr`. Its public settings are in
`yeet/compose.yml`; it has no secrets. The backend and media apps are described in
`../skippit-back/docs/operations.md`.

To deploy, run the **Deploy to yeet** workflow from the repository's Actions tab. It runs
CI on the chosen branch and stops if a check fails. Then it builds the image and runs `yeet deploy`
with the `YEET_TOKEN` repository secret. To deploy without the checks, from a computer logged in
with `yeet login`:

```bash
cd yeet
docker compose build
yeet deploy
```

`yeet rollback` starts the previous deploy's image again.

## More

- `AGENTS.md`: code layout, conventions and checks, for contributors and coding agents
