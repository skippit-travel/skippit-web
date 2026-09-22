/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  sassOptions: {
    // implementation: 'sass-embedded',
    additionalData: `@use "src/styles/breakpoints" as *;`,
  },
  experimental: {
    reactCompiler: true,
  },
  images: {
    // Add the chosen public storage hosts here before building the image.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'local.skippit.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'skippitravel.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'stg.skippitravel.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'skippit.gr',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'stg.skippit.gr',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'ws.nausys.com',
        pathname: '**',
      },
    ],
  },
};

module.exports = nextConfig;
