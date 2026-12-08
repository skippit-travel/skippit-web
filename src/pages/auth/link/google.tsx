import LayoutDefault from 'components/layout/LayoutDefault';
import useSocialLanding from 'components/auth/social/useSocialLanding';

const AuthGoogleLinkLanding = () => {
  const failed = useSocialLanding('google', 'link');

  if (failed) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to connect with Google.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthGoogleLinkLanding;
