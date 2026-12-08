import { Formik, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import { useRouter } from 'next/router';
import { useState } from 'react';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Button from '@mui/material/Button';
import withRedirectAuthenticated from 'auth/with-redirect-authenticated';
import AuthContainer from 'components/auth/auth-container';
import LayoutDefault from 'components/layout/layout-default';
import { AuthForm, AuthFormActions, AuthFormPassword } from 'components/auth/auth-components';

function ForgotPasswordChangePage() {
  const { t } = useI18n();
  const router = useRouter();
  const [success, setSuccess] = useState<string | undefined>(undefined);

  const onSubmit = (values: ChangeValues) => {
    const { token } = router.query;
    api.put(paths.authForgot, { token, ...values })
      .then(() => setSuccess(t('auth.forgot.change.success')));
  };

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
                      <Button type="submit" variant="contained" color="primary" fullWidth>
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

type ChangeValues = { passwordNew: string; passwordRepeat: string };

function validate(values: ChangeValues) {
  const errors: FormikErrors<ChangeValues> = {};
  if (!values.passwordNew) errors.passwordNew = 'Enter new password!';
  else if (values.passwordNew.length < 8) errors.passwordNew = 'Password should be at least 8 characters';
  if (!values.passwordRepeat) errors.passwordRepeat = 'Enter new password again!';
  if (values.passwordNew && values.passwordRepeat && values.passwordNew !== values.passwordRepeat) {
    errors.passwordRepeat = 'Passwords do not match';
  }
  return errors;
}

export default withRedirectAuthenticated(ForgotPasswordChangePage);
