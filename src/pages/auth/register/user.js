import { withAuthRedirect } from 'auth';
import useI18n from 'i18n/useI18n';
import useRegister from 'hooks/auth/useRegister';
import LayoutDefault from 'components/layout/LayoutDefault';
import RegisterForm from 'components/auth/register/RegisterForm';

const UserRegisterPage = () => {
  const { t } = useI18n();
  const { errors, onSubmit } = useRegister(['role.user']);
  return (
    <LayoutDefault>
      <RegisterForm
        title="auth.register.user.title"
        errors={errors}
        onSubmit={onSubmit}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuthRedirect(UserRegisterPage);
