import useI18n from 'i18n/use-i18n';
import SocialButton from 'components/auth/social/social-button';
import FacebookLogin from 'components/auth/social/facebook/facebook-login';

type Props = {
  onFacebook: (token: string) => Promise<void>;
  onTwitter: () => void;
  onGoogle: () => void;
};

const SocialButtons = ({ onFacebook, onTwitter, onGoogle }: Props) => {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-3">
      <SocialButton icon="/img/google.svg" label={t('auth.social.google')} onClick={onGoogle} />
      <FacebookLogin scope="email" onSuccess={onFacebook} />
      <SocialButton icon="/img/twitter.svg" label={t('auth.social.twitter')} onClick={onTwitter} />
    </div>
  );
};

export default SocialButtons;
