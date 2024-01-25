import { useContext } from 'react';
import AuthUtils from "auth/AuthUtils";
import AuthContext from 'auth/AuthContext';

export function useAuthenticated() {
  const context = useContext(AuthContext);
  return {
    ...context.jwt,
    initialized: context.initialized,
    isAuthenticated: (context.jwt?.accessToken && !AuthUtils.isTokenExpired()) || false,
    isPrivatePath: context.isPrivatePath,
  };
}

export function useIdToken() {
  const context = useContext(AuthContext);
  return { ...context.idToken, initialized: context.initialized };
}
