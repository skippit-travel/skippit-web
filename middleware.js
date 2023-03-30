import createIntlMiddleware from 'next-intl/middleware';

export default createIntlMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'el'],

  // If this locale is matched, pathnames work without a prefix (e.g. `/about`)
  defaultLocale: 'en'
});

// export default createIntlMiddleware({
//   locales: ['en', 'de'],
//   defaultLocale: 'en',
//
//   routing: {
//     type: 'domain',
//     domains: [
//       {
//         domain: 'en.example.com',
//         locale: 'en'
//       },
//       {
//         domain: 'de.example.com',
//         locale: 'de'
//       }
//     ]
//   }
// });

export const config = {
  // Skip all paths that aren't pages that you'd like to internationalize
  matcher: ['/((?!api|_next|favicon.ico|assets).*)']
};