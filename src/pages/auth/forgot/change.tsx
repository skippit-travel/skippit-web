import { Formik } from 'formik';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import { useState, useCallback } from 'react';
import { Backend, ajaxService } from 'actions';
import Button from 'components/general/button';
import { withRedirectAuthenticated } from 'auth';
import AuthContainer from 'components/auth/AuthContainer';
import LayoutDefault from 'components/layout/LayoutDefault';
import { AuthForm, AuthFormActions, AuthFormPassword } from 'components/auth/auth-components';

function ForgotPasswordChangePage() {
  const { t } = useI18n();
  const router = useRouter();
  const [success, setSuccess] = useState<string | undefined>(undefined);

  const onSubmit = useCallback((values: any) => {
    const { token } = router.query;
    ajaxService.put(Backend.AUTHENTICATION_FORGOT_PASSWORD, { token, ...values })
      .then(() => setSuccess(t('auth.forgot.change.success')));
  }, [router.query, t]);

  return (
    <LayoutDefault>
      <AuthContainer title={t('auth.forgot.change.title')} success={success}>
        {
          !success && (
            <Formik
              initialValues={{ passwordNew: '', passwordRepeat: '' }}
              validate={validate}
              onSubmit={onSubmit}
            >
              {
                () => (
                  <AuthForm>
                    <AuthFormPassword
                      type="password"
                      name="passwordNew"
                      label={t('auth.forgot.change.password.new')}
                      placeholder={t('auth.forgot.change.password.new')}
                      variant="outlined"
                      autoComplete="new-password"
                    />
                    <AuthFormPassword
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
  if (!values.passwordNew) errors.passwordNew = 'Enter new password!';
  else if (values.passwordNew.length < 8) errors.passwordNew = 'Password should be at least 8 characters';
  if (!values.passwordRepeat) errors.passwordRepeat = 'Enter new password again!';
  if (values.passwordNew && values.passwordRepeat && values.passwordNew !== values.passwordRepeat) {
    errors.passwordRepeat = 'Passwords do not match';
  }
  return errors;
}

export default withRedirectAuthenticated(ForgotPasswordChangePage);
