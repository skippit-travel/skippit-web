import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import Backend from 'actions/Backend';
import AuthUtils from 'auth/AuthUtils';
import { useRouter } from 'next/router';
import { useAuthenticated } from 'auth/hooks';
import backendClient from 'actions/backend-client';
import { useNotification } from 'components/general/Notification';

export default function useLogout() {
  const { t } = useI18n();
  const router = useRouter();
  const { isPrivatePath } = useAuthenticated();
  const { enqueueNotification } = useNotification();
  return async () => {
    // First logout locally: this drops the access token and stops chat and pending refreshes
    AuthUtils.logout(true);

    // Update localStorage to fire logout in other tabs
    window.localStorage.setItem('logout', Date.now().toString());

    (
      isPrivatePath
        ? router.push({ pathname: ROUTES.HOME })
        : Promise.resolve()
    )
      .then(() => AuthUtils.skipRedirect = false);

    try {
      await backendClient.post(Backend.AUTHENTICATION_REVOKE.url, null, { skipAuthRefresh: true });
    } catch {
      enqueueNotification(t('header.logout.revoke.failed'), { variant: 'error' });
    }
  }
}
