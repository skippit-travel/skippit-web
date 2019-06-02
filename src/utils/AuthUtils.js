import jwtDecode from 'jsonwebtoken';
import cloneDeep from 'lodash/cloneDeep';

class AuthUtils {
	static isLoggedIn() {
		const jwt = localStorage.getItem('jwt');
		return !!jwt && !AuthUtils.isTokenExpired(jwt);
	}
	static isTokenExpired(jwt) {
		const { exp } = jwtDecode.decode(jwt);
		return Date.now() > new Date(exp * 1000);
	}
	static isAdmin() {
		const jwt = localStorage.getItem('jwt');
		const { authorities }  = jwtDecode.decode(jwt);
		if ( !authorities ) return false;
		return authorities.filter(a => a === "role.admin").length > 0;
	}
	static isBusiness() {
		const jwt = localStorage.getItem('jwt');
		const { authorities }  = jwtDecode.decode(jwt);
		if ( !authorities ) return false;
		return authorities.filter(a => a === "role.business.account").length > 0;
	}
	static isAccountComplete() {
		const jwt = localStorage.getItem('jwt');
		const { accountComplete } = jwtDecode.decode(jwt);
		return accountComplete;
	}
	static getAxiosAuthConfig() {
		const jwt = AuthUtils.isLoggedIn() && localStorage.getItem('jwt');
		return (jwt && {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}}) || {};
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