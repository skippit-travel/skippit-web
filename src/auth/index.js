import AuthUtils from 'auth/AuthUtils';
import AuthService from 'auth/AuthService';
import Permission, { PermissionShape } from 'auth/Permission';
import { refreshToken } from 'auth/auth-actions';
import withAuth from 'auth/withAuth';
import withRedirectAuthenticated from 'auth/withRedirectAuthenticated';
import useInitializeAuth from 'auth/useInitializeAuth';
import useRedirectAuthenticated from 'auth/useRedirectAuthenticated';
import { useAuthenticated, useIdToken } from 'auth/hooks';

export {
  AuthUtils, AuthService, Permission, PermissionShape,
};
export { refreshToken };
export { withAuth, withRedirectAuthenticated, useRedirectAuthenticated };
export { useInitializeAuth, useAuthenticated, useIdToken };
