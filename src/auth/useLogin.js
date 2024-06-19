import axios from 'axios';
import Globals from 'utils/Globals';
import Backend from 'actions/Backend';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { getRedirect } from 'utils/helpers/router-helpers';
import { loadingService } from 'components/general/loading';

export default function useLogin() {
  const router = useRouter();
  return (username, password) => {
    const data = {
      grant_type: Globals.GRANT_TYPE_CLIENT_CREDENTIALS,
      username,
      password,
      scope: 'token idtoken',
    };

    loadingService.show();

    return axios.post(Backend.AUTHENTICATION_TOKEN.url, data)
      .then(res => {
        const { redirect, ...query } = router.query;
        router.replace(getRedirect(router.query, ROUTES.HOME))
      })
      .catch(err => { throw err; })
      .finally(() => loadingService.hide());
  }
}