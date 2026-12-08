import Image from 'next/image';
import styles from 'components/auth/social/social-components.module.scss';

const GoogleLogin = ({ onClick }: { onClick: () => void }) => (
  <button onClick={onClick} className={styles.socialButton}>
    <Image width={25} height={25} src="/img/google.svg" alt="google" className={styles.socialIcon} />
    <div className={styles.socialText}>Continue with Google</div>
  </button>
);


export default GoogleLogin;
