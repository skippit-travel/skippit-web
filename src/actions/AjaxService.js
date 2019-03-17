import axios from 'axios';
import { loadingService } from 'components/general/loading';

class AjaxService {

	async ajax({showLoading = true, ...config}) {
		showLoading && loadingService.show();
		let json;
		try {
			const res = await axios(config);
			json = await res.data;
		}
		catch(error) {
			console.log(error);
		}
		showLoading && loadingService.hide();
		return json;
	}

	async get(url, params, config) {
		return this.ajax({url, method:'get', params, ...config});
	}

	async post(url, data, config) {
		return this.ajax({url, method:'post', data, ...config});
	}

	async put(url, data, config) {
		return this.ajax({url, method:'put', data, ...config});
	}

	async delete(url, data, config) {
		return this.ajax({url, method:'delete', data, ...config});
	}

	async batch(calls, config  = {}) {
		const { showLoading = true } = config;
		showLoading && loadingService.show();
		const promises = calls.map(async call => await this.ajax({...call, showLoading:false}));
		const res = await Promise.all(promises);
		showLoading && loadingService.hide();
		return res;
	}
}

const ajaxService = new AjaxService();
export { AjaxService, ajaxService };