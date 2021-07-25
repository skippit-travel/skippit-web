import PropTypes from 'prop-types';
import useLoadFacebook from 'components/auth/social/facebook/useLoadFacebook';
import { SocialButtonSC, SocialIconSC, SocialTextSC } from 'components/auth/social/social-styled';

// eslint-disable-next-line
const getIsMobile = () => {
  let isMobile = false;
  try {
    isMobile = !!(
      (window.navigator && window.navigator.standalone)
      || navigator.userAgent.match('CriOS')
      || navigator.userAgent.match(/mobile/i)
    );
  } catch (ex) {
    // continue regardless of error
  }
  return isMobile;
};

const SocialButtonFacebook = ({ scope, onSuccess }) => {
  const facebook = useLoadFacebook();

  function onClick() {
    if (!facebook) return;

    // TODO: In mobile we should redirect instead of using the popup
    // if ( getIsMobile() ) {
    //     // Use query-string plugin instead of custom getParamsFromObject
    //     window.location.href = `//www.facebook.com/dialog/oauth${getParamsFromObject(params)}`;
    // }
    // else {
    facebook.login(res => {
      if (res.authResponse?.accessToken) {
        onSuccess(res.authResponse.accessToken);
      }
    }, { scope });
    // }
  }

  if (!facebook) return null;
  return (
    <SocialButtonSC onClick={onClick}>
      <SocialIconSC
        width={25}
        height={25}
        src="/img/facebook.svg"
        alt="facebook"
      />
      <SocialTextSC>
        Continue with Facebook
      </SocialTextSC>
    </SocialButtonSC>
  );
};

SocialButtonFacebook.propTypes = {
  scope: PropTypes.string.isRequired,
  onSuccess: PropTypes.func.isRequired,
};

export default SocialButtonFacebook;
