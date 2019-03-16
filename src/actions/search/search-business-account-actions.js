import qs from 'query-string';
import { Globals, AuthUtils } from 'utils';
import { axiosGet } from 'actions/axios';

export function searchBusinessAccounts({success, page, filters}) {
	const params = {...filters, page: page || ''};
	const url = `${Globals.API_URL}/search/business-accounts?${qs.stringify(params)}`;
	return dispatch => {
		return axiosGet(url, {
			config: AuthUtils.getAxiosAuthConfig(),
			success
		});
	}
}

export function searchBusinessAccount({id, success}) {
	return dispatch => {
		return axiosGet(`${Globals.API_URL}/search/business-accounts/${id}`, {
			config: AuthUtils.getAxiosAuthConfig(),
			success
		});
	}
}