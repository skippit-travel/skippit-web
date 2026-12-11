import { getPublicConfig } from 'utils/public-config';

const BRAINTREE = ['https://*.braintreegateway.com', 'https://*.braintree-api.com'];
const GOOGLE = ['https://*.google.com', 'https://*.googleapis.com', 'https://*.gstatic.com'];
const GOOGLE_ANALYTICS = ['https://*.google-analytics.com', 'https://*.googletagmanager.com'];
const FACEBOOK = ['https://*.facebook.com', 'https://*.facebook.net'];

export default function getContentSecurityPolicy(nonce: string) {
  const { apiUrl, chatUrl } = getPublicConfig();
  const directives = {
    'default-src': ["'self'"],
    // Browsers that know strict-dynamic ignore 'self' and https:, which only let older ones load the same scripts
    'script-src': ["'self'", 'https:', `'nonce-${nonce}'`, "'strict-dynamic'"],
    'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://assets.braintreegateway.com'],
    'font-src': ["'self'", 'https://fonts.gstatic.com'],
    'img-src': ["'self'", 'blob:', 'data:', 'https:', 'http://localhost:*'],
    'connect-src': ["'self'", apiUrl, chatUrl, chatUrl.replace(/^http/, 'ws'), ...BRAINTREE, ...GOOGLE, ...GOOGLE_ANALYTICS, ...FACEBOOK],
    'frame-src': ["'self'", 'https://assets.braintreegateway.com', 'https://*.google.com', 'https://*.facebook.com'],
    'worker-src': ["'self'", 'blob:'],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'self'"],
  };
  if (process.env.NODE_ENV === 'development') directives['script-src'].push("'unsafe-eval'");
  return Object.entries(directives)
    .map(([name, sources]) => [name, ...new Set(sources.filter(Boolean))].join(' '))
    .join('; ');
}
