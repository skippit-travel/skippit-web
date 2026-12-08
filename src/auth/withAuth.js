import { useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import AuthUtils from 'auth/AuthUtils';
import { useAuthenticated } from 'auth/hooks';
import { checkAndRefreshToken } from 'auth/auth-actions';

function withAuth(AuthComponent, permissions = []) {
  // eslint-disable-next-line react/display-name
  return props => {
    const router = useRouter();
    const redirecting = useRef(false);
    const { initialized, isAuthenticated, authorities } = useAuthenticated();

    const isAuthorized = !permissions?.length || AuthUtils.checkPermissions(authorities, permissions);

    checkAndRefreshToken();

    useEffect(() => {
      // We don't want to do the checks when user initiated the logout action
      if (AuthUtils.skipRedirect) return;

      // If there is a pending refresh promise, just return
      if (AuthUtils.refreshPromise) return;

      if (initialized && !isAuthenticated && router.pathname !== ROUTES.AUTH_LOGIN) {
        redirecting.current = true;
        router.replace({ pathname: ROUTES.AUTH_LOGIN, query: { ...router.query, redirect: router.pathname } });
      }
      else if (initialized && !isAuthorized && router.pathname !== ROUTES.HOME) {
        redirecting.current = true;
        router.push({ pathname: ROUTES.HOME });
      }
    }, [initialized, isAuthenticated, isAuthorized, router]);

    useEffect(() => {
      if (!initialized) return;
      AuthUtils.setPrivatePath(true);
      return () => {
        AuthUtils.setPrivatePath(false);
      }
    }, [initialized]);

    if (!initialized || !isAuthenticated || !isAuthorized || redirecting.current) return null;
    return (
      <AuthComponent {...props} />
    );
  };
}

export default withAuth;
