import { Formik, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import { useState } from 'react';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Button from '@mui/material/Button';
import withRedirectAuthenticated from 'auth/with-redirect-authenticated';
import AuthContainer from 'components/auth/auth-container';
import LayoutDefault from 'components/layout/layout-default';
import { AuthForm, AuthFormActions, AuthFormTextField } from 'components/auth/auth-components';

function ForgotPasswordPage() {
  const { t } = useI18n();
  const [success, setSuccess] = useState<string | undefined>(undefined);

  const onSubmit = (values: ForgotValues) => {
    api.post(paths.authForgot, values.username, { headers: { 'Content-Type': 'text/plain' } })
      .then(() => setSuccess(t('auth.forgot.success')));
  };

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
                      <Button type="submit" variant="contained" color="primary" fullWidth>{t('auth.forgot.submit')}</Button>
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

type ForgotValues = { username: string };

function validate(values: ForgotValues) {
  const errors: FormikErrors<ForgotValues> = {};
  if (!values.username) errors.username = 'Please type your email!';
  return errors;
}

export default withRedirectAuthenticated(ForgotPasswordPage);
