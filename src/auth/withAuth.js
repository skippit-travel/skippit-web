import { useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import AuthUtils from 'auth/AuthUtils';
import { useAuthenticated } from 'auth/hooks';
import { checkAndRefreshToken } from 'auth/auth-actions';

function withAuth(AuthComponent, permissions = []) {
  // eslint-disable-next-line react/display-name
  return props => {
    const router = useRouter();
    const [ready, setReady] = useState(false);
    const [redirecting, setRedirecting] = useState(false);
    const { initialized, isAuthenticated, authorities } = useAuthenticated();

    const isAuthorized = useMemo(() => !permissions?.length || AuthUtils.checkPermissions(authorities, permissions), [authorities]);

    checkAndRefreshToken();

    //
    // Do no rush to redirect if not authorized to view component
    // Wait for auth initialization before checks
    //
    useEffect(() => {
      // We don't want to do the checks when user initiated the logout action
      if (AuthUtils.skipRedirect) return;

      // If there is a pending refresh promise, just return
      if (AuthUtils.refreshPromise) return;

      // If not logged in, redirect to login page
      if (initialized && !isAuthenticated && router.pathname !== ROUTES.AUTH_LOGIN) {
        setRedirecting(true);
        router.replace({ pathname: ROUTES.AUTH_LOGIN, query: { ...router.query, redirect: router.pathname } });
      }
      // If logged in but doesn't have valid permissions, redirect to home page
      else if (initialized && !isAuthorized && router.pathname !== ROUTES.HOME) {
        setRedirecting(true);
        router.push({ pathname: ROUTES.HOME });
      }
      if (initialized) setReady(true);
    }, [initialized, isAuthenticated, isAuthorized, router]);

    //
    // Keep track of private paths
    //
    useEffect(() => {
      AuthUtils.setPrivatePath(true);
      return () => {
        AuthUtils.setPrivatePath(false);
      }
    }, []);

    if (!ready || redirecting) return null;
    return (
      <AuthComponent {...props} />
    );
  };
}

export default withAuth;
