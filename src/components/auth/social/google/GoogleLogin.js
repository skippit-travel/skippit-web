import PropTypes from 'prop-types';
import { SocialButton, SocialIcon, SocialText } from 'components/auth/social/social-styled';

const GoogleLogin = ({ onClick }) => (
  <SocialButton onClick={onClick}>
    <SocialIcon
      width={25}
      height={25}
      src="/img/google.svg"
      alt="google"
    />
    <SocialText>
      Continue with Google
    </SocialText>
  </SocialButton>
);

GoogleLogin.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default GoogleLogin;
