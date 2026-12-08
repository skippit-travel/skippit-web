import useI18n from 'i18n/use-i18n';
import withRedirectAuthenticated from 'auth/with-redirect-authenticated';
import useRegister from 'hooks/auth/use-register';
import AuthContainer from 'components/auth/auth-container';
import LayoutDefault from 'components/layout/layout-default';
import RegisterForm from 'components/auth/register/register-form';
import SocialDivider from 'components/auth/social/social-divider';
import SocialButtons from 'components/auth/social/social-buttons';

const UserRegisterPage = () => {
  const { t } = useI18n();
  const { errors, onSubmit, onFacebook, onTwitter, onGoogle } = useRegister(['role.user']);
  return (
    <LayoutDefault>
      <AuthContainer title={t('UserRegisterPage.title')}>
        <RegisterForm errors={errors} onSubmit={onSubmit} />
        <SocialDivider />
        <SocialButtons onFacebook={onFacebook} onTwitter={onTwitter} onGoogle={onGoogle} />
      </AuthContainer>
    </LayoutDefault>
  );
};

export default withRedirectAuthenticated(UserRegisterPage);
