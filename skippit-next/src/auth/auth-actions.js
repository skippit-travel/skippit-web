import axios from 'axios';
import qs from 'query-string';
import { AuthUtils } from 'auth';
import { loadingService } from 'components/general/loading';
import { OAuthClientId, OAuthClientSecret } from 'utils/env-vars';

const GRANT_TYPE_PASSWORD = 'password';
const GRANT_TYPE_REFRESH_TOKEN = 'refresh_token';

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
  return axios.post('/oauth/token', data, { headers })
    .then(res => AuthUtils.load(res.data))
    .catch(err => console.log(err))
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
  return axios.post('/oauth/token', data, { headers })
    .then(res => AuthUtils.load(res.data, { shouldLoadId }))
    .catch(() => AuthUtils.logout());
}

export function logout() {
  // First logout locally to remove bearer token from axios headers
  AuthUtils.logout();
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
  };
  return axios.post('/oauth/token/revoke', null, { headers })
    .then(() => AuthUtils.logout());
}
