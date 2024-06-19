import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { twitterLogin } from 'auth/auth-actions';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import LayoutDefault from 'components/layout/LayoutDefault';
import useTwitterLanding from 'components/auth/social/twitter/useTwitterLanding';

const AuthTwitterLoginLanding = () => {
  const router = useRouter();
  const {
    denied,
    authRedirect,
    roles,
    token,
    tokenSecret,
    oauthToken,
    oauthVerifier,
  } = useTwitterLanding(router);

  useEffect(() => {
    if (!denied && roles?.length && token && tokenSecret && oauthToken && oauthVerifier) {
      twitterLogin({ roles, token, tokenSecret, oauthToken, oauthVerifier })
        .then(res => {
          if (res.status === HttpResponseCode.CREATED) {
            router.push(ROUTES.REGISTER_PHOTO);
          } else {
            router.push(authRedirect ?? ROUTES.HOME);
          }
        });
    }
  }, [authRedirect, denied, oauthToken, oauthVerifier, roles, router, token, tokenSecret]);

  if (denied) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to login with Twitter.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthTwitterLoginLanding;
