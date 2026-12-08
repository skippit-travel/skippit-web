import PropTypes from 'prop-types';
import Image from 'next/image';
import styles from 'components/auth/social/social-components.module.scss';

const TwitterLogin = ({ onClick }) => (
  <button onClick={onClick} className={styles.socialButton}>
    <Image width={25} height={25} src="/img/twitter.svg" alt="twitter" className={styles.socialIcon} />
    <div className={styles.socialText}>Continue with Twitter</div>
  </button>
);

TwitterLogin.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default TwitterLogin;
