import api from 'actions/api';
import { paths } from 'actions/paths';

export function facebookLogin(data, context = 'login') {
  return api.post(`${paths.authFacebook}/${context}`, data);
}
export function twitterLogin(data, context = 'login') {
  return api.post(`${paths.authTwitter}/${context}`, data);
}
export function googleLogin(data, context = 'login') {
  return api.post(`${paths.authGoogle}/${context}`, data);
}
