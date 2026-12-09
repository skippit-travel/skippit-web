import useI18n from 'i18n/use-i18n';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import withRedirectAuthenticated from 'auth/with-redirect-authenticated';
import useRegister from 'hooks/auth/use-register';
import AuthContainer from 'components/auth/auth-container';
import { AuthLink } from 'components/auth/auth-components';
import RegisterForm from 'components/auth/register/register-form';
import SocialDivider from 'components/auth/social/social-divider';
import SocialButtons from 'components/auth/social/social-buttons';

const BusinessRegisterPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { errors, onSubmit, onFacebook, onTwitter, onGoogle } = useRegister(['role.user', 'role.business']);
  return (
    <AuthContainer
      title={t('BusinessRegisterPage.title')}
      subtitle={<>{t('auth.login.prompt')} <AuthLink href={{ pathname: ROUTES.AUTH_LOGIN, query: router.query }}>{t('auth.login.login')}</AuthLink></>}
    >
      <RegisterForm errors={errors} onSubmit={onSubmit} />
      <SocialDivider />
      <SocialButtons onFacebook={onFacebook} onTwitter={onTwitter} onGoogle={onGoogle} />
    </AuthContainer>
  );
};

export default withRedirectAuthenticated(BusinessRegisterPage);
