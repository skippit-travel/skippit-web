import { useRef, useEffect, type ComponentType } from 'react';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import { checkPermissions, isSkipRedirect, useAuthenticated } from 'auth/auth-store';

function withAuth<P extends object>(AuthComponent: ComponentType<P>, permissions: string[] = []) {
  const PrivatePage = (props: P) => {
    const router = useRouter();
    const redirecting = useRef(false);
    const { initialized, isAuthenticated, authorities } = useAuthenticated();

    const isAuthorized = !permissions.length || checkPermissions(authorities, permissions);

    useEffect(() => {
      if (isSkipRedirect()) return;

      if (initialized && !isAuthenticated && router.pathname !== ROUTES.AUTH_LOGIN) {
        redirecting.current = true;
        router.replace({ pathname: ROUTES.AUTH_LOGIN, query: { ...router.query, redirect: router.pathname } });
      } else if (initialized && !isAuthorized && router.pathname !== ROUTES.HOME) {
        redirecting.current = true;
        router.push({ pathname: ROUTES.HOME });
      }
    }, [initialized, isAuthenticated, isAuthorized, router]);

    if (!initialized || !isAuthenticated || !isAuthorized || redirecting.current) return null;
    return <AuthComponent {...props} />;
  };
  PrivatePage.requiresAuth = true;
  return PrivatePage;
}

export default withAuth;
