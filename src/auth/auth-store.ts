import { useSyncExternalStore } from 'react';
import { mutate } from 'swr';
import type { AxiosError, AxiosInstance } from 'axios';
import Globals from 'utils/globals';
import { paths } from 'actions/paths';
import { decodeJwt, isExpired } from 'auth/jwt-utils';

declare module 'axios' {
  interface AxiosRequestConfig {
    skipAuthRefresh?: boolean;
  }
}

type Jwt = { accessToken: string; expiration: number; authorities: string[] };
export type IdToken = { id: number; name?: string; username?: string };
type Tokens = { access_token: string; id_token?: IdToken };
type AuthState = { initialized: boolean; jwt: Jwt | null; idToken: IdToken | null };

const initialState: AuthState = { initialized: false, jwt: null, idToken: null };
const LEGACY_SOCIAL_KEYS = ['authRoles', 'authRedirect', 'twitterToken', 'twitterTokenSecret'];

let state = initialState;
let client: AxiosInstance | null = null;
let refreshPromise: Promise<string | null> | null = null;
let session = 0;
let skipRedirect = false;
let started = false;
const listeners = new Set<() => void>();

function setState(next: Partial<AuthState>) {
  state = { ...state, ...next };
  listeners.forEach(listener => listener());
}

function start() {
  if (started || typeof window === 'undefined') return;
  started = true;
  LEGACY_SOCIAL_KEYS.forEach(key => window.localStorage.removeItem(key));
  window.addEventListener('storage', event => {
    if (event.key === 'logout') logout();
  });
  if (!state.initialized) refreshToken();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

function useAuthState() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initialState
  );
}

export function useAuthenticated() {
  const { initialized, jwt } = useAuthState();
  return {
    initialized,
    isAuthenticated: Boolean(jwt),
    accessToken: jwt?.accessToken ?? null,
    authorities: jwt?.authorities ?? [],
  };
}

export function useIdToken() {
  const { initialized, idToken } = useAuthState();
  return { ...idToken, initialized };
}

export const getAuthState = () => state;
export const getSession = () => session;
export const hasPendingRefresh = () => refreshPromise !== null;
export const isSkipRedirect = () => skipRedirect;
export const clearSkipRedirect = () => {
  skipRedirect = false;
};

export function checkPermissions(authorities: string[], permissions: string[]) {
  return permissions.some(permission => authorities.includes(permission));
}

function load(tokens: Tokens) {
  const decoded = decodeJwt(tokens.access_token);
  setState({
    initialized: true,
    jwt: { accessToken: tokens.access_token, expiration: decoded.exp, authorities: decoded.authorities.split(',') },
    idToken: tokens.id_token ?? state.idToken,
  });
}

function endSession() {
  session += 1;
  refreshPromise = null;
  if (state.jwt) mutate(() => true, undefined);
}

export function logout(byUser = false) {
  endSession();
  skipRedirect = byUser;
  setState({ initialized: true, jwt: null, idToken: null });
}

export function refreshToken(shouldLoadId = true) {
  if (refreshPromise) return refreshPromise;
  if (!client) throw new Error('setupAuth has not been called');

  const data = {
    grant_type: Globals.GRANT_TYPE_REFRESH_TOKEN,
    scope: shouldLoadId ? 'token idtoken' : 'token',
  };
  const startedIn = session;
  const settle = () => {
    if (refreshPromise === promise) refreshPromise = null;
  };
  const promise: Promise<string | null> = client
    .post<Tokens>(paths.authRefresh, data, { skipAuthRefresh: true })
    .then(res => {
      settle();
      if (startedIn !== session) return null;
      load(res.data);
      return res.data.access_token;
    })
    .catch((err: AxiosError) => {
      settle();
      // Spring refused the token (4xx: no cookie, unknown or expired token): not logged in. When it
      // is unreachable (network error, or a proxy's 5xx) an existing session is kept for a later
      // retry, while a first restoration settles as logged out.
      const refused = err.response !== undefined && err.response.status < 500;
      if (startedIn === session && (refused || !state.jwt)) logout();
      return null;
    });
  refreshPromise = promise;
  return promise;
}

export async function getAccessToken() {
  if (!state.initialized) start();
  if (refreshPromise) await refreshPromise;
  if (!state.jwt) return null;
  if (!isExpired(state.jwt.expiration)) return state.jwt.accessToken;
  return refreshToken(false);
}

export function setupAuth(backendClient: AxiosInstance) {
  client = backendClient;
  backendClient.interceptors.request.use(async config => {
    if (config.skipAuthRefresh) return config;
    const accessToken = await getAccessToken();
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  });
  backendClient.interceptors.response.use(res => {
    const tokens = res.data;
    if (tokens?.token_type === Globals.TOKEN_TYPE_BEARER && res.config.url !== paths.authRefresh) {
      endSession();
      load(tokens);
    }
    return res;
  });
}
