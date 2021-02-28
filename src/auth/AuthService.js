import { decodeJwt } from 'auth/JwtUtils';
import { InitialAuth } from 'auth/AuthContext';
import { setAuthHeader } from 'utils/axios-utils';

class AuthService {
	accessToken = null;
	expiration = null;
	setAuth;

	constructor(setAuth) {
		this.setAuth = setAuth;
	}

	load(auth, config = {}) {
		if ( !auth ) return;
		const { shouldLoadId = true } = config;

		// Save in memory access_token and refresh_token
		const accessDecoded = decodeJwt(auth.access_token);
		this.accessToken = auth.access_token;
		this.expiration = accessDecoded.exp;
		this.authorities = accessDecoded.authorities;

		const jwt = {
			isAuthenticated: !!this.accessToken,
			accessToken: this.accessToken,
			expiration: this.expiration,
			authorities: this.authorities
		};

		// Set access_token to axios headers
		setAuthHeader(this.accessToken);

		// Make sure to call the context setters last because they will trigger re-renders
		// Set jwt and id_token
		this.setAuth(state => ({
			initialized: true,
			jwt,
			idToken: shouldLoadId ? auth.id_token : state.idToken,
		}));
	}

	logout(notifyStorage = true) {
		this.accessToken = null;
		this.expiration = null;
		this.setAuth({ ...InitialAuth, initialized: true });

		// Remove access_toke from axios headers
		setAuthHeader(false);

		if ( notifyStorage ) {
			window.localStorage.setItem('logout', Date.now().toString());
		}
	}
}

export default AuthService;
