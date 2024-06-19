import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { twitterLogin } from 'auth/auth-actions';
import ROUTES from 'utils/vars/routes';
import LayoutDefault from 'components/layout/LayoutDefault';
import useTwitterLanding from 'components/auth/social/twitter/useTwitterLanding';

const AuthTwitterLinkLanding = () => {
  const router = useRouter();
  const data = useTwitterLanding(router);

  useEffect(() => {
    const { denied, authRedirect, ...other } = data;
    if (!denied) {
      twitterLogin(other, 'link')
        .then(() => router.push(ROUTES.SETTINGS_LINKED_ACCOUNTS));
    } else {
      router.push(authRedirect ?? ROUTES.HOME);
    }
  }, [data, router]);

  if (data.denied) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to connect with Twitter.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthTwitterLinkLanding;
