import { useState, useEffect } from 'react';
import { RefreshTokenOnLand } from 'utils/env-vars';
import { InitialJwt } from 'auth/JwtContext';
import { InitialIdToken } from 'auth/IdTokenContext';
import { AuthUtils, AuthService } from 'auth';
import { refreshToken } from 'auth/auth-actions';

export default function useInitializeAuth() {
  const [initialized, setInitialized] = useState(false);
  const [jwt, setJwt] = useState(InitialJwt);
  const [idToken, setIdToken] = useState(InitialIdToken);

  //
  // Initialize authentication in first land
  //
  useEffect(() => {
    // Initialize AuthService
    AuthUtils.service = new AuthService(setJwt, setIdToken);

    // Try refresh token in case we have an active one
    if (RefreshTokenOnLand) {
      AuthUtils.refreshPromise = refreshToken()
        .finally(() => {
          AuthUtils.refreshPromise = null;
          setInitialized(true);
        });
    } else {
      setInitialized(true);
    }

    // Add listener to localStorage to trigger logout in the non active tabs
    const syncLogout = event => {
      if (event.key === 'logout') {
        AuthUtils.logout(false);
      }
    };
    window.addEventListener('storage', syncLogout)
    return () => {
      window.removeEventListener('storage', syncLogout);
    };
  }, []);

  return {
    jwt: { initialized, ...jwt },
    idToken: { initialized, ...idToken },
  };
}
