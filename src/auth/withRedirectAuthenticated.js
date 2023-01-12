import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthenticated } from 'auth';
import ROUTES from 'utils/vars/routes';

export default function withRedirectAuthenticated(Component) {
  // eslint-disable-next-line react/display-name
  return props => {
    const router = useRouter();
    const { initialized, isAuthenticated } = useAuthenticated();

    useEffect(() => {
      if (initialized && isAuthenticated) {
        const { redirect } = router.query;
        router.push(redirect ?? ROUTES.HOME);
      }
    // isAuthenticated is not a dependency on purpose
    // we only want this check on land
    }, [initialized, isAuthenticated, router]);

    if (!initialized) return null;
    if (initialized && isAuthenticated) return null;
    return (
      <Component {...props} />
    );
  };
}
