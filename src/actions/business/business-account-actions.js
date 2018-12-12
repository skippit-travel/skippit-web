import { Globals } from 'utils';
import { axiosGet, axiosPost, axiosPut } from 'actions/axios';
import { loginActions } from 'actions/auth';

export function fetchBusinessAccount(success) {
	return () => axiosGet(`${Globals.API_URL}/business-account`, {
		config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		success
	});
}

export function postBusinessAccount(values, success) {
	return () => axiosPost(`${Globals.API_URL}/business-account`, {
		config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		params: values,
		success: res => {
			loginActions(res.data);
			success();
		}
	});
}

export function putBusinessAccount(values) {
	return () => axiosPut(`${Globals.API_URL}/business-account`, {
		config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		params: values
	});
}