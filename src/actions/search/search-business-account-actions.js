import qs from 'query-string';
import { Globals, AuthUtils } from 'utils';
import { axiosGet } from 'actions/axios';
import { setLoading } from 'actions/loading-actions';

export function searchBusinessAccounts({success, page, filters}) {
	const params = {...filters, page: page || ''};
	const url = `${Globals.API_URL}/search/business-accounts?${qs.stringify(params)}`;
	return dispatch => {
		dispatch(setLoading(true));
		return axiosGet(url, {
			config: AuthUtils.getAxiosAuthConfig(),
			success: res => {
				success(res);
				dispatch(setLoading(false));
			}
		});
	}
}

export function searchBusinessAccount({id, success}) {
	return dispatch => {
		dispatch(setLoading(true));
		return axiosGet(`${Globals.API_URL}/search/business-accounts/${id}`, {
			config: AuthUtils.getAxiosAuthConfig(),
			success: res => {
				success(res);
				dispatch(setLoading(false));
			}
		});
	}
}