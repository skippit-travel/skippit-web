export default function useTwitterLanding(router) {
  const { denied, oauth_token, oauth_verifier } = router.query;
  const roles = localStorage.getItem('authRoles');
  const authFrom = localStorage.getItem('authFrom');
  const token = localStorage.getItem('twitterToken');
  const tokenSecret = localStorage.getItem('twitterTokenSecret');

  localStorage.removeItem('authRoles');
  localStorage.removeItem('authFrom');
  localStorage.removeItem('twitterToken');
  localStorage.removeItem('twitterTokenSecret');

  return {
    roles: JSON.parse(roles),
    authFrom,
    token,
    tokenSecret,
    denied,
    oauthToken: oauth_token,
    oauthVerifier: oauth_verifier,
  };
}
