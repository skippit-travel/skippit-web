import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { twitterLogin } from 'auth/auth-actions';
import ROUTES from 'utils/vars/routes';
import LayoutDefault from 'components/layout/LayoutDefault';
import useTwitterLanding from 'components/auth/social/twitter/useTwitterLanding';

const AuthTwitterLoginLanding = () => {
  const router = useRouter();
  const data = useTwitterLanding(router);

  useEffect(() => {
    const { authFrom, denied, ...other } = data;
    if (!denied) {
      twitterLogin(other);
    } else {
      router.push(authFrom ?? ROUTES.HOME);
    }
  }, [data, router]);

  if (data.denied) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to login with Twitter.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthTwitterLoginLanding;
