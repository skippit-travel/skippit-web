import axios from 'axios';
import qs from 'query-string';
import { loadingService } from 'components/general/loading';
import { setupAuthenticationInterceptor } from 'auth/authentication-interceptor';

function getParams(params) {
  if (!params) return ['', {}];
  if (typeof params !== 'object') {
    return [`/${params}`, {}];
  }
  const { path, ...other } = params;
  return [path ? `/${path}` : '', other ?? {}];
}

class AjaxService {

  constructor() {
    // Initialize axios interceptor for refresh token
    setupAuthenticationInterceptor();
  }

  async ajax({ url, params, showLoading = true, ...config }) {
    if (showLoading) loadingService.show();
    const [pathParam, queryParams] = getParams(params);
    const configLocal = {
      ...config,
      url: `${url}${pathParam}`,
      params: new URLSearchParams(qs.stringify(queryParams)),
      headers: { 'Content-Type': config.contentType ?? 'application/json' },
    };

    let res;
    try {
      res = await axios(configLocal);
    } catch (error) {
      console.log(error);
      throw error;
    } finally {
      if (showLoading) loadingService.hide();
    }
    return res;
  }

  async get(call, params, config) {
    return this.ajax({ method: 'get', url: call.url, params, ...config });
  }

  async post(call, data, config) {
    return this.ajax({ method: 'post', url: call.url, data, ...config });
  }

  async put(call, data, config) {
    return this.ajax({ method: 'put', url: call.url, data, ...config });
  }

  async delete(call, params, config) {
    return this.ajax({ method: 'delete', url: call.url, params, ...config });
  }
}

const ajaxService = new AjaxService();
export { AjaxService, ajaxService };
