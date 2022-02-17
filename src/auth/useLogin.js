import qs from 'query-string';
import axios from 'axios';
import { useRouter } from 'next/router';
import AuthUtils from 'auth/AuthUtils';
import Backend from 'actions/Backend';
import ROUTES from 'utils/vars/routes';
import { OAuthClientId, OAuthClientSecret } from 'utils/env-vars';
import { loadingService } from 'components/general/loading';

export default function useLogin() {
  const router = useRouter();
  return (username, password) => {
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
    };
    const data = qs.stringify({
      grant_type: AuthUtils.GRANT_TYPE_PASSWORD,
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

        const { redirect, ...query } = router.query;
        router.push({ pathname: redirect ?? ROUTES.HOME, query });
      })
      .catch(err => { throw err; })
      .finally(() => loadingService.hide());
  }
}