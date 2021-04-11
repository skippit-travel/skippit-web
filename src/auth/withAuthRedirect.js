import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthenticated } from 'auth';

export default function withAuthRedirect(Component) {
  return props => {
    const router = useRouter();
    const { initialized, isAuthenticated } = useAuthenticated();

    useEffect(() => {
      if (initialized && isAuthenticated) {
        const { from } = router.query;
        router.push(from ?? '/');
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
