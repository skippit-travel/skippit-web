import { getPublicConfig, readServiceOrigin } from 'utils/public-config';

export const getSiteUrl = () => readServiceOrigin('SKIPPIT_PUBLIC_SITE_URL', process.env.SKIPPIT_PUBLIC_SITE_URL);

export const getServerApiUrl = () => process.env.BACKEND_SKIPPIT_API_URL || getPublicConfig().apiUrl || 'http://localhost:8080';

export const getAppleTeamId = () => (process.env.SKIPPIT_APPLE_TEAM_ID ?? '').trim();

export const getAndroidFingerprints = () =>
  (process.env.SKIPPIT_ANDROID_CERT_SHA256 ?? '')
    .split(',')
    .map(fingerprint => fingerprint.trim())
    .filter(Boolean);
