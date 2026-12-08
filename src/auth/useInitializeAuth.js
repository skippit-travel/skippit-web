import { useState, useEffect } from 'react';
import { AuthUtils, AuthService } from 'auth';
import { InitialAuth } from 'auth/AuthContext';
import { refreshToken } from 'auth/auth-actions';

const LEGACY_SOCIAL_KEYS = ['authRoles', 'authRedirect', 'twitterToken', 'twitterTokenSecret'];

export default function useInitializeAuth() {
  const [auth, setAuth] = useState(InitialAuth);

  useEffect(() => {

    AuthUtils.service = new AuthService(setAuth);

    // Social login state used to live in localStorage; attempts now restart in per-tab sessionStorage
    LEGACY_SOCIAL_KEYS.forEach(key => window.localStorage.removeItem(key));

    refreshToken()

    // Add listener to localStorage to trigger logout in the non-active tabs
    const syncLogout = event => {
      if (event.key === 'logout') {
        AuthUtils.logout();
      }
    };
    window.addEventListener('storage', syncLogout);
    return () => {
      window.removeEventListener('storage', syncLogout);
    };
  }, []);

  return auth;
}
