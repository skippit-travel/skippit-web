import { useRouter } from 'next/router';
import Role from 'auth/Role';
import { Backend, ajaxService } from 'actions';
import { facebookLogin } from 'auth/auth-actions';

export default function useSocialAuth({ context = 'login', roles = [Role.USER] }) {
  const router = useRouter();

  //
  // Facebook Login
  //
  function facebookSuccess(token) {
    return facebookLogin({ roles, fbAccessToken: token });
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
  function googleRedirect() {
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

  return { facebookSuccess, twitterRedirect, googleRedirect };
}
