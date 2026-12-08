import Image from 'next/image';
import styles from 'components/auth/social/social-components.module.scss';

const TwitterLogin = ({ onClick }: { onClick: () => void }) => (
  <button onClick={onClick} className={styles.socialButton}>
    <Image width={25} height={25} src="/img/twitter.svg" alt="twitter" className={styles.socialIcon} />
    <div className={styles.socialText}>Continue with Twitter</div>
  </button>
);


export default TwitterLogin;
