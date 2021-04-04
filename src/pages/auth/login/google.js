import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { googleLogin } from 'auth/auth-actions';
import ROUTES from 'utils/vars/routes';
import LayoutDefault from 'components/layout/LayoutDefault';
import useGoogleLanding from 'components/auth/social/google/useGoogleLanding';

const AuthGoogleLoginLanding = () => {
  const router = useRouter();
  const data = useGoogleLanding(router);

  useEffect(() => {
    const { error, authFrom, ...other } = data;
    if (!error) {
      googleLogin(other);
    } else {
      router.push(authFrom ?? ROUTES.HOME);
    }
  }, [data, router]);

  if (data.error) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to login with Google.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthGoogleLoginLanding;
