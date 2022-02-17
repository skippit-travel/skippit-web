import { useContext } from 'react';
import AuthStatus from 'auth/AuthStatus';
import AuthContext from 'auth/AuthContext';

export function useAuthenticated() {
  const context = useContext(AuthContext);
  return {
    ...context.jwt,
    status: context.status,
    initialized: context.initialized,
    isAuthenticated: AuthStatus.AUTHENTICATED === context.status,
  };
}

export function useIdToken() {
  const context = useContext(AuthContext);
  return { ...context.idToken, initialized: context.initialized };
}
