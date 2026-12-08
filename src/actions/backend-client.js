import axios from 'axios';
import { getPublicConfig } from 'utils/public-config';
import { setupAuthenticationInterceptor } from 'auth/authentication-interceptor';

const SAFE_METHODS = ['get', 'head', 'options'];
const AUTHENTICATION_PATH = /^\/authentication(\/|$)/;

/**
 * The only HTTP client for Spring. Endpoint paths stay relative (`/api/...`); the configured
 * API origin is applied per request, so a changed runtime configuration needs no rebuild.
 * Absolute URLs are refused so the bearer token and cookies never leave for another host.
 * Use plain axios for anything that is not the backend.
 */
const backendClient = axios.create({ withCredentials: true, paramsSerializer: { indexes: null } });

// Axios runs request interceptors in reverse order: the address check below runs before authentication.
setupAuthenticationInterceptor(backendClient);

backendClient.interceptors.request.use(config => {
  const url = config.url ?? '';
  if (config.baseURL || !url.startsWith('/') || url.startsWith('//') || url.includes('\\')) {
    throw new Error(`Backend requests take a relative endpoint path, got "${url}"`);
  }
  config.baseURL = getPublicConfig().apiUrl || undefined;
  config.withCredentials = true;
  const method = (config.method ?? 'get').toLowerCase();
  if (!SAFE_METHODS.includes(method) && AUTHENTICATION_PATH.test(url)) {
    config.headers.set('X-Skippit-Request', '1');
  }
  return config;
});

export default backendClient;
