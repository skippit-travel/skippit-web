import { decodeJwt } from 'auth/JwtUtils';
import { InitialJwt } from 'auth/JwtContext';
import { InitialMe } from 'auth/MeContext';
import { setAuthHeader } from 'utils/axios-utils';

class AuthService {
	accessToken = null;
	expiration = null;
	refreshToken = null;
	refreshExpiration = null;
	setJwt;
	setMe;

	constructor(setJwt, setMe) {
		this.setJwt = setJwt;
		this.setMe = setMe;
	}

	load(jwt) {
		if ( !jwt ) return undefined;

		// Save in memory access_token and refresh_token
		const accessDecoded = decodeJwt(jwt.access_token);
		const refreshDecoded = decodeJwt(jwt.refresh_token);
		this.accessToken = jwt.access_token;
		this.refreshToken = jwt.refresh_token;
		this.expiration = accessDecoded.exp;
		this.refreshExpiration = refreshDecoded.exp;
		this.authorities = accessDecoded.authorities;

		const auth = {
			isAuthenticated: !!this.accessToken,
			accessToken: this.accessToken,
			expiration: this.expiration,
			authorities: this.authorities
		};

		// Set jwt and id_token
		this.setJwt(auth);
		jwt.id_token && this.setMe(jwt.id_token);

		// Set access_token to axios headers
		setAuthHeader(this.accessToken);

		return auth;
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