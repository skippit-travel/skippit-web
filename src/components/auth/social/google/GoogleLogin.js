import PropTypes from 'prop-types';
import { SocialButtonSC, SocialIconSC, SocialTextSC } from 'components/auth/social/social-styled';

const GoogleLogin = ({ onClick }) => (
  <SocialButtonSC onClick={onClick}>
    <SocialIconSC
      width={25}
      height={25}
      src="/img/google.svg"
      alt="google"
    />
    <SocialTextSC>
      Continue with Google
    </SocialTextSC>
  </SocialButtonSC>
);

GoogleLogin.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default GoogleLogin;
