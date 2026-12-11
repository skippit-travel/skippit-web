import { getPublicConfig, readServiceOrigin } from 'utils/public-config';

export const getSiteUrl = () => readServiceOrigin('SKIPPIT_PUBLIC_SITE_URL', process.env.SKIPPIT_PUBLIC_SITE_URL);

export const getServerApiUrl = () => process.env.BACKEND_SKIPPIT_API_URL || getPublicConfig().apiUrl || 'http://localhost:8080';
