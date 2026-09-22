import { useState, useEffect } from 'react';
import { AuthUtils, AuthService } from 'auth';
import { InitialAuth } from 'auth/AuthContext';
import { refreshToken } from 'auth/auth-actions';

const LEGACY_SOCIAL_KEYS = ['authRoles', 'authRedirect', 'twitterToken', 'twitterTokenSecret'];

export default function useInitializeAuth() {
  const [auth, setAuth] = useState(InitialAuth);

  //
  // Initialize authentication in first land
  //
  useEffect(() => {

    // Initialize AuthService
    AuthUtils.service = new AuthService(setAuth);

    // Social login state used to live in localStorage; attempts now restart in per-tab sessionStorage
    LEGACY_SOCIAL_KEYS.forEach(key => window.localStorage.removeItem(key));

    // Try refresh token in case we have an active one
    refreshToken()

    // Add listener to localStorage to trigger logout in the non-active tabs
    const syncLogout = event => {
      if (event.key === 'logout') {
        // We only logout with status AuthStatus.SIGNED_OUT in the active tab, where the user did the action
        // Here, where we force logout in other tabs we use status AuthStatus.NOT_AUTHENTICATED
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
