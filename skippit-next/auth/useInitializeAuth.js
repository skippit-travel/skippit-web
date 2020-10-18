import { useState, useEffect } from 'react';
import { InitialJwt } from 'auth/JwtContext';
import { InitialMe } from 'auth/MeContext';
import AuthUtils from 'auth/AuthUtils';
import AuthService from 'auth/AuthService';
import { refreshToken } from 'auth/auth-actions';

export default function useInitializeAuth() {
	const [initialized, setInitialized] = useState(false);
	const [jwt, setJwt] = useState(InitialJwt);
	const [me, setMe] = useState(InitialMe);

	//
	// Initialize authentication in first land
	//
	useEffect(() => {
		// Initialize AuthService
		AuthUtils.service = new AuthService(setJwt, setMe);

		// Try refresh token in case we have an active one
		AuthUtils.refreshPromise = refreshToken("token idtoken")
			.finally(() => {
				AuthUtils.refreshPromise = null;
				setInitialized(true);
			});

		// Add listener to localStorage to trigger logout in the non active tabs
		const syncLogout = event => {
			if ( event.key === 'logout' ) {
				AuthUtils.logout(false);
			}
		}
		window.addEventListener('storage', syncLogout)
		return () => {
			window.removeEventListener('storage', syncLogout);
		}
	}, []);

	return {
		jwt: { initialized, ...jwt },
		me: { initialized, ...me }
	};
}