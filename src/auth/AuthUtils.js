import { isExpired } from 'auth/JwtUtils';

export default class AuthUtils {
	static GRANT_TYPE_PASSWORD = 'password';
	static GRANT_TYPE_REFRESH_TOKEN = 'refresh_token';
	static service;
	static refreshPromise;
	static load = (jwt, config) => AuthUtils.service.load(jwt, config);
	static logout = status => AuthUtils.service.logout(status);
	static isTokenExpired = () => isExpired(AuthUtils.service?.expiration);
	static checkPermissions = (authorities, permissions) => {
		return permissions?.filter(permission => authorities?.includes(permission)).length > 0;
	}
}
