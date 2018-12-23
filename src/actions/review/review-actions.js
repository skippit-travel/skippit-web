import { Globals } from 'utils';
import { axiosGet, axiosPost } from 'actions/axios';

export function fetchReviews(account, success) {
	return () => axiosGet(`${Globals.API_URL}/reviews?account=${account}`, {
		// config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
		success
	});
}

export function createReview(review, success) {
	return () => axiosPost(`${Globals.API_URL}/reviews`, {
		params: review, success,
		config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}}
	});
}