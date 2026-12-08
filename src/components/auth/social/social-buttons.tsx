import GoogleLogin from 'components/auth/social/google/google-login';
import TwitterLogin from 'components/auth/social/twitter/twitter-login';
import FacebookLogin from 'components/auth/social/facebook/facebook-login';
import styles from 'components/auth/social/social-buttons.module.scss';

type Props = {
  onFacebook: (token: string) => Promise<void>;
  onTwitter: () => void;
  onGoogle: () => void;
  className?: string;
};

const SocialButtons = ({ onFacebook, onTwitter, onGoogle, className = '' }: Props) => (
  <div className={`${styles.container} ${className}`}>
    <FacebookLogin scope="email" onSuccess={onFacebook} />
    <TwitterLogin onClick={onTwitter} />
    <GoogleLogin onClick={onGoogle} />
  </div>
);

export default SocialButtons;
