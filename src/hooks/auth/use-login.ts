import Globals from 'utils/globals';
import api from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { getRedirect } from 'utils/helpers/router-helpers';
import useI18n from 'i18n/use-i18n';
import saveLanguage from 'actions/save-language';
import { trackLoading } from 'components/general/loading/loading-store';

export default function useLogin() {
  const router = useRouter();
  const { locale } = useI18n();
  return (username: string, password: string) => {
    const data = {
      grant_type: Globals.GRANT_TYPE_CLIENT_CREDENTIALS,
      username,
      password,
      scope: 'token idtoken',
    };

    return trackLoading(api.post(paths.authToken, data, { skipAuthRefresh: true }))
      .then(() => {
        saveLanguage(locale);
        return router.replace(getRedirect(router.query, ROUTES.HOME));
      });
  };
}
