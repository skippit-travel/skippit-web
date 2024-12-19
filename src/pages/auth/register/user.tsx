import useI18n from 'i18n/useI18n';
import { withRedirectAuthenticated } from 'auth';
import useRegister from 'hooks/auth/useRegister';
import AuthContainer from 'components/auth/AuthContainer';
import LayoutDefault from 'components/layout/LayoutDefault';
import RegisterForm from 'components/auth/register/RegisterForm';
import SocialDivider from 'components/auth/social/SocialDivider';
import SocialButtons from 'components/auth/social/SocialButtons';

const UserRegisterPage = () => {
  const { t } = useI18n();
  const { errors, onSubmit, onFacebook, onTwitter, onGoogle } = useRegister(['role.user']);
  return (
    <LayoutDefault>
      <AuthContainer title={t('auth.register.user.title')}>
        <RegisterForm
          errors={errors}
          onSubmit={onSubmit}
        />
        <SocialDivider />
        <SocialButtons
          onFacebook={onFacebook}
          onTwitter={onTwitter}
          onGoogle={onGoogle}
        />
      </AuthContainer>
    </LayoutDefault>
  );
};

export default withRedirectAuthenticated(UserRegisterPage);
