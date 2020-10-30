import { useMemo } from 'react';
import { AuthUtils, useAuthenticated } from 'auth';

export default function useAuthorized(permissions) {
  const { initialized, isAuthenticated, authorities } = useAuthenticated();
  const isAuthorized = useMemo(() => (
    permissions?.length === 0
    || AuthUtils.checkPermissions(authorities, permissions)
  ), [authorities, permissions]);

  return { initialized, isAuthenticated, isAuthorized };
}
