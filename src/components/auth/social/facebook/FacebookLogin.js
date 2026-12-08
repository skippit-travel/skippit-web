import PropTypes from 'prop-types';
import useLoadFacebook from 'components/auth/social/facebook/useLoadFacebook';
import Image from 'next/image';
import styles from 'components/auth/social/social-components.module.scss';

const SocialButtonFacebook = ({ scope, onSuccess }) => {
  const facebook = useLoadFacebook();

  function onClick() {
    if (!facebook) return;

    facebook.login(
      res => {
        if (res.authResponse?.accessToken) {
          onSuccess(res.authResponse.accessToken);
        }
      },
      { scope }
    );
  }

  if (!facebook) return null;
  return (
    <button onClick={onClick} className={styles.socialButton}>
      <Image width={25} height={25} src="/img/facebook.svg" alt="facebook" className={styles.socialIcon} />
      <div className={styles.socialText}>Continue with Facebook</div>
    </button>
  );
};

SocialButtonFacebook.propTypes = {
  scope: PropTypes.string.isRequired,
  onSuccess: PropTypes.func.isRequired,
};

export default SocialButtonFacebook;
