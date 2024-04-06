import axios from 'axios';
import Globals from 'utils/Globals';
import AuthUtils from 'auth/AuthUtils';
import AuthResponse from 'auth/AuthResponse';
import { checkAndRefreshToken } from 'auth/auth-actions';
import { getInterceptorData } from 'utils/axios-utils';

export function setupAuthenticationInterceptor() {
  /**
   * Request interceptor
   */
  axios.interceptors.request.use( async config => {

    if (config?.data?.grant_type === Globals.GRANT_TYPE_REFRESH_TOKEN) return config;

    const access_token = await checkAndRefreshToken();
    if (access_token) {
      // Setup authorization header
      config.headers.Authorization = `Bearer ${access_token}`;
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
          AuthUtils.logout();
          return;
        }
        else if (AuthResponse.REFRESH_TOKEN_COOKIE_NOT_PRESENT === err.response.data?.error) {
          AuthUtils.refreshPromise = null;
          AuthUtils.logout();
          return;
        }
        else if (AuthResponse.REFRESH_TOKEN_EXPIRED === err.response.data?.error) {
          AuthUtils.refreshPromise = null;
          AuthUtils.logout();
          return;
        }

        AuthUtils.refreshPromise = null;
        AuthUtils.logout();
        return;
      }

      return Promise.reject(err);
    }
  );
}
