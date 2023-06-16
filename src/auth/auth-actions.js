import axios from 'axios';
import { AuthUtils } from 'auth';
import Globals from 'utils/Globals';
import { ajaxService, Backend } from 'actions';

export function refreshToken(shouldLoadId = true) {

  const scopes = ["token"];
  if (shouldLoadId) scopes.push("idtoken");

  const data = {
    grant_type: Globals.GRANT_TYPE_REFRESH_TOKEN,
    scope: scopes.join(" "),
  };

  AuthUtils.refreshPromise = axios.post(Backend.AUTHENTICATION_REFRESH.url, data)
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
