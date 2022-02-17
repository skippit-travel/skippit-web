import axios from 'axios';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import Backend from 'actions/Backend';
import AuthUtils from 'auth/AuthUtils';
import AuthStatus from 'auth/AuthStatus';

export default function useLogout() {
  const router = useRouter();
  return () => {
    // First logout locally to remove bearer token from axios headers
    AuthUtils.logout(AuthStatus.SIGNED_OUT);
    // Update localStorage to fire logout in other tabs
    window.localStorage.setItem('logout', Date.now().toString());
    // Redirect to home page
    router.push({ pathname: ROUTES.HOME });
    // Revoke token on backend
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
    };
    axios.post(Backend.TOKEN_REVOKE.url, null, { headers });
  }
}