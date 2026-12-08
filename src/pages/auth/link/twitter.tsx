import LayoutDefault from 'components/layout/LayoutDefault';
import useSocialLanding from 'components/auth/social/useSocialLanding';

const AuthTwitterLinkLanding = () => {
  const failed = useSocialLanding('twitter', 'link');

  if (failed) {
    return (
      <LayoutDefault>
        <div>An error occurred while trying to connect with Twitter.</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default AuthTwitterLinkLanding;
