import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthenticated } from 'auth';
import ROUTES from 'utils/vars/routes';
import { safeLocalPath } from 'utils/helpers/router-helpers';

export default function useRedirectAuthenticated() {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialized, router]);
}
