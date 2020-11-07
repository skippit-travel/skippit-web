import axios from 'axios';
import qs from 'query-string';
import { AuthUtils } from 'auth';
import { refreshToken } from 'auth/auth-actions';
import { loadingService } from 'components/general/loading';

function getParams(params) {
  if (!params) return ['', {}];
  if (typeof params !== 'object') {
    return [params, {}];
  }
  const { path, ...other } = params;
  return [path || '', other || {}];
}

class AjaxService {
  async ajax({ showLoading = true, ...config }) {
    if (showLoading) loadingService.show();
    // TODO: not sure if we need this here
    // const configNew = AuthUtils.setAxiosAuthHeader(config);
    const configNew = config;

    // If there is no pending refresh promise and there is an existing access token but is expired
    if (!AuthUtils.refreshPromise && !!AuthUtils.service?.accessToken && AuthUtils.isTokenExpired()) {
      AuthUtils.refreshPromise = refreshToken(false);
    }

    // If there is a pending refresh promise wait for it to resolve
    if (AuthUtils.refreshPromise) {
      await AuthUtils.refreshPromise;
      AuthUtils.refreshPromise = null;
    }

    let json;
    try {
      const res = await axios(configNew);
      json = await res.data;
    } catch (error) {
      console.log(error);
      throw error;
    } finally {
      if (showLoading) loadingService.hide();
    }
    return json;
  }

  async get(call, params, config) {
    const [pathParam, queryParams] = getParams(params);
    return this.ajax({
      ...config,
      method: 'get',
      url: `${call.url}/${pathParam}`,
      params: queryParams,
      paramsSerializer: params => qs.stringify(params),
    });
  }

  async post(call, data, config) {
    return this.ajax({
      url: call.url, method: 'post', data, ...config
    });
  }

  async put(call, data, config) {
    return this.ajax({
      url: call.url, method: 'put', data, ...config
    });
  }

  async delete(call, params, config) {
    const [pathParam, queryParams] = getParams(params);
    return this.ajax({
      ...config,
      method: 'delete',
      url: `${call.url}/${pathParam}`,
      params: queryParams,
      paramsSerializer: params => qs.stringify(params),
    });
  }

  async batch(calls, config = {}) {
    const { showLoading = true } = config;
    if (showLoading) loadingService.show();
    const promises = calls.map(call => this.ajax({
      ...call, url: call.call.url, showLoading: false,
    }));
    const res = await Promise.all(promises);
    const resFormatted = {};
    res.forEach((r, index) => {
      resFormatted[calls[index].call.code] = r;
    });
    if (showLoading) loadingService.hide();
    return resFormatted;
  }
}

const ajaxService = new AjaxService();
export { AjaxService, ajaxService };
