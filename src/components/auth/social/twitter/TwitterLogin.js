import PropTypes from 'prop-types';
import { SocialButton, SocialIcon, SocialText } from 'components/auth/social/social-styled';

const TwitterLogin = ({ onClick }) => (
  <SocialButton onClick={onClick}>
    <SocialIcon
      width={25}
      height={25}
      src="/img/twitter.svg"
      alt="twitter"
    />
    <SocialText>
      Continue with Twitter
    </SocialText>
  </SocialButton>
);

TwitterLogin.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default TwitterLogin;
