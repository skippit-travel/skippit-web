export default function useGoogleLanding(router) {
  const { code, error } = router.query;
  const roles = localStorage.getItem('authRoles');
  const authFrom = localStorage.getItem('authFrom');

  localStorage.removeItem('authRoles');
  localStorage.removeItem('authFrom');

  return {
    roles: JSON.parse(roles),
    authFrom,
    error,
    authenticationCode: code,
  };
}
