import axios from 'axios';
import { AuthUtils } from 'auth';
import Globals from 'utils/Globals';
import { ajaxService, Backend } from 'actions';

//
// Refresh Token
//
export function refreshToken(shouldLoadId = true) {

  const scopes = ["token"];
  if (shouldLoadId) scopes.push("idtoken");

  const data = {
    grant_type: Globals.GRANT_TYPE_REFRESH_TOKEN,
    scope: scopes.join(" "),
  };

  AuthUtils.refreshPromise = axios.post(Backend.AUTHENTICATION_REFRESH.url, data)
}

export async function checkAndRefreshToken() {
  // If there is no access token return;
  if (!AuthUtils.service?.accessToken) return;

  // If access_token is not expired, just return it
  if (!AuthUtils.isTokenExpired()) return AuthUtils.service.accessToken;

  // If there is no pending refresh promise and token is expired,
  // use refresh_token to get a new one
  if (!AuthUtils.refreshPromise && AuthUtils.isTokenExpired()) {
    refreshToken(false);
  }

  // Wait for refresh promise to resolve
  const token = (await AuthUtils.refreshPromise)?.data;

  // Delete refresh promise
  AuthUtils.refreshPromise = null;

  // Load the new token
  AuthUtils.load(token);

  return token.access_token;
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
