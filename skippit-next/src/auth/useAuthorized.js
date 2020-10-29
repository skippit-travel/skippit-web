import { useMemo, useEffect } from 'react';
import { useRouter } from 'next/router';
import { AuthUtils, useAuthenticated } from 'auth';

export default function useAuthorized(permissions) {
  const router = useRouter();
  const { initialized, isAuthenticated, authorities } = useAuthenticated();
  const omitChecks = useMemo(() => permissions?.length === 0, [permissions]);
  const isAuthorized = useMemo(() => {
    if (permissions?.length === 0) return true;
    return AuthUtils.checkPermissions(authorities, permissions);
  }, [authorities, permissions]);

  //
  // Do no rush to redirect if not authorized to view component
  // Wait for auth initialization before checks
  //
  useEffect(() => {
    if (!omitChecks) {
      if (initialized && !isAuthenticated) {
        // If not logged in, redirect to login page
        router.push({
          pathname: '/auth/login',
          query: { from: router.pathname },
        });
      } else if (initialized && !isAuthorized) {
        // If logged in but doesn't have valid roles, redirect to home page
        router.push({ pathname: '/' });
      }
    }
  }, [initialized, isAuthenticated, isAuthorized, router]);

  return isAuthorized;
}
