import { useContext } from 'react';
import AuthContext from 'auth/AuthContext';

export function useAuthenticated() {
  const context = useContext(AuthContext);
  return { initialized: context.initialized, ...context.jwt };
}

export function useIdToken() {
  const context = useContext(AuthContext);
  return { initialized: context.initialized, ...context.idToken };
}
