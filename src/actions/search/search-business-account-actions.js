import qs from 'query-string';
import { Globals } from 'utils';
import { axiosGet } from 'actions/axios';

export function searchBusinessAccounts({success, page, filters}) {
	const params = {...filters, page: page || ''};
	const url = `${Globals.API_URL}/search/business-accounts?${qs.stringify(params)}`;
	return () => axiosGet(url, {
		// config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		success
	});
}

export function searchBusinessAccount({id, success}) {
	return () => axiosGet(`${Globals.API_URL}/search/business-accounts/${id}`, {
		// config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		success
	});
}