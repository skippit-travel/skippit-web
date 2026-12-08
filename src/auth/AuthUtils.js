import { mutate } from 'swr';
import { decodeJwt, isExpired } from 'auth/JwtUtils';

export default class AuthUtils {
	static service;
	static refreshPromise;
	// Increases on every login and logout; results of refreshes started in an earlier session are stale.
	static session = 0;
	// A pending refresh belongs to the ended session; nothing may keep waiting for it
	static newSession = () => {
		AuthUtils.session += 1;
		AuthUtils.refreshPromise = null;
		if (AuthUtils.service?.accessToken) mutate(() => true, undefined);
	}
	static skipRedirect;
	static load = auth => {
		if (!auth) return;

		const accessDecoded = decodeJwt(auth.access_token);
		const jwt = {
			accessToken: auth.access_token,
			expiration: accessDecoded.exp,
			authorities: accessDecoded.authorities.split(','),
		};

		AuthUtils.service.load(jwt, auth.id_token);
	}
	static loadIdToken = (id_token) => {
		AuthUtils.service.setAuth(state => ({ ...state, idToken: id_token }));
	}
	static logout = (skipRedirect) => {
		AuthUtils.newSession();
		AuthUtils.skipRedirect = skipRedirect;
		AuthUtils.service.logout();
	}
	static setPrivatePath = isPrivatePath => AuthUtils.service.setPrivatePath(isPrivatePath);
	static isTokenExpired = () => isExpired(AuthUtils.service?.expiration);
	static checkPermissions = (authorities, permissions) => {
		return permissions?.filter(permission => authorities?.includes(permission)).length > 0;
	}
}
