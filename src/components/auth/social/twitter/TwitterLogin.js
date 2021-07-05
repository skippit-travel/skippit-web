import PropTypes from 'prop-types';
import { SocialButtonSC, SocialIconSC, SocialTextSC } from 'components/auth/social/social-styled';

const TwitterLogin = ({ onClick }) => (
  <SocialButtonSC onClick={onClick}>
    <SocialIconSC
      width={25}
      height={25}
      src="/img/twitter.svg"
      alt="twitter"
    />
    <SocialTextSC>
      Continue with Twitter
    </SocialTextSC>
  </SocialButtonSC>
);

TwitterLogin.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default TwitterLogin;
