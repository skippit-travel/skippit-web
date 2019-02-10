import { Globals } from 'utils';
import { axiosPost } from 'actions/axios';

export function createOrder({order, success}) {
	return () => axiosPost(`${Globals.API_URL}/orders`, {
		params: order, success,
		config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}}
	});
}