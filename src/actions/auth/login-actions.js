import qs from 'query-string';
import jwtDecode from 'jsonwebtoken';
import { Globals } from 'utils';

export function loginConfig(username, password) {
	return {
		data: qs.stringify({
			grant_type: Globals.GRANT_TYPE_PASSWORD,
			client_id: Globals.CLIENT_ID,
			client_secret: Globals.CLIENT_SECRET,
			username: username,
			password: password
		}),
		config: {
			headers: {'Content-Type': 'application/x-www-form-urlencoded'}
		}
	};
}

export function loginActions({access_token, refresh_token}) {

	// Set jwt tokens to localStorage
	localStorage.setItem("jwt", access_token);
	localStorage.setItem("jwtRefresh", refresh_token);

	const { authorities, accountComplete } = jwtDecode.decode(access_token);
	if ( authorities ) {
		if ( authorities.includes('role.admin') ) {
			return '/cms';
		}
		else if ( authorities.includes('role.business.account') && !accountComplete ) {
			return '/profile/basics';
		}
	}
	return '/';
}

export function logout() {
	// Remove jwt token from localStorage
	localStorage.removeItem("jwt");
	localStorage.removeItem("jwtRefresh");
}