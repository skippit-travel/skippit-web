import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/router';
import useI18n from 'i18n/useI18n';
import { withAuthRedirect } from 'auth';
import { Backend, ajaxService } from 'actions';
import { Formik } from 'formik';
import Button from 'components/general/button';
import { PasswordField } from 'components/general/fields';
import LayoutDefault from 'components/layout/LayoutDefault';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import styled from 'styled-components';
import Typography from 'components/general/typography/Typography';

const LoginSC = styled.div`
  width: 100%;
  ${(props) => props.theme.breakpoints.tablet`
    width: 500px;
  `}
`;
const FormSC = styled(AuthForm)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.small};
`;

function validate(values) {
  const errors = {};
  if (!values.passwordNew) errors.passwordNew = 'Enter new password!';
  if (!values.passwordRepeat) errors.passwordRepeat = 'Enter new password again!';
  if (values.passwordNew && values.passwordRepeat && values.passwordNew !== values.passwordRepeat) {
    errors.passwordRepeat = 'Passwords do not match';
  }
  return errors;
}

function ForgotPasswordChangePage() {
  const { t } = useI18n();
  const router = useRouter();
  const [success, setSuccess] = useState(false);

  const onSubmit = useCallback((values) => {
    const { token } = router.query;
    ajaxService.put(Backend.FORGOT_PASSWORD, { token, ...values })
      .then(() => setSuccess(true));
  }, [router.query]);

  return (
    <LayoutDefault>
      <LoginSC>
        <Typography color="inherit" align="center" variant="h3" marked="center">
          {t('auth.forgot.change.title')}
        </Typography>
        {
          !success && (
            <Formik
              initialValues={{ passwordNew: '', passwordRepeat: '' }}
              validate={validate}
              onSubmit={onSubmit}
            >
              {
                ({ handleSubmit }) => (
                  <FormSC onSubmit={handleSubmit}>
                    <PasswordField
                      type="password"
                      name="passwordNew"
                      label={t('auth.forgot.change.password.new')}
                      placeholder={t('auth.forgot.change.password.new')}
                      variant="outlined"
                      autoComplete="new-password"
                    />
                    <PasswordField
                      type="password"
                      name="passwordRepeat"
                      label={t('auth.forgot.change.password.repeat')}
                      placeholder={t('auth.forgot.change.password.repeat')}
                      variant="outlined"
                      autoComplete="repeat-password"
                    />
                    <AuthFormActions>
                      <Button type="submit" variant="contained" color="primary" size="large" fullWidth>
                        {t('auth.forgot.change.submit')}
                      </Button>
                    </AuthFormActions>
                  </FormSC>
                )
              }
            </Formik>
          )
        }
        {
          success && (
            <div>
              <p>{t('auth.forgot.change.success')}</p>
            </div>
          )
        }
      </LoginSC>
    </LayoutDefault>
  );
}

export default withAuthRedirect(ForgotPasswordChangePage);
