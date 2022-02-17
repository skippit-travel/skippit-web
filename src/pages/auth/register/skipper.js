import { withRedirectAuthenticated } from 'auth';
import useI18n from 'i18n/useI18n';
import useRegister from 'hooks/auth/useRegister';
import LayoutDefault from 'components/layout/LayoutDefault';
import RegisterForm from 'components/auth/register/RegisterForm';
import SocialDivider from 'components/auth/social/SocialDivider';
import SocialButtons from 'components/auth/social/SocialButtons';
import styled from 'styled-components';

const SkipperRegisterLayoutSC = styled(LayoutDefault)`
  main {
    width: 100%;
    ${(props) => props.theme.breakpoints.tablet`
      width: 500px;
    `}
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
      {/*<SocialDivider />*/}
      {/*<SocialButtons*/}
      {/*  onFacebook={onFacebook}*/}
      {/*  onTwitter={onTwitter}*/}
      {/*  onGoogle={onGoogle}*/}
      {/*/>*/}
    </SkipperRegisterLayoutSC>
  );
};

export default withRedirectAuthenticated(BusinessRegisterPage);
