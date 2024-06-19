import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { googleLogin } from 'auth/auth-actions';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import LayoutDefault from 'components/layout/LayoutDefault';
import useGoogleLanding from 'components/auth/social/google/useGoogleLanding';

const AuthGoogleLoginLanding = () => {
  const router = useRouter();
  const { error, authRedirect, roles, authenticationCode } = useGoogleLanding(router);

  useEffect(() => {
    if (!error && roles?.length && authenticationCode) {
      googleLogin({ roles, authenticationCode })
        .then(res => {
          if (res.status === HttpResponseCode.CREATED) {
            router.push(ROUTES.REGISTER_PHOTO);
          } else {
            router.push(authRedirect ?? ROUTES.HOME);
          }
        });
    }
  }, [authRedirect, authenticationCode, error, roles, router]);

  if (error) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to login with Google.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthGoogleLoginLanding;
