import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from 'auth';

export default function useRedirectAuthenticated() {
	const router = useRouter();
	const { isAuthenticated } = useAuth();

	useEffect(() => {
		if ( isAuthenticated ) router.push("/");
	}, [isAuthenticated]);
}