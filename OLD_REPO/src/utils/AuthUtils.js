import jwtDecode from 'jsonwebtoken';
import cloneDeep from 'lodash/cloneDeep';
import qs from 'query-string';
import {CommonsUtils, Globals} from 'utils';

class AuthUtils {
	static loginConfig(username, password) {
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
	static login({access_token, refresh_token}) {

		// Set jwt tokens to localStorage
		localStorage.setItem("jwt", access_token);
		localStorage.setItem("jwtRefresh", refresh_token);

		const { authorities, accountComplete } = jwtDecode.decode(access_token);
		if ( authorities ) {
			if ( authorities.includes(CommonsUtils.Roles.ADMIN) ) return '/cms';
			else if ( authorities.includes(CommonsUtils.Roles.BUSINESS) && !accountComplete ) return '/profile/basics';
		}
		return '/';
	}
	static logout() {
		// Remove jwt token from localStorage
		localStorage.removeItem("jwt");
		localStorage.removeItem("jwtRefresh");
	}
	static isLoggedIn() {
		const jwt = localStorage.getItem('jwt');
		return !!jwt && !AuthUtils.isTokenExpired(jwt);
	}
	static isTokenExpired(jwt) {
		const { exp } = jwtDecode.decode(jwt);
		return Date.now() > new Date(exp * 1000);
	}
	static checkRoles(roles) {
		const jwt = localStorage.getItem('jwt');
		if ( AuthUtils.isTokenExpired(jwt) ) return false;
		const { authorities }  = jwtDecode.decode(jwt);
		if ( !authorities ) return false;
		return roles.filter(role => authorities.includes(role)).length > 0;
	}
	static isAdmin() {
		const jwt = localStorage.getItem('jwt');
		const { authorities }  = jwtDecode.decode(jwt);
		if ( !authorities ) return false;
		return authorities.filter(a => a === CommonsUtils.Roles.ADMIN).length > 0;
	}
	static isBusiness() {
		const jwt = localStorage.getItem('jwt');
		const { authorities }  = jwtDecode.decode(jwt);
		if ( !authorities ) return false;
		return authorities.filter(a => a === CommonsUtils.Roles.BUSINESS).length > 0;
	}
	static isAccountComplete() {
		const jwt = localStorage.getItem('jwt');
		const { accountComplete } = jwtDecode.decode(jwt);
		return accountComplete;
	}
	static setAxiosAuthHeader(config) {
		const configNew = cloneDeep(config);
		const jwt = AuthUtils.isLoggedIn() && localStorage.getItem('jwt');
		if ( jwt ) {
			if ( configNew && configNew.headers ) {
				configNew.headers['Authorization'] = `Bearer ${localStorage.getItem('jwt')}`;
			}
			else {
				configNew.headers = {
					'Authorization': `Bearer ${localStorage.getItem('jwt')}`
				};
			}
		}
		return configNew;
	}
}

export default AuthUtils;