import AuthStatus from 'auth/AuthStatus';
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
			status: !!this.accessToken ? AuthStatus.AUTHENTICATED : AuthStatus.NOT_AUTHENTICATED,
			jwt,
			idToken: shouldLoadId ? auth.id_token : state.idToken,
		}));
	}

	logout(status) {
		this.accessToken = null;
		this.expiration = null;
		this.setAuth({ ...InitialAuth, status, initialized: true });

		// Remove access_toke from axios headers
		setAuthHeader(false);
	}
}

export default AuthService;
