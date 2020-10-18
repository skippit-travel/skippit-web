import { isExpired } from 'auth/JwtUtils';

export default class AuthUtils {
	static service;
	static refreshPromise;
	static load = jwt => AuthUtils.service.load(jwt);
	static logout = (notifyStorage = true) => AuthUtils.service.logout(notifyStorage);
	static isTokenExpired = () => isExpired(AuthUtils.service?.expiration);
}