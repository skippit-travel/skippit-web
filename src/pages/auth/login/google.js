import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { googleLogin } from 'auth/auth-actions';
import ROUTES from 'utils/vars/routes';
import LayoutDefault from 'components/layout/LayoutDefault';
import useGoogleLanding from 'components/auth/social/google/useGoogleLanding';

const AuthGoogleLoginLanding = () => {
  const router = useRouter();
  const { error, authFrom, roles, authenticationCode } = useGoogleLanding(router);

  useEffect(() => {
    if (!error && roles?.length && authenticationCode) {
      googleLogin({ roles, authenticationCode })
        .then(() => router.push(authFrom ?? ROUTES.HOME));
    }
  }, []);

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
