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
	static isAccountComplete() {
		const jwt = localStorage.getItem('jwt');
		const { accountComplete } = jwtDecode.decode(jwt);
		return accountComplete;
	}
}

export default AuthUtils;