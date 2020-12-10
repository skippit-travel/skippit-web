import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthenticated } from 'auth';

export default function withAuthRedirect(Component, redirect = true) {
  return props => {
    const router = useRouter();
    const { initialized, isAuthenticated } = useAuthenticated();

    useEffect(() => {
      if (isAuthenticated && redirect) {
        const { from } = router.query;
        router.push(from ?? '/');
      }
    }, [isAuthenticated]);

    if (!initialized) return null;
    if (initialized && isAuthenticated) return null;
    return (
      <Component {...props} />
    );
  };
}
