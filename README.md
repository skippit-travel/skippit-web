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
every environment; nothing is baked in at build time.

`.env.example` documents every variable. For development copy it to
`.env.local` (gitignored) and fill in the values. Changing a value requires a
server restart and a full page reload in the browser.


# Development

Run the development server:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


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
