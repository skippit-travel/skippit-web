import { useEffect } from 'react';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import { useAuthenticated } from 'auth';

export default function withRedirectAuthenticated(Component) {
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
    }, [initialized]);

    if (!initialized) return null;
    if (initialized && isAuthenticated) return null;
    return (
      <Component {...props} />
    );
  };
}
