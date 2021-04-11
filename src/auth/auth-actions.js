import axios from 'axios';
import qs from 'query-string';
import { AuthUtils } from 'auth';
import { ajaxService, Backend } from 'actions';
import { OAuthClientId, OAuthClientSecret } from 'utils/env-vars';
import { loadingService } from 'components/general/loading';

const GRANT_TYPE_PASSWORD = 'password';
const GRANT_TYPE_REFRESH_TOKEN = 'refresh_token';

export function register(data) {
  loadingService.show();
  return axios.post(Backend.REGISTER.url, data)
    .then(res => {
      AuthUtils.load(res.data);
      return res;
    })
    .catch(err => { throw err; })
    .finally(() => loadingService.hide());
}

export function accessToken(username, password) {
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
  };
  const data = qs.stringify({
    grant_type: GRANT_TYPE_PASSWORD,
    client_id: OAuthClientId,
    client_secret: OAuthClientSecret,
    username,
    password,
    scope: 'token idtoken',
  });
  loadingService.show();
  return axios.post(Backend.TOKEN.url, data, { headers })
    .then(res => {
      AuthUtils.load(res.data);
      return res;
    })
    .catch(err => { throw err; })
    .finally(() => loadingService.hide());
}

export function refreshToken(shouldLoadId) {
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
  };
  const data = qs.stringify({
    grant_type: GRANT_TYPE_REFRESH_TOKEN,
    client_id: OAuthClientId,
    client_secret: OAuthClientSecret,
    scope: 'token idtoken',
  });
  return axios.post(Backend.TOKEN.url, data, { headers })
    .then(res => AuthUtils.load(res.data, { shouldLoadId }))
    .catch(() => AuthUtils.logout());
}

export function logout() {
  // First logout locally to remove bearer token from axios headers
  AuthUtils.logout();
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
  };
  return axios.post(Backend.TOKEN_REVOKE.url, null, { headers })
    .then(() => AuthUtils.logout());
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
