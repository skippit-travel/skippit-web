# Open email and web links in the mobile app

## Goal

A link to the website, in an email or on the web, opens the Skippit mobile app on a phone
that has it. iOS calls these universal links and Android calls them app links. Both work only when
the website proves that it owns the app, through a file under `/.well-known/`.

## Files

| Address | Read by | Says |
| --- | --- | --- |
| `/.well-known/apple-app-site-association` | iOS | the app `<team id>.gr.skippit.app` opens the paths below |
| `/.well-known/assetlinks.json` | Android | the app `gr.skippit.app`, signed with one of these certificates, opens the site's links |

Both answer 200 with `Content-Type: application/json` and no redirect. Android reads the paths from
the app itself, so only the Apple file lists them.

## Paths the app opens

`/auth/verify/*`, `/auth/forgot/change`, `/trips`, `/trips/*`, `/messages`, `/messages/*`,
`/business/bookings/*`, `/business/messages`, `/business/messages/*`, `/profiles/*`, `/yachts/*`. Each opens the app under `/el`, the site in Greek, too.

The mobile app uses the same list. Everything else stays in the browser, in particular the social
login callbacks (`/auth/login/*`, `/auth/link/*`), `/payments/*`, `/book/*`, `/newsletter/*`,
`/legal/*` and `/admin/*`.

## Settings

The store accounts do not exist yet, so both values come from the server's environment, like the
other public settings. They are public.

- `SKIPPIT_APPLE_TEAM_ID`: the Apple Developer team id.
- `SKIPPIT_ANDROID_CERT_SHA256`: the SHA-256 fingerprints of the Android signing certificates,
  separated by commas: Google Play's signing key, then the upload key.

While a value is empty, its file answers 404.

## Work

1. Add a verify recipe for the two files, and see it fail.
2. Add one page per file under `src/pages/.well-known/`, written like `robots.txt.tsx`.
   TypeScript's `**` skips folders whose name starts with a dot, so `tsconfig.json` names the folder.
3. Document the settings in `.env.example`, `README.md` and `yeet/compose.yml`.

## Verification

- The verify recipe on the production build: each file with its value set (status, headers, exact
  JSON, no redirect) and with it empty (404).
- The same requests on `next dev`.
- Lint, type check, the existing tests and the production build.
