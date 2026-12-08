import { useEffect, type ComponentType } from 'react';
import { useRouter } from 'next/router';
import { useAuthenticated } from 'auth/auth-store';
import ROUTES from 'utils/vars/routes';
import { safeLocalPath } from 'utils/helpers/router-helpers';

export default function withRedirectAuthenticated<P extends object>(Component: ComponentType<P>) {
  // eslint-disable-next-line react/display-name
  return (props: P) => {
    const router = useRouter();
    const { initialized, isAuthenticated } = useAuthenticated();

    useEffect(() => {
      if (initialized && isAuthenticated) {
        router.push(safeLocalPath(router.query.redirect) ?? ROUTES.HOME);
      }
    // isAuthenticated is not a dependency on purpose
    // When initialized changes to true, isAuthenticated also comes with the updated value.
    // So by omitting it from the dependency array, we prevent redirect from auth page.
    // We only want to redirect in case of landing on auth pages and already logged in.
    // In the process of register/login we want to manually trigger the redirect to the onboarding wizard.
    // eslint-disable-next-line
    }, [initialized, router]);

    if (!initialized) return null;
    if (initialized && isAuthenticated) return null;
    return (
      <Component {...props} />
    );
  };
}
