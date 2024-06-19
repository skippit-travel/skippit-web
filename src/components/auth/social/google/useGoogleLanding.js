export default function useGoogleLanding(router) {
  const { code, error } = router.query;
  const roles = localStorage.getItem('authRoles');
  const authRedirect = localStorage.getItem('authRedirect');

  localStorage.removeItem('authRoles');
  localStorage.removeItem('authRedirect');

  return {
    roles: JSON.parse(roles),
    authRedirect,
    error,
    authenticationCode: code,
  };
}
