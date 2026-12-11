const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  devIndicators: false,
  poweredByHeader: false,
  i18n: {
    locales: ['en', 'el'],
    defaultLocale: 'en',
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
        pathname: '/skippit-media/**',
      },
      {
        protocol: 'https',
        hostname: 'media.skippit.gr',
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
  async headers() {
    return [
      {
        source: '/:path*',
        // without this the headers skip files that have no language, such as images
        locale: false,
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

const backendUrl = process.env.BACKEND_SKIPPIT_API_URL || 'http://localhost:8080';

module.exports = phase => {
  // next dev loads this file once in its CLI process and several times in its server worker
  if (phase === PHASE_DEVELOPMENT_SERVER && process.env.LOCAL_STACK_SUMMARY && !process.env.NEXT_PRIVATE_WORKER) {
    console.log(process.env.LOCAL_STACK_SUMMARY);
  }
  return {
    ...nextConfig,
    ...(phase === PHASE_DEVELOPMENT_SERVER && {
      async rewrites() {
        return ['/api', '/authentication', '/oauth', '/chat'].map(path => ({
          source: `${path}/:path*`,
          destination: `${backendUrl}${path}/:path*`,
        }));
      },
    }),
  };
};
