import { withAuthRedirect } from 'auth';
import useI18n from 'i18n/useI18n';
import useRegister from 'hooks/auth/useRegister';
import LayoutDefault from 'components/layout/LayoutDefault';
import RegisterForm from 'components/auth/register/RegisterForm';

const BusinessRegisterPage = () => {
  const { t } = useI18n();
  const { errors, onSubmit } = useRegister(['role.user', 'role.business']);
  return (
    <LayoutDefault>
      <RegisterForm
        title="auth.register.business.title"
        error={errors}
        onSubmit={onSubmit}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuthRedirect(BusinessRegisterPage);
