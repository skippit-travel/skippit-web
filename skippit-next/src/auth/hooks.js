import { useContext } from 'react';
import JwtContext from 'auth/JwtContext';
import IdTokenContext from 'auth/IdTokenContext';

export function useAuthenticated() {
  return useContext(JwtContext);
}

export function useIdToken() {
  return useContext(IdTokenContext);
}
