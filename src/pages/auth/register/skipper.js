import { withAuthRedirect } from 'auth';
import useI18n from 'i18n/useI18n';
import useRegister from 'hooks/auth/useRegister';
import LayoutDefault from 'components/layout/LayoutDefault';
import RegisterForm from 'components/auth/register/RegisterForm';
import SocialButtons from 'components/auth/social/SocialButtons';
import styled from 'styled-components';

const SkipperRegisterLayoutSC = styled(LayoutDefault)`
  main {
    align-items: center;
  }
`;

const BusinessRegisterPage = () => {
  const { t } = useI18n();
  const { errors, onSubmit, onFacebook, onTwitter, onGoogle } = useRegister(['role.user', 'role.business']);
  return (
    <SkipperRegisterLayoutSC>
      <RegisterForm
        title="auth.register.business.title"
        errors={errors}
        onSubmit={onSubmit}
        t={t}
      />
      <SocialButtons
        onFacebook={onFacebook}
        onTwitter={onTwitter}
        onGoogle={onGoogle}
      />
    </SkipperRegisterLayoutSC>
  );
};

export default withAuthRedirect(BusinessRegisterPage);
