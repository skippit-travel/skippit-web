import axios from 'axios';
import { loadingService } from 'components/general/loading';

export function setContentTypeHeader(type) {
	axios.defaults.headers.post['Content-Type'] = `${type}`;
	axios.defaults.headers.put['Content-Type'] = `${type}`;
}

const getSuccess = success => res => { success && success(res); loadingService.hide(); return res; };
const getFailure = failure => err => { failure && failure(err); loadingService.hide(); return err; };

export function axiosGet(url, {params, config, success, failure}) {
	loadingService.show();
	return axios.get(url, { params, ...config })
		.then(getSuccess(success))
		.catch(getFailure(failure));
}

export function axiosPost(url, {params, config, success, failure}) {
	loadingService.show();
	return axios.post(url, params, config)
		.then(getSuccess(success))
		.catch(getFailure(failure));
}

export function axiosPut(url, {params, config, success, failure}) {
	loadingService.show();
	return axios.put(url, params, config)
		.then(getSuccess(success))
		.catch(getFailure(failure));
}

export function axiosDel(url, {params, config, success, failure}) {
	loadingService.show();
	return axios.delete(url, { params, ...config })
		.then(getSuccess(success))
		.catch(getFailure(failure));
}