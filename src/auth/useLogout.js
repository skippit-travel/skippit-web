import axios from 'axios';
import ROUTES from 'utils/vars/routes';
import Backend from 'actions/Backend';
import AuthUtils from 'auth/AuthUtils';
import { useRouter } from 'next/router';
import { useAuthenticated } from 'auth/hooks';

export default function useLogout() {
  const router = useRouter();
  const { isPrivatePath } = useAuthenticated();
  return () => {
    // First logout locally to remove bearer token from axios headers
    AuthUtils.logout(true);

    // Update localStorage to fire logout in other tabs
    window.localStorage.setItem('logout', Date.now().toString());

    // if: current path is private
    // then: redirect to home page
    // else: stay on current path
    (
      isPrivatePath
        ? router.push({ pathname: ROUTES.HOME })
        : Promise.resolve()
    )
      .then(() => AuthUtils.skipRedirect = false);

    // Revoke token on backend
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
    };
    axios.post(Backend.AUTHENTICATION_REVOKE.url, null, { headers });
  }
}