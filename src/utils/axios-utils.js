import axios from 'axios';

export function setContentTypeHeader(type) {
  axios.defaults.headers.post['Content-Type'] = `${type}`;
  axios.defaults.headers.put['Content-Type'] = `${type}`;
}

export function setAuthHeader(jwt) {
  if (jwt) {
    axios.defaults.headers.common.Authorization = `Bearer ${jwt}`;
  }
  else {
    delete axios.defaults.headers.common.Authorization;
  }
}

export function getInterceptorData(config) {
  return JSON.parse(config?.data ?? '{}');
}
