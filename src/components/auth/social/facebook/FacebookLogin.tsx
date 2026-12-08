import useLoadFacebook from 'components/auth/social/facebook/useLoadFacebook';
import Image from 'next/image';
import styles from 'components/auth/social/social-components.module.scss';

type Props = { scope: string; onSuccess: (accessToken: string) => void };

const SocialButtonFacebook = ({ scope, onSuccess }: Props) => {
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


export default SocialButtonFacebook;
