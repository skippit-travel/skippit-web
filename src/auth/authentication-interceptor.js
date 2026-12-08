import Globals from 'utils/Globals';
import AuthUtils from 'auth/AuthUtils';
import Backend from 'actions/Backend';
import { getAccessToken } from 'auth/auth-actions';

/**
 * Adds the bearer token to backend requests, waiting for a pending restoration or refresh and
 * refreshing an expired token first, and loads tokens returned by login responses. Requests marked `skipAuthRefresh` (login, register,
 * refresh, revoke) never wait for or trigger a refresh.
 */
export function setupAuthenticationInterceptor(client) {
  client.interceptors.request.use(async config => {
    if (config.skipAuthRefresh) return config;

    const access_token = await getAccessToken();
    if (access_token) {
      config.headers.Authorization = `Bearer ${access_token}`;
    }
    return config;
  });

  client.interceptors.response.use(res => {
    const { token_type, access_token, id_token } = res?.data ?? {};
    // Refresh responses are loaded by refreshToken, which discards results that arrive after a logout.
    if (Globals.TOKEN_TYPE_BEARER === token_type && res.config?.url !== Backend.AUTHENTICATION_REFRESH.url) {
      // A login replaces the session: a startup refresh still in flight must not log it out.
      AuthUtils.newSession();
      AuthUtils.load({ access_token, id_token });
    }
    return res;
  });
}
