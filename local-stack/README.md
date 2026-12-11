# Local stack

`local-stack/stack` starts everything the frontend needs on this machine: the backend's own local stack (Spring,
PostgreSQL, MinIO, Mailpit and fakes of its outside APIs), isolated from every other stack. Developers run
`corepack yarn dev` against it; agents also run the frontend in a container, with any number of stacks at once.

Built with create-project-local-stack version 19.

## Commands

| Command | What it does |
| --- | --- |
| `local-stack/stack up` | Start the stack named after the current branch, or update it, including its backend stack. The frontend runs on your machine. |
| `up --app` | Also run the frontend in a container, built from the current working tree. |
| `up --stubs` | Switch off every browser API (Maps, Analytics, Facebook) and use every fake of the backend stack, even one you set to `real`. |
| `up --mode <switch>=<mode>` | Pick one switch's mode, such as `--mode maps=real`. |
| `up --name <name>` | Start a stack with another name. It gets free ports from the system. |
| `up --use backend=<folder>` | Use the backend clone in `<folder>` for this one `up`, instead of the clone next to this repo. |
| `local-stack/stack attach <stack>` | Like `up`, but use a backend stack that already runs, such as `skippit-main`, instead of starting one. |
| `local-stack/stack down` | Stop the containers and keep their data and ports, the backend stack's too. Deletes the stack file until the next `up`. |
| `local-stack/stack destroy` | Remove the stack and its backend stack: containers, volumes, built images and their files. |
| `local-stack/stack status` | Show the stack's modes, ports, containers and backend stack. |
| `local-stack/stack env` | Print the stack file: every port, address and value. |
| `local-stack/stack compose -- <args>` | Run `docker compose` on the stack, such as `compose -- logs -f app`. |

Every command takes `--name`; without it, the stack is the one named after the current branch.

## Run the app on your machine

1. Run `local-stack/stack up`. It starts the backend stack from the `skippit-backend` clone next to this repo (Spring
   in a container), writes `local-stack/.stack-<branch>.env` and links `local-stack/.stack.env` to it.
2. Run `corepack yarn install --immutable` once, then `corepack yarn dev` (or `dev:turbo`), from the terminal or as
   the `dev` script in your IDE. It reads `local-stack/.stack.env`, prints one line at startup naming the stack and
   backend stack it uses, listens on `WEB_PORT` and forwards `/api`, `/authentication`, `/oauth` and `/chat` to the
   backend stack.
3. Open `SKIPPIT_WEB_URL` (`http://localhost:3000` on the usual port). Emails the backend sends land in Mailpit at
   `BACKEND_SKIPPIT_MAIL_UI_URL`, and their links point to this frontend. `local-stack/stack env` prints both.

Without a running stack, `corepack yarn dev` prints `local-stack/.stack.env not found. Continuing without it.` and
uses its committed settings: port 3000 and the backend on `http://localhost:8080`, as before. Values in `.env.local`
still apply then; with a stack, the stack's values win over them. The tests need no stack: they are unit tests that use no services.

To use a backend you already run from a `skippit-backend` checkout, such as its own stack and Spring in your IDE:
start that stack with `local-stack/stack up` there, then run `local-stack/stack attach <stack>` here with the name
that `up` printed, such as `skippit-main`, and start `corepack yarn dev`. Emails then link to that backend's frontend
address, `localhost:3000` by default. `local-stack/stack down` here stops using it and leaves it running.

To run a second copy at once, add a git worktree and run `local-stack/stack up` in it. Its stack starts its own
backend stack. The frontend on your machine is the only thing this stack runs in host mode, and the script does not
check ports that only it listens on, so the second worktree's stack also gets port 3000 and its `corepack yarn dev`
stops with "port 3000 is in use" while the first one runs. Run the second copy with `local-stack/stack up --app`
instead, which runs it in a container on a free port.

## Services

| Service | What it runs |
| --- | --- |
| `app` | The frontend from the repo `Dockerfile`, a production build (only with `--app`). The browser calls the backend stack directly at `BACKEND_SKIPPIT_API_URL`. |
| `backend-forward` | Passes `localhost:<API port>` and `localhost:<MinIO port>` inside the `app` container on to the backend stack, so Next can render public pages and its image optimizer can fetch uploaded photos (only with `--app`). |
| backend stack | `skippit-travel/skippit-backend`'s local stack, started with `--app` and `--mode web=given`, so its emails and social-login redirects point to this frontend. |

## Switches

The browser APIs are shared: agents never turn them on without permission. A real mode reads its key from your shell
environment, and `up` stops and names it when it is missing.

| Switch | Modes | Default | Shared | What the fake does not cover |
| --- | --- | --- | --- | --- |
| `app` | `host`, `container` | `host` | no | |
| `backend` | `stack` | `stack` | no | |
| `maps` | `stub`, `real` (`SKIPPIT_GOOGLE_MAPS_API_KEY`) | `stub` | yes | The fake is an empty key: maps do not render. The browser still loads the Maps script, which is free without a key. |
| `analytics` | `stub`, `real` (`SKIPPIT_GOOGLE_ANALYTICS_ID`) | `stub` | yes | The fake is an empty id: no tracking script loads. |
| `facebook` | `stub`, `real` (dev app id `924575568367239`; also sets the backend stack's `facebook` to `real`) | `stub` | yes | The fake is an empty app id: Facebook login fails. The browser still loads the Facebook SDK script. |

The backend stack's fakes cover its outside APIs; its README lists what they do not cover. Its Braintree fake returns
a client token the browser's payment drop-in cannot use.

The image build needs internet for: Docker Hub (`node:24-alpine` and `alpine/socat`), the Alpine package mirror
(`apk add libc6-compat`), `repo.yarnpkg.com` (Yarn through Corepack) and `registry.yarnpkg.com` (the dependencies).
The backend stack's README lists what its own images need.

## Needs

| Repository | Values used |
| --- | --- |
| `skippit-travel/skippit-backend` | `SKIPPIT_API_URL` (API and chat), `SKIPPIT_MEDIA_URL` (uploaded media), `SKIPPIT_MAIL_UI_URL` (Mailpit) |

Its clone sits next to this repo's clone, or is named for one run with `up --use backend=<folder>`. `attach` uses a
stack of it that already runs, in any checkout.

## Provides

| Value | What it is |
| --- | --- |
| `SKIPPIT_WEB_URL` | The frontend's address on this machine. |

## Decisions

- 2026-12-09: The backend's `dev` profile reads the frontend address from a setting, and this stack starts the backend stack with `--mode web=given`, so emails and social-login redirects point to this stack's frontend.
- 2026-12-09: Maps, Analytics and Facebook login are shared and off (empty key or id) by default for everyone; `--mode <switch>=real` reads the key from the shell. Real modes were not proved when the stack was built.
- 2026-12-09: Next's image optimizer accepts `http://localhost` on any port for `/skippit-media/**`, in every build, so stacks on spare ports show uploaded photos.
- 2026-12-09: The `dev` and `dev:turbo` scripts load `local-stack/.stack.env` with Node's `--env-file-if-exists`, because `next dev` takes its port before it reads `next.config.js`.
- 2026-12-09: The backend switch has only the `stack` mode: running without a stack, or `attach`, covers a backend you run yourself.
