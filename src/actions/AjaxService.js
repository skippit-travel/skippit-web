import axios from 'axios';
import qs from 'query-string'
import { AuthUtils } from 'utils';
import { loadingService } from 'components/general/loading';

class AjaxService {

	async ajax({showLoading = true, ...config}) {
		showLoading && loadingService.show();
		const configNew = AuthUtils.setAxiosAuthHeader(config);
		let json;
		try {
			const res = await axios(configNew);
			json = await res.data;
		}
		catch(error) {
			console.log(error);
		}
		showLoading && loadingService.hide();
		return json;
	}

	async get(call, params, config) {
		const url = params && typeof params !== 'object' ? `${call.url}/${params}` : call.url;
		params = params && typeof params === 'object' ? params : {};
		return this.ajax({
			...config,
			url,
			method:'get',
			params,
			paramsSerializer: params => qs.stringify(params)
		});
	}

	async post(call, data, config) {
		return this.ajax({url: call.url, method:'post', data, ...config});
	}

	async put(call, data, config) {
		return this.ajax({url: call.url, method:'put', data, ...config});
	}

	async delete(call, params, config) {
		const url = params && typeof params !== 'object' ? `${call.url}/${params}` : call.url;
		params = params && typeof params === 'object' ? params : {};
		return this.ajax({
			...config,
			url,
			method:'delete',
			params,
			paramsSerializer: params => qs.stringify(params)
		});
		// return this.ajax({url: call.url, method:'delete', data, ...config});
	}

	async batch(calls, config  = {}) {
		const { showLoading = true } = config;
		showLoading && loadingService.show();
		const promises = calls.map(async call => await this.ajax({...call, url: call.call.url, showLoading:false}));
		const res = await Promise.all(promises);
		const resFormated = {};
		res.forEach((r, index) => resFormated[calls[index].call.code] = r);
		showLoading && loadingService.hide();
		return resFormated;
	}
}

const ajaxService = new AjaxService();
export { AjaxService, ajaxService };