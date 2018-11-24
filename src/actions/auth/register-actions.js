import { consts } from 'actions/consts';
import { axiosPost, axiosPut } from 'actions/axios';
import { loginActions } from './login-actions';

export function register(values, success, failure) {
	return dispatch => axiosPost(`${consts.OAUTH_URL}/register`, {
		params: values,
		success, failure
	});
}

export function registerConfirm(token, success, failure) {
	return dispatch => axiosPut(`${consts.OAUTH_URL}/confirm`, {
		params: token,
		success: res => {
			dispatch(loginActions(res.data));
			if ( success ) success();
		},
		failure
	});
}