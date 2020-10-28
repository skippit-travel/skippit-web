import { useContext } from 'react';
import JwtContext from 'auth/JwtContext';
import IdTokenContext from 'auth/IdTokenContext';

export function useAuth() {
  return useContext(JwtContext);
}

export function useIdToken() {
  return useContext(IdTokenContext);
}

export function useMe() {
  return useContext(IdTokenContext);
}