import axios from 'axios';
import qs from 'query-string';
import { AuthUtils } from 'auth';
import AuthStatus from 'auth/AuthStatus';
import { ajaxService, Backend } from 'actions';
import { OAuthClientId, OAuthClientSecret } from 'utils/env-vars';

export function refreshToken(shouldLoadId) {
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
  };
  const data = qs.stringify({
    grant_type: AuthUtils.GRANT_TYPE_REFRESH_TOKEN,
    client_id: OAuthClientId,
    client_secret: OAuthClientSecret,
    scope: 'token idtoken',
  });
  return axios.post(Backend.TOKEN.url, data, { headers })
    .then(res => AuthUtils.load(res.data, { shouldLoadId }))
    .catch(() => AuthUtils.logout(AuthStatus.EXPIRED));
}

//
// Social Authentication
//
export function facebookLogin(data, context = 'login') {
  return ajaxService.post(Backend.OAUTH_FACEBOOK, data, { params: context })
    .then(res => {
      AuthUtils.load(res.data);
      return res;
    });
}
export function twitterLogin(data, context = 'login') {
  return ajaxService.post(Backend.OAUTH_TWITTER, data, { params: context })
    .then(res => {
      AuthUtils.load(res.data);
      return res;
    });
}
export function googleLogin(data, context = 'login') {
  return ajaxService.post(Backend.OAUTH_GOOGLE, data, { params: context })
    .then(res => {
      AuthUtils.load(res.data);
      return res;
    });
}
