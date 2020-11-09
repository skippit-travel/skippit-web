import { decodeJwt } from 'auth/JwtUtils';
import { InitialJwt } from 'auth/JwtContext';
import { InitialIdToken } from 'auth/IdTokenContext';
import { setAuthHeader } from 'utils/axios-utils';

class AuthService {
	accessToken = null;
	expiration = null;
	setJwt;
	setIdToken;

	constructor(setJwt, setIdToken) {
		this.setJwt = setJwt;
		this.setIdToken = setIdToken;
	}

	load(jwt, config = {}) {
		if ( !jwt ) return;
		const { shouldLoadId = true } = config;

		// Save in memory access_token and refresh_token
		const accessDecoded = decodeJwt(jwt.access_token);
		this.accessToken = jwt.access_token;
		this.expiration = accessDecoded.exp;
		this.authorities = accessDecoded.authorities;

		const auth = {
			isAuthenticated: !!this.accessToken,
			accessToken: this.accessToken,
			expiration: this.expiration,
			authorities: this.authorities
		};

		// Set access_token to axios headers
		setAuthHeader(this.accessToken);

		// Make sure to call the context setters last because they will trigger re-renders
		// Set jwt and id_token
		this.setJwt(auth);
		shouldLoadId && jwt.id_token && this.setIdToken(jwt.id_token);
	}

	logout(notifyStorage = true) {
		this.accessToken = null;
		this.expiration = null;
		this.setJwt(InitialJwt);
		this.setIdToken(InitialIdToken);

		// Remove access_toke from axios headers
		setAuthHeader(false);

		if ( notifyStorage ) {
			window.localStorage.setItem('logout', Date.now().toString());
		}
	}
}

export default AuthService;
