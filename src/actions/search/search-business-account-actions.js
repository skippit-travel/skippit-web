import { Globals } from 'utils';
import { axiosGet } from 'actions/axios';

export function searchBusinessAccounts({success, page}) {
	const url = `${Globals.API_URL}/search/business-accounts${page ? `?page=${page}` : ''}`;
	return () => axiosGet(url, {
		// config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		success
	});
}

export function searchBusinessAccountActions({id, success}) {
	return () => axiosGet(`${Globals.API_URL}/search/business-accounts/${id}`, {
		config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		success
	});
}