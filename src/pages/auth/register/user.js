import { withAuthRedirect } from 'auth';
import useI18n from 'i18n/useI18n';
import useRegister from 'hooks/auth/useRegister';
import LayoutDefault from 'components/layout/LayoutDefault';
import RegisterForm from 'components/auth/register/RegisterForm';
import SocialButtons from 'components/auth/social/SocialButtons';

const UserRegisterPage = () => {
  const { t } = useI18n();
  const { errors, onSubmit, onFacebook, onTwitter, onGoogle } = useRegister(['role.user']);
  return (
    <LayoutDefault>
      <RegisterForm
        title="auth.register.user.title"
        errors={errors}
        onSubmit={onSubmit}
        t={t}
      />
      <SocialButtons
        onFacebook={onFacebook}
        onTwitter={onTwitter}
        onGoogle={onGoogle}
      />
    </LayoutDefault>
  );
};

export default withAuthRedirect(UserRegisterPage);
