import api from 'actions/api';
import { paths } from 'actions/paths';

export type SocialContext = 'login' | 'link';

export function facebookLogin(data: unknown, context: SocialContext = 'login') {
  return api.post(`${paths.authFacebook}/${context}`, data);
}
export function twitterLogin(data: unknown, context: SocialContext = 'login') {
  return api.post(`${paths.authTwitter}/${context}`, data);
}
export function googleLogin(data: unknown, context: SocialContext = 'login') {
  return api.post(`${paths.authGoogle}/${context}`, data);
}
