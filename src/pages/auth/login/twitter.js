import LayoutDefault from 'components/layout/LayoutDefault';
import useSocialLanding from 'components/auth/social/useSocialLanding';

const AuthTwitterLoginLanding = () => {
  const failed = useSocialLanding('twitter', 'login');

  if (failed) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to login with Twitter.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthTwitterLoginLanding;
