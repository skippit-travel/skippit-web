import qs from 'query-string';
import jwtDecode from 'jsonwebtoken';
import { Globals } from 'utils';
import { axiosPost } from 'actions/axios';
import { setLoading } from 'actions/loading-actions';

export function loginActions({access_token, refresh_token}) {

	// Set jwt tokens to localStorage
	localStorage.setItem("jwt", access_token);
	localStorage.setItem("jwtRefresh", refresh_token);

	const { accountComplete } = jwtDecode.decode(access_token);
	return !accountComplete ? '/complete-profile' : '/';
}

export function login(username, password, success) {
	return dispatch => {
		dispatch(setLoading(true));
		return axiosPost(`${Globals.OAUTH_URL}/token`,
			{
				params: qs.stringify({
					grant_type: Globals.GRANT_TYPE_PASSWORD,
					client_id: Globals.CLIENT_ID,
					client_secret: Globals.CLIENT_SECRET,
					username: username,
					password: password
				}),
				config: {headers: {'Content-Type': 'application/x-www-form-urlencoded'}},
				success: res => {
					const path = loginActions(res.data);
					if ( success ) success(path);
					dispatch(setLoading(false));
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