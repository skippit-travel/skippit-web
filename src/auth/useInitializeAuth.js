import { useState, useEffect } from 'react';
import { AuthUtils, AuthService } from 'auth';
import { InitialAuth } from 'auth/AuthContext';
import { refreshToken } from 'auth/auth-actions';

export default function useInitializeAuth() {
  const [auth, setAuth] = useState(InitialAuth);

  //
  // Initialize authentication in first land
  //
  useEffect(() => {
    // Initialize AuthService
    AuthUtils.service = new AuthService(setAuth);

    // Try refresh token in case we have an active one
    AuthUtils.refreshPromise = refreshToken()
      .finally(() => {
        AuthUtils.refreshPromise = null;
      });

    // Add listener to localStorage to trigger logout in the non active tabs
    const syncLogout = event => {
      if (event.key === 'logout') {
        AuthUtils.logout(false);
      }
    };
    window.addEventListener('storage', syncLogout);
    return () => {
      window.removeEventListener('storage', syncLogout);
    };
  }, []);

  return auth;
}
