import { useRouter } from 'next/router';
import Role from 'auth/Role';
import { Backend, ajaxService } from 'actions';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { facebookLogin } from 'auth/auth-actions';

export default function useSocialAuth({ context = 'login', roles = [Role.USER] }) {
  const router = useRouter();

  //
  // Facebook Login
  //
  function facebookSuccess(token) {
    return facebookLogin({ roles, fbAccessToken: token })
      .then(res => {
        if (res.status === HttpResponseCode.CREATED) {
          router.push(ROUTES.REGISTER_PHOTO);
        } else {
          const { redirect, ...query } = router.query;
          router.push({ pathname: redirect ?? ROUTES.HOME, query });
        }
      });
  }

  //
  // Twitter Login
  //
  function twitterRedirect() {
    return ajaxService.post(Backend.AUTHENTICATION_TWITTER_URL, null, { params: { context } })
      .then(res => {
        localStorage.setItem('authRoles', JSON.stringify(roles));
        localStorage.setItem('twitterToken', res.data.token);
        localStorage.setItem('twitterTokenSecret', res.data.tokenSecret);
        const authRedirect = router.query.redirect;
        if (authRedirect) {
          localStorage.setItem('authRedirect', authRedirect);
        }
        window.location.href = res.data.authUrl;
      });
  }

  //
  // Google Login
  //
  function googleRedirect() {
    return ajaxService.post(Backend.AUTHENTICATION_GOOGLE_URL, null, { params: { context } })
      .then(res => {
        localStorage.setItem('authRoles', JSON.stringify(roles));
        const authRedirect = router.query.redirect;
        if (authRedirect) {
          localStorage.setItem('authRedirect', authRedirect);
        }
        window.location.href = res.data;
      });
  }

  return { facebookSuccess, twitterRedirect, googleRedirect };
}
