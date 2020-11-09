import { isExpired } from 'auth/JwtUtils';

export default class AuthUtils {
	static service;
	static refreshPromise;
	static load = (jwt, config) => AuthUtils.service.load(jwt, config);
	static logout = (notifyStorage = true) => AuthUtils.service.logout(notifyStorage);
	static isTokenExpired = () => isExpired(AuthUtils.service?.expiration);
	static checkPermissions = (authorities, permissions) => {
		return permissions?.filter(permission => authorities?.includes(permission)).length > 0;
	}
}
