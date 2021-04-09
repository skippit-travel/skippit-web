import PropTypes from 'prop-types';
import FacebookLogin from 'components/auth/social/facebook/FacebookLogin';
import TwitterLogin from 'components/auth/social/twitter/TwitterLogin';
import GoogleLogin from 'components/auth/social/google/GoogleLogin';

const SocialButtons = ({ onFacebook, onTwitter, onGoogle }) => (
  <div>
    <FacebookLogin scope="email" onSuccess={onFacebook} />
    <TwitterLogin onClick={onTwitter} />
    <GoogleLogin onClick={onGoogle} />
  </div>
);

SocialButtons.propTypes = {
  onFacebook: PropTypes.func.isRequired,
  onTwitter: PropTypes.func.isRequired,
  onGoogle: PropTypes.func.isRequired,
};

export default SocialButtons;
