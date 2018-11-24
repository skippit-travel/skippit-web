import qs from 'query-string';
import { consts } from 'actions/consts';
import { axiosPost } from 'actions/axios';

export function loginActions({access_token, refresh_token}) {
	return dispatch => {
		// Set jwt token to localStorage
		localStorage.setItem("jwt", access_token);
		localStorage.setItem("jwtRefresh", refresh_token);
	};
}

export function login(username, password, success) {
	return dispatch => {
		return axiosPost(`${consts.OAUTH_URL}/token`,
			{
				params: qs.stringify({
					grant_type: consts.GRANT_TYPE_PASSWORD,
					client_id: consts.CLIENT_ID,
					username: username,
					password: password
				}),
				config: {headers: {'Content-Type': 'application/x-www-form-urlencoded'}},
				success: res => {
					dispatch(loginActions(res.data));
					if ( success ) success();
				}
			});
	};
}

export function logout(success) {
	return dispatch => {
		// Set jwt token to localStorage
		localStorage.removeItem("jwt");
		localStorage.removeItem("jwtRefresh");
		if ( success ) return success();
	};
}