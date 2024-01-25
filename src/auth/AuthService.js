import { InitialAuth } from 'auth/AuthContext';
import { setAuthHeader } from 'utils/axios-utils';

class AuthService {
	accessToken = null;
	expiration = null;
	setAuth;

	constructor(setAuth) {
		this.setAuth = setAuth;
	}

	load(jwt, idToken) {
		// Save in memory access_token and refresh_token
		this.accessToken = jwt.accessToken;
		this.expiration = jwt.expiration;
		this.authorities = jwt.authorities;

		// Make sure to call the context setters last because they will trigger re-renders
		// Set jwt and id_token
		this.setAuth(state => ({
			...state,
			initialized: true,
			jwt,
			idToken: idToken ?? state.idToken,
		}));
	}

	logout() {
		this.accessToken = null;
		this.expiration = null;
		this.setAuth(state => ({ ...state, ...InitialAuth, initialized: true }));

		// Remove access_toke from axios headers
		setAuthHeader(false);
	}

	setPrivatePath(isPrivatePath) {
		this.setAuth(state => ({ ...state, isPrivatePath }));
	}
}

export default AuthService;
