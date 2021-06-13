import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthorized } from 'auth';

function withAuth(AuthComponent, permissions = []) {
  return props => {
    const router = useRouter();
    const [ready, setReady] = useState(false);
    const [redirecting, setRedirecting] = useState(false);
    const { initialized, isAuthenticated, isAuthorized } = useAuthorized(permissions);

    //
    // Do no rush to redirect if not authorized to view component
    // Wait for auth initialization before checks
    //
    useEffect(() => {
      if (initialized && !isAuthenticated && router.pathname !== '/auth/login') {
        // If not logged in, redirect to login page
        // const logout = localStorage.getItem('logout');
        // const query = !logout ? { redirect: router.pathname } : {};
        setRedirecting(true);
        router.push({ pathname: '/auth/login', query: { ...router.query, redirect: router.pathname } });
      } else if (initialized && !isAuthorized && router.pathname !== '/') {
        // If logged in but doesn't have valid permissions, redirect to home page
        setRedirecting(true);
        router.push({ pathname: '/' });
      }
      if (initialized) setReady(true);
    }, [initialized, isAuthenticated, isAuthorized, router]);

    if (!ready || redirecting) return null;
    return (
      <AuthComponent {...props} />
    );
  };
}

export default withAuth;
