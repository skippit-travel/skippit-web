import axios from 'axios';
import Globals from 'utils/Globals';
import AuthStatus from 'auth/AuthStatus';
import AuthResponse from 'auth/AuthResponse';
import { AuthUtils, refreshToken } from './index';
import { getInterceptorData } from 'utils/axios-utils';

async function handleRefreshTokenResponse(config) {
  const token = (await AuthUtils.refreshPromise)?.data;

  // Load the new token
  AuthUtils.load(token);

  // Setup authorization header
  if (!!token) config.headers.Authorization = `Bearer ${token}`;

  // Delete refresh promise
  AuthUtils.refreshPromise = null;
}

export function setupAuthenticationInterceptor() {
  /**
   * Request interceptor
   */
  axios.interceptors.request.use( async config => {

    if (config?.data?.grant_type === Globals.GRANT_TYPE_REFRESH_TOKEN) return config;

    // If there is an access_token present and is not expired,
    // set Authorization header
    if (!!AuthUtils.service?.accessToken && !AuthUtils.isTokenExpired()) {
      config.headers.Authorization = `Bearer ${AuthUtils.service.accessToken}`;
    }
    // If there is no pending refresh promise and there is an existing access token but is expired,
    // use refresh_token to get a new one
    else if (!AuthUtils.refreshPromise && !!AuthUtils.service?.accessToken && AuthUtils.isTokenExpired()) {
      AuthUtils.refreshPromise = refreshToken(false);
      await handleRefreshTokenResponse(config);
    }
    // If there is a pending refresh promise wait for it to resolve
    else if (AuthUtils.refreshPromise) {
      await handleRefreshTokenResponse(config);
    }

    return config;
  });

  /**
   * Response interceptor
   */
  axios.interceptors.response.use(
    res => {
      const { token_type, access_token, id_token } = res?.data ?? {};

      if (Globals.TOKEN_TYPE_BEARER === token_type) {
        AuthUtils.load({ access_token, id_token });
        AuthUtils.refreshPromise = null;
      }
      return res;
    },
    async err => {
      const data = getInterceptorData(err?.config);

      if (Globals.GRANT_TYPE_REFRESH_TOKEN === data.grant_type) {
        if (AuthResponse.REFRESH_TOKEN_NOT_FOUND === err.response.data?.error) {
          AuthUtils.refreshPromise = null;
          AuthUtils.logout(AuthStatus.SIGNED_OUT);
          return;
        }
        else if (AuthResponse.REFRESH_TOKEN_COOKIE_NOT_PRESENT === err.response.data?.error) {
          AuthUtils.refreshPromise = null;
          AuthUtils.logout(AuthStatus.NOT_AUTHENTICATED);
          return;
        }
        else if (AuthResponse.REFRESH_TOKEN_EXPIRED === err.response.data?.error) {
          AuthUtils.refreshPromise = null;
          AuthUtils.logout(AuthStatus.EXPIRED);
          return;
        }

        AuthUtils.refreshPromise = null;
        AuthUtils.logout(AuthStatus.NOT_AUTHENTICATED);
        return;
      }

      return Promise.reject(err);
    }
  );
}
