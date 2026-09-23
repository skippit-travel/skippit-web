import LayoutDefault from 'components/layout/LayoutDefault';
import useSocialLanding from 'components/auth/social/useSocialLanding';

const AuthGoogleLoginLanding = () => {
  const failed = useSocialLanding('google', 'login');

  if (failed) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to login with Google.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthGoogleLoginLanding;
