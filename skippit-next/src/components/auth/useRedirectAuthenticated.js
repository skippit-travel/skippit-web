import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthenticated } from 'auth';

export default function useRedirectAuthenticated() {
  const router = useRouter();
  const { isAuthenticated } = useAuthenticated();

  useEffect(() => {
    if (isAuthenticated) router.push('/');
  }, [isAuthenticated]);
}
