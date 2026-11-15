import { Formik } from 'formik';
import useI18n from 'i18n/useI18n';
import { useState, useCallback } from 'react';
import { Backend, ajaxService } from 'actions';
import Button from 'components/general/button';
import { withRedirectAuthenticated } from 'auth';
import AuthContainer from 'components/auth/AuthContainer';
import LayoutDefault from 'components/layout/LayoutDefault';
import { AuthForm, AuthFormActions, AuthFormTextField } from 'components/auth/auth-components';

function ForgotPasswordPage() {
  const { t } = useI18n();
  const [success, setSuccess] = useState<string | undefined>(undefined);

  const onSubmit = useCallback((values: any) => {
    ajaxService.post(Backend.AUTHENTICATION_FORGOT_PASSWORD, values.username, { headers: { 'Content-Type': 'text/plain' } })
      .then(() => setSuccess(t('auth.forgot.success')));
  }, [t]);

  return (
    <LayoutDefault>
      <AuthContainer title={t('auth.forgot.title')} success={success}>
        {
          !success && (
            <Formik
              initialValues={{ username: '' }}
              validate={validate}
              onSubmit={onSubmit}
            >
              {
                () => (
                  <AuthForm>
                    <AuthFormTextField
                      type="email"
                      name="username"
                      label={t('auth.forgot.email')}
                      placeholder={t('auth.forgot.email')}
                      variant="outlined"
                      autoComplete="username"
                    />
                    <AuthFormActions>
                      <Button type="submit" variant="contained" color="primary" size="large" fullWidth>{t('auth.forgot.submit')}</Button>
                    </AuthFormActions>
                  </AuthForm>
                )
              }
            </Formik>
          )
        }
      </AuthContainer>
    </LayoutDefault>
  );
}

function validate(values: any) {
  const errors: any = {};
  if (!values.username) errors.username = 'Please type your email!';
  return errors;
}

export default withRedirectAuthenticated(ForgotPasswordPage);
