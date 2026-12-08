import AuthUtils from 'auth/AuthUtils';
import Globals from 'utils/Globals';
import { ajaxService, Backend } from 'actions';
import backendClient from 'actions/backend-client';

//
// Refresh Token
//
// One refresh runs at a time; concurrent callers share its promise. It resolves with the new
// access token, or null when no new token was obtained. A logout while it is in flight
// makes the result stale: it is discarded instead of restoring the session.
//
export function refreshToken(shouldLoadId = true) {
  if (AuthUtils.refreshPromise) return AuthUtils.refreshPromise;

  const scopes = ["token"];
  if (shouldLoadId) scopes.push("idtoken");

  const data = {
    grant_type: Globals.GRANT_TYPE_REFRESH_TOKEN,
    scope: scopes.join(" "),
  };

  const session = AuthUtils.session;
  // Cleared before the auth state changes, so re-rendered consumers never see a settled refresh as pending.
  const settle = () => {
    if (AuthUtils.refreshPromise === promise) AuthUtils.refreshPromise = null;
  };
  const promise = backendClient.post(Backend.AUTHENTICATION_REFRESH.url, data, { skipAuthRefresh: true })
    .then(res => {
      settle();
      if (session !== AuthUtils.session) return null;
      AuthUtils.load(res.data);
      return res.data.access_token;
    })
    .catch(err => {
      settle();
      // Spring refused the token (4xx: no cookie, unknown or expired token): not logged in. When it
      // is unreachable (network error, or a proxy's 5xx) an existing session is kept for a later
      // retry, while a first restoration settles as logged out.
      const refused = err.response?.status < 500;
      if (session === AuthUtils.session && (refused || !AuthUtils.service?.accessToken)) AuthUtils.logout();
      return null;
    });
  AuthUtils.refreshPromise = promise;
  return promise;
}

export async function checkAndRefreshToken() {
  // If there is no access token return;
  if (!AuthUtils.service?.accessToken) return null;

  // If access_token is not expired, just return it
  if (!AuthUtils.isTokenExpired()) return AuthUtils.service.accessToken;

  return refreshToken(false);
}

/**
 * A valid access token, or null when logged out. Waits for a pending restoration or refresh
 * first. Restoration starts in an effect of the App component, after the effects of its
 * children: a synchronous caller in a child effect must wait for `initialized`. The request
 * interceptor needs no wait, because axios runs it in a microtask after the effect flush.
 */
export async function getAccessToken() {
  if (AuthUtils.refreshPromise) await AuthUtils.refreshPromise;
  return checkAndRefreshToken();
}

//
// Social Authentication
//
export function facebookLogin(data, context = 'login') {
  return ajaxService.post(Backend.AUTHENTICATION_FACEBOOK, data, { params: context });
}
export function twitterLogin(data, context = 'login') {
  return ajaxService.post(Backend.AUTHENTICATION_TWITTER, data, { params: context });
}
export function googleLogin(data, context = 'login') {
  return ajaxService.post(Backend.AUTHENTICATION_GOOGLE, data, { params: context });
}
