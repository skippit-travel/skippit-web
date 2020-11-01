import AuthUtils from 'auth/AuthUtils';
import AuthService from 'auth/AuthService';
import Permission, { PermissionShape } from 'auth/Permission';
import { accessToken, refreshToken, logout } from 'auth/auth-actions';
import withAuth from 'auth/withAuth';
import useInitializeAuth from 'auth/useInitializeAuth';
import useAuthorized from 'auth/useAuthorized';
import useRedirectAuthenticated from 'auth/useRedirectAuthenticated';
import { useAuthenticated, useIdToken } from 'auth/hooks';

export {
  AuthUtils, AuthService, Permission, PermissionShape,
};
export { accessToken, refreshToken, logout };
export { withAuth, useRedirectAuthenticated };
export {
  useInitializeAuth, useAuthenticated, useAuthorized, useIdToken,
};
