import jwtDecode from 'jsonwebtoken';

class AuthUtils {
	static isLoggedIn() {
		const jwt = localStorage.getItem('jwt');
		return !!jwt && !AuthUtils.isTokenExpired(jwt);
	}
	static isTokenExpired(jwt) {
		const { exp } = jwtDecode.decode(jwt);
		return Date.now() > new Date(exp * 1000);
	}
	static isBusiness() {
		const jwt = localStorage.getItem('jwt');
		const { authorities }  = jwtDecode.decode(jwt);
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
}

export default AuthUtils;