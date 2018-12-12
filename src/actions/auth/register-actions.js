import { Globals } from 'utils';
import { axiosPost, axiosPut } from 'actions/axios';
import { loginActions } from './login-actions';

export function register(values, success, failure) {
	return dispatch => axiosPost(`${Globals.OAUTH_URL}/register`, {
		params: values,
		success, failure
	});
}

export function registerConfirm(token, success, failure) {
	return dispatch => axiosPut(`${Globals.OAUTH_URL}/confirm`, {
		params: token,
		success: res => {
			const path = loginActions(res.data);
			if ( success ) success(path);
		},
		failure
	});
}