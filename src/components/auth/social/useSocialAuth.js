import { useRouter } from 'next/router';
import Role from 'auth/Role';
import { Backend, ajaxService } from 'actions';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { facebookLogin } from 'auth/auth-actions';
import { getRedirect } from 'utils/helpers/router-helpers';
import { createState, startAttempt } from 'components/auth/social/social-attempts';

export default function useSocialAuth({ context = 'login', roles = [Role.USER] }) {
  const router = useRouter();

  //
  // Facebook Login
  //
  function facebookSuccess(token) {
    return facebookLogin({ roles, fbAccessToken: token }, context)
      .then(res => {
        if (res.status === HttpResponseCode.CREATED) {
          router.push(ROUTES.REGISTER_PHOTO);
        } else {
          router.push(getRedirect(router.query, ROUTES.HOME));
        }
      });
  }

  //
  // Twitter Login
  //
  function twitterRedirect() {
    return ajaxService.post(Backend.AUTHENTICATION_TWITTER_URL, null, { params: { context } })
      .then(res => {
        const { token, tokenSecret, authUrl } = res.data;
        startAttempt('twitter', context, { roles, returnPath: router.query.redirect, token, tokenSecret });
        window.location.href = authUrl;
      });
  }

  //
  // Google Login
  //
  function googleRedirect() {
    const state = createState();
    return ajaxService.post(Backend.AUTHENTICATION_GOOGLE_URL, null, { params: { context, state } })
      .then(res => {
        startAttempt('google', context, { roles, returnPath: router.query.redirect, state });
        window.location.href = res.data;
      });
  }

  return { facebookSuccess, twitterRedirect, googleRedirect };
}
