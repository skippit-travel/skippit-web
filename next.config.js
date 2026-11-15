const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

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
        protocol: 'http',
        hostname: 'localhost',
        port: '9000',
        pathname: '/skippit-media/**',
      },
      {
        protocol: 'http',
        hostname: '192.168.56.1',
        port: '9000',
        pathname: '/skippit-media/**',
      },
      {
        protocol: 'https',
        hostname: 'skippit-test-media.yeet.tourik.dev',
        pathname: '/skippit-media/**',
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

module.exports = phase => ({
  ...nextConfig,
  ...(phase === PHASE_DEVELOPMENT_SERVER && {
    async rewrites() {
      return ['/api', '/authentication', '/oauth', '/chat'].map(path => ({
        source: `${path}/:path*`,
        destination: `http://localhost:8080${path}/:path*`,
      }));
    },
  }),
});
