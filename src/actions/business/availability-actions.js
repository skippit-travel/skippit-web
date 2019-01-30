import { Globals } from 'utils';
import { axiosGet, axiosPost, axiosPut } from 'actions/axios';

export function fetchAvailabilities(success) {
	return () => axiosGet(`${Globals.API_URL}/availabilities`, {
		config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		success
	});
}

export function postAvailabilities(values, success) {
	return () => axiosPost(`${Globals.API_URL}/availabilities`, {
		config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		params: values,
		success
	});
}

export function putAvailabilities(values) {
	return () => axiosPut(`${Globals.API_URL}/availabilities`, {
		config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		params: values
	});
}