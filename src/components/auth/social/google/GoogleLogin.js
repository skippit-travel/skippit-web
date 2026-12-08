import PropTypes from 'prop-types';
import Image from 'next/image';
import styles from 'components/auth/social/social-components.module.scss';

const GoogleLogin = ({ onClick }) => (
  <button onClick={onClick} className={styles.socialButton}>
    <Image width={25} height={25} src="/img/google.svg" alt="google" className={styles.socialIcon} />
    <div className={styles.socialText}>Continue with Google</div>
  </button>
);

GoogleLogin.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default GoogleLogin;
