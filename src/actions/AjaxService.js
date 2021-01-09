import axios from 'axios';
import qs from 'query-string';
import { AuthUtils } from 'auth';
import { refreshToken } from 'auth/auth-actions';
import { loadingService } from 'components/general/loading';

function getParams(params) {
  if (!params) return ['', {}];
  if (typeof params !== 'object') {
    return [`/${params}`, {}];
  }
  const { path, ...other } = params;
  return [path ? `/${path}` : '', other ?? {}];
}

class AjaxService {
  async ajax({ url, params, showLoading = true, ...config }) {
    if (showLoading) loadingService.show();
    const [pathParam, queryParams] = getParams(params);
    const configLocal = {
      ...config,
      url: `${url}${pathParam}`,
      params: queryParams,
      paramsSerializer: p => qs.stringify(p),
      headers: { 'Content-Type': config.contentType ?? 'application/json' },
    };

    // If there is no pending refresh promise and there is an existing access token but is expired
    if (!AuthUtils.refreshPromise && !!AuthUtils.service?.accessToken && AuthUtils.isTokenExpired()) {
      AuthUtils.refreshPromise = refreshToken(false);
    }

    // If there is a pending refresh promise wait for it to resolve
    if (AuthUtils.refreshPromise) {
      await AuthUtils.refreshPromise;
      AuthUtils.refreshPromise = null;
    }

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
