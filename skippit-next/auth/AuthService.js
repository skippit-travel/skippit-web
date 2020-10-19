import { decodeJwt } from 'auth/JwtUtils';
import { InitialJwt } from 'auth/JwtContext';
import { InitialMe } from 'auth/MeContext';
import { setAuthHeader } from 'utils/axios-utils';

class AuthService {
	accessToken = null;
	expiration = null;
	setJwt;
	setMe;

	constructor(setJwt, setMe) {
		this.setJwt = setJwt;
		this.setMe = setMe;
	}

	load(jwt) {
		if ( !jwt ) return undefined;

		// If there is already set an accessToken that means,
		// we have already loaded the idToken and there is no need to load it again when refreshing the token
		const shouldRefreshId = !this.accessToken;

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
		shouldRefreshId && jwt.id_token && this.setMe(jwt.id_token);
	}

	logout(notifyStorage = true) {
		this.accessToken = null;
		this.expiration = null;
		this.setJwt(InitialJwt);
		this.setMe(InitialMe)
		if ( notifyStorage ) {
			window.localStorage.setItem('logout', Date.now().toString());
		}
	}
}

export default AuthService;