/**
 * Public runtime configuration.
 *
 * Deployment-dependent settings the browser needs. The Next.js server reads
 * them from environment variables on every request (see pages/_app.tsx) and
 * embeds them in the page, so one image serves every environment. Only values
 * safe to expose publicly belong here; never add server secrets.
 *
 * Address values are origins without a trailing slash. An empty string means
 * "same origin as the page" (relative paths through a reverse proxy). An empty
 * chat address does not inherit the API address.
 */
export type PublicConfig = {
  apiUrl: string;
  chatUrl: string;
  mediaUrl: string;
  facebookAppId: string;
  facebookApiVersion: string;
  facebookSdkLanguage: string;
  googleAnalyticsId: string;
  googleMapsApiKey: string;
  homeLandingPageMode: boolean;
};

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '');

/**
 * Validates a service origin: HTTPS, or HTTP on localhost for development. Paths,
 * queries, fragments, credentials and ws(s) schemes are rejected, so existing endpoint
 * paths can be appended at request time. Empty stays empty (the page origin).
 */
export function readServiceOrigin(name: string, value = ''): string {
  if (!value) return '';
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${name} must be an absolute origin such as https://api.example.com, got "${value}"`);
  }
  const secure = url.protocol === 'https:';
  const localHttp = url.protocol === 'http:' && url.hostname === 'localhost';
  if ((!secure && !localHttp) || url.username || url.password || url.pathname !== '/' || url.search || url.hash
    || value.includes('?') || value.includes('#') || !/^https?:\/\/[^/\\]/i.test(value)) {
    throw new Error(`${name} must be an HTTPS origin (HTTP only for localhost) without path, query or credentials, got "${value}"`);
  }
  return url.origin;
}

/** Server side only: build the configuration from the process environment. */
export function readPublicConfigFromEnv(env: NodeJS.ProcessEnv = process.env): PublicConfig {
  return {
    apiUrl: readServiceOrigin('SKIPPIT_PUBLIC_API_URL', env.SKIPPIT_PUBLIC_API_URL),
    chatUrl: readServiceOrigin('SKIPPIT_PUBLIC_CHAT_URL', env.SKIPPIT_PUBLIC_CHAT_URL),
    mediaUrl: trimTrailingSlash(env.SKIPPIT_PUBLIC_MEDIA_URL ?? ''),
    facebookAppId: env.SKIPPIT_FACEBOOK_APP_ID ?? '',
    facebookApiVersion: env.SKIPPIT_FACEBOOK_API_VERSION ?? 'v10.0',
    facebookSdkLanguage: env.SKIPPIT_FACEBOOK_SDK_LANGUAGE ?? 'en_US',
    googleAnalyticsId: env.SKIPPIT_GOOGLE_ANALYTICS_ID ?? '',
    googleMapsApiKey: env.SKIPPIT_GOOGLE_MAPS_API_KEY ?? '',
    homeLandingPageMode: env.SKIPPIT_HOME_LANDING_PAGE_MODE === 'true',
  };
}

let browserConfig: PublicConfig | undefined;

/** Called by the App component before any consumer runs in the browser. */
export function setPublicConfig(config: PublicConfig) {
  browserConfig = config;
}

export function getPublicConfig(): PublicConfig {
  if (typeof window === 'undefined') return readPublicConfigFromEnv();
  if (!browserConfig) throw new Error('Public runtime configuration has not been loaded');
  return browserConfig;
}
