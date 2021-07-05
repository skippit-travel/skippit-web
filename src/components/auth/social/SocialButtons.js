import PropTypes from 'prop-types';
import FacebookLogin from 'components/auth/social/facebook/FacebookLogin';
import TwitterLogin from 'components/auth/social/twitter/TwitterLogin';
import GoogleLogin from 'components/auth/social/google/GoogleLogin';
import styled from 'styled-components';

const ContainerSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xxsmall};
`;

const SocialButtons = ({ onFacebook, onTwitter, onGoogle }) => (
  <ContainerSC>
    <FacebookLogin scope="email" onSuccess={onFacebook} />
    <TwitterLogin onClick={onTwitter} />
    <GoogleLogin onClick={onGoogle} />
  </ContainerSC>
);

SocialButtons.propTypes = {
  onFacebook: PropTypes.func.isRequired,
  onTwitter: PropTypes.func.isRequired,
  onGoogle: PropTypes.func.isRequired,
};

export default SocialButtons;
