# Content

- [Install Dependencies](#install-dependencies)
- [Development](#development)
- [Build & Deploy](#build--deploy)
  - [Build with Docker](#build-with-docker)
  - [Deploy with Docker](#deploy-with-docker)


# Install Dependencies
```bash
yarn
```


# Development

Run the development server:

```bash
yarn dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


# Build & Deploy

## Build With Docker

Build Staging

```bash
docker compose build staging
```

Build Production

```bash
docker compose build production
```

Up for staging

```bash
docker compose up staging -d
```

Build Production

```bash
docker compose up production -d
```

Down staging

```bash
docker compose --profile staging down
```

Down production

```bash
docker compose --profile staging down
```

## Deploy with Docker

Staging

```bash
docker run --name skippit-web-staging -d --publish 3001:3000 skippit/web-staging:latest
```

Production

```bash
docker run --name skippit-web-production -d --publish 3000:3000 skippit/web-production:latest
```


## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!