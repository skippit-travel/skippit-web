import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import { useContext } from 'react';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { PrivatePageContext } from 'auth/private-page';
import { clearSkipRedirect, logout } from 'auth/auth-store';
import { paths } from 'actions/paths';
import { useNotification } from 'components/general/notification';

export default function useLogout() {
  const { t } = useI18n();
  const router = useRouter();
  const isPrivatePage = useContext(PrivatePageContext);
  const { enqueueNotification } = useNotification();
  return async () => {
    // First logout locally: this drops the access token and stops chat and pending refreshes
    logout(true);

    // Update localStorage to fire logout in other tabs
    window.localStorage.setItem('logout', Date.now().toString());

    (
      isPrivatePage
        ? router.push({ pathname: ROUTES.HOME })
        : Promise.resolve()
    )
      .then(clearSkipRedirect);

    try {
      await api.post(paths.authRevoke, null, { skipAuthRefresh: true });
    } catch {
      enqueueNotification(t('header.logout.revoke.failed'), { variant: 'error' });
    }
  }
}
