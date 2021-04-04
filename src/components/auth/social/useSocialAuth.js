import { useRouter } from 'next/router';
import Role from 'auth/Role';
import AuthUtils from 'auth/AuthUtils';
import { Backend, ajaxService } from 'actions';

export default function useSocialAuth({ context = 'login', roles = [Role.USER] }) {
  const router = useRouter();

  //
  // Facebook Login
  //
  function facebookLogin(token) {
    return ajaxService.post(Backend.OAUTH_FACEBOOK, { roles, fbAccessToken: token }, { params: 'connect' })
      .then(res => AuthUtils.load(res.data));
  }

  //
  // Twitter Login
  //
  function twitterRedirect() {
    return ajaxService.post(Backend.OAUTH_TWITTER_URL, null, { params: { context } })
      .then(res => {
        localStorage.setItem('authRoles', JSON.stringify(roles));
        localStorage.setItem('twitterToken', res.data.token);
        localStorage.setItem('twitterTokenSecret', res.data.tokenSecret);
        const authFrom = router.query.from;
        if (authFrom) {
          localStorage.setItem('authFrom', JSON.stringify(authFrom));
        }
        window.location.href = res.data.authUrl;
      });
  }

  //
  // Google Login
  //
  function onGoogleLogin() {
    return ajaxService.post(Backend.OAUTH_GOOGLE_URL, { context })
      .then(res => {
        localStorage.setItem('authRoles', JSON.stringify(roles));
        const authFrom = router.query.from;
        if (authFrom) {
          localStorage.setItem('authFrom', JSON.stringify(authFrom));
        }
        window.location.href = res.data;
      });
  }

  return { facebookLogin, twitterRedirect, onGoogleLogin };
}
