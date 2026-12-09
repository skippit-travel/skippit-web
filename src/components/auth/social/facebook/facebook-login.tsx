import useI18n from 'i18n/use-i18n';
import useLoadFacebook from 'hooks/auth/use-load-facebook';
import SocialButton from 'components/auth/social/social-button';

type Props = { scope: string; onSuccess: (accessToken: string) => void };

const SocialButtonFacebook = ({ scope, onSuccess }: Props) => {
  const { t } = useI18n();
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
  return <SocialButton icon="/img/facebook.svg" label={t('auth.social.facebook')} onClick={onClick} />;
};

export default SocialButtonFacebook;
