import Globals from 'utils/Globals';
import api from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { getRedirect } from 'utils/helpers/router-helpers';
import { trackLoading } from 'components/general/loading/loading-store';

export default function useLogin() {
  const router = useRouter();
  return (username: string, password: string) => {
    const data = {
      grant_type: Globals.GRANT_TYPE_CLIENT_CREDENTIALS,
      username,
      password,
      scope: 'token idtoken',
    };

    return trackLoading(api.post(paths.authToken, data, { skipAuthRefresh: true }))
      .then(() => router.replace(getRedirect(router.query, ROUTES.HOME)));
  };
}
