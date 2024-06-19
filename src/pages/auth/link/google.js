import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { googleLogin } from 'auth/auth-actions';
import ROUTES from 'utils/vars/routes';
import LayoutDefault from 'components/layout/LayoutDefault';
import useGoogleLanding from 'components/auth/social/google/useGoogleLanding';

const AuthGoogleLinkLanding = () => {
  const router = useRouter();
  const data = useGoogleLanding(router);

  useEffect(() => {
    const { error, authRedirect, ...other } = data;
    if (!error) {
      googleLogin(other)
        .then(() => router.push(ROUTES.SETTINGS_LINKED_ACCOUNTS));
    } else {
      router.push(authRedirect ?? ROUTES.HOME);
    }
  }, [data, router]);

  if (data.error) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to connect with Google.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthGoogleLinkLanding;
